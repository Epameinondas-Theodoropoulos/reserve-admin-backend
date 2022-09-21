import threading

from . import models
from . import serializers
from . import faults
from . import error_codes
from . import utils
from django.db.models import Q
from geopy.distance import distance
from rest_framework.authtoken.models import Token
from django.core.mail import send_mail
from ReserveBackendApi.settings import EMAIL_HOST_USER
import datetime
import schedule


class ListingService:
    @staticmethod
    def getListing(request_data, pageSize, pageNumber):
        sortBy = 1
        if 'sortBy' in request_data:
            sortBy = request_data['sortBy']

        datetime_range = (
            datetime.datetime.combine(datetime.datetime.strptime(request_data['currentDate'], "%Y-%m-%d"), datetime.time.min),
            datetime.datetime.combine(datetime.datetime.strptime(request_data['currentDate'], "%Y-%m-%d"), datetime.time.max)
        )

        query = models.Store.objects.filter(Q(dayschedule__yearlyDate__date__range=datetime_range) |
                                            Q(specialdayschedule__yearlyDate__date__range=datetime_range),
                                            storeType=request_data['storeType']). \
            prefetch_related('dayschedule_set__yearlyDate', 'dayschedule_set__music_set__musicType',
                             'specialdayschedule_set__music_set__musicType',
                             'dayschedule_set__floorPlanId__seat_set__seatsinfodetail_set', 'address__province',
                             'address__postalCode__cityId', "reviewsDetail").distinct()

        q = Q()

        if 'hasParties' in request_data:
            q &= Q(dayschedule__hasEvent=request_data['hasParties']) | Q(
                specialdayschedule__hasEvent=request_data['hasParties'])

        if 'hasDeals' in request_data:
            q &= Q(dayschedule__hasDeals=request_data['hasDeals']) | Q(
                specialdayschedule__hasDeals=request_data['hasDeals'])

        if 'cityId' in request_data:
            q &= Q(address__postalCode__cityId=request_data['cityId'])

        query = query.filter(q).distinct()

        if 'musicIds' in request_data:
            for musicId in request_data['musicIds']:
                query = query.filter(Q(dayschedule__music__musicType=musicId) | Q(
                    specialdayschedule__music__musicType=musicId)).distinct()

        if pageSize is not None:
            query = query[(pageNumber - 1) * pageSize:pageNumber * pageSize]

        data = []
        for q in query:
            isOpen = q.storeOpen
            ds = q.dayschedule_set.first()
            if ds.isSpecial or ds is None:
                ds = q.specialdayschedule_set.first()
            minimumReservationPrice = ds.price
            minimumReservationPersons = ds.people
            if q.floorPlanEnabled:
                seats = ds.floorPlanId.seat_set.all()
                minFactor = -1
                for seat in seats:
                    for detail in seat.seatsinfodetail_set.all():
                        factor = detail.minPrice / detail.minPeople
                        if factor < minFactor:
                            minFactor = factor
                            minimumReservationPersons = detail.minPeople
                            minimumReservationPrice = detail.minPrice

            d = {
                'id': q.id,
                'name': q.name,
                'city': q.address.province.name,
                'stars': q.reviewsDetail.averageStars if isOpen else None,
                'starsCount': q.reviewsDetail.starsCount if isOpen else None,
                'hasParties': ds.hasEvent if isOpen else None,
                'hasDeals': ds.hasDeals if isOpen else None,
                'attachmentId': q.attachment.objectUrl,
                'minimumReservationPrice': minimumReservationPrice if isOpen else None,
                'minimumReservationPersons': minimumReservationPersons if isOpen else None,
                'storeType': q.storeType,
                'isOpen': isOpen,  # TODO storeOpen ?
                'createDate': utils.serializeTimezone(q.createDate),
                'online': q.online
            }

            if sortBy == 3:
                dist = distance((request_data['userLatitude'], request_data['userLongitude']),
                                (q.address.latitude, q.address.longitude)).km
                d['dist'] = dist

            data.append(d)
        if sortBy == 2:
            data.sort(key=lambda x: x['minimumReservationPrice'])
        elif sortBy == 3:
            data.sort(key=lambda x: x['dist'])
            for dt in data:
                del dt['dist']
        elif sortBy == 4:
            data.sort(key=lambda x: x['stars'], reverse=True)
        return data

    @staticmethod
    def retrieveRecentReservations(token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser
        query = models.Reservation.objects.filter(simpleUserId=simpleUser).prefetch_related('storeId')[:6]

        data = []
        for q in query:
            d = {
                "id": q.id,
                "name": q.storeId.name,
                "storeAttachmentId": q.storeId.attachment.objectUrl,
                "storeId": q.storeId.id
            }
            data.append(d)

        return data


class NotificationService:
    @staticmethod
    def retrieveNotifications(token: str):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        favouriteStores = models.Store.objects.filter(favourite__simpleUserId=simpleUser).distinct()

        notifications = models.Notification.objects.filter(
            Q(type="GENERAL") | Q(type="STORE", storeId__in=favouriteStores)).distinct().order_by('-id')[:25]

        return serializers.NotificationSerializer(notifications, many=True).data

    @staticmethod
    def deleteNotification(token, notificationId):
        models.Notification.objects.filter(id=notificationId).delete()

        return {
            "success": True
        }


class UserService:
    @staticmethod
    def registerUser(data):
        if models.User.objects.filter(email=data["email"]).first() is not None:
            raise faults.ServiceFault("Email already exists", error_code=error_codes.EMAIL_ALREADY_EXISTS)

        user = models.User.objects.create_user(email=data["email"], role="SIMPLE_USER")
        user.set_password(data["password"])
        token = Token.objects.create(user=user)
        user.token = token.key
        user.save()
        simpleUser = models.SimpleUser.objects.create(user=user, firstname=data["firstName"], lastname=data["lastName"],
                                                      points=150)

        registerUserSerializer = serializers.UserSerializer(user)
        registerSimpleUserSerializer = serializers.SimpleUserSerializer(simpleUser)
        data = dict(registerUserSerializer.data) | dict(registerSimpleUserSerializer.data)
        print(data)

        return data

    @staticmethod
    def registerFacebookUser(data):
        if models.User.objects.filter(email=data["email"]).first() is not None:
            raise faults.ServiceFault("Email already exists", error_code=error_codes.EMAIL_ALREADY_EXISTS)

        user = models.User.objects.create(email=data["email"], role="SIMPLE_USER", image=data["image"], password='')
        token = Token.objects.create(user=user)
        user.token = token.key
        user.save()
        simpleUser = models.SimpleUser.objects.create(user=user, firstname=data["firstName"], lastname=data["lastName"],
                                                      points=150, isFromSocial=True)

        registerUserSerializer = serializers.UserSerializer(user)
        registerSimpleUserSerializer = serializers.SimpleUserSerializer(simpleUser)
        data = dict(registerUserSerializer.data) | dict(registerSimpleUserSerializer.data)
        print(data)

        return data

    @staticmethod
    def registerGoogleUser(data):
        if models.User.objects.filter(email=data["email"]).first() is not None:
            raise faults.ServiceFault("Email already exists", error_code=error_codes.EMAIL_ALREADY_EXISTS)

        user = models.User.objects.create(email=data["email"], role="SIMPLE_USER", image=data["image"], password='')
        token = Token.objects.create(user=user)
        user.token = token.key
        user.save()
        simpleUser = models.SimpleUser.objects.create(user=user, firstname=data["firstName"], lastname=data["lastName"],
                                                      points=150, isFromSocial=True,
                                                      serverAuthCode=data["serverAuthCode"],
                                                      idToken=data["authentication"]["idToken"],
                                                      accessToken=data["authentication"]["accessToken"])

        registerUserSerializer = serializers.UserSerializer(user)
        registerSimpleUserSerializer = serializers.SimpleUserSerializer(simpleUser)
        data = dict(registerUserSerializer.data) | dict(registerSimpleUserSerializer.data)
        print(data)

        return data

    @staticmethod
    def loginUser(data):
        email = data["email"]
        password = data["password"]

        user = models.User.objects.filter(email=email).first()
        if user is None:
            raise faults.ServiceFault("User with that email was not found!", error_code=error_codes.OBJECT_NOT_FOUND)

        if not user.check_password(password):
            raise faults.ServiceFault("Invalid password!", error_code=error_codes.INVALID_PASSWORD)

        simpleUser = models.SimpleUser.objects.filter(user=user).first()
        Token.objects.filter(user=user).delete()
        token = Token.objects.create(user=user)
        user.token = token.key
        user.save()

        loginUserSerializer = serializers.UserSerializer(user)
        loginSimpleUserSerializer = serializers.SimpleUserSerializer(simpleUser)
        data = dict(loginUserSerializer.data) | dict(loginSimpleUserSerializer.data)
        print(data)

        return data

    @staticmethod
    def autoLoginUser(token):

        user = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)

        simpleUser = models.SimpleUser.objects.filter(user=user).first()
        Token.objects.filter(user=user).delete()
        token = Token.objects.create(user=user)
        user.token = token.key
        user.save()

        loginUserSerializer = serializers.UserSerializer(user)
        loginSimpleUserSerializer = serializers.SimpleUserSerializer(simpleUser)
        data = dict(loginUserSerializer.data) | dict(loginSimpleUserSerializer.data)
        print(data)

        return data

    @staticmethod
    def sendUuidToEmail(data):
        email = data["email"]
        user = models.User.objects.filter(email=email).first()

        if user is None:
            raise faults.ServiceFault("User with that email does not exist!", error_code=error_codes.OBJECT_NOT_FOUND)

        uuid = utils.generate_random_code()

        result = send_mail(
            subject="Password confirmation",
            message=f"Hello,\n the UUID code you need to apply to confirm email is: {uuid}",
            from_email=EMAIL_HOST_USER,
            recipient_list=[email]
        )

        if result == 0:
            raise faults.ServiceFault("Email has not been sent to user", error_code=error_codes.EMAIL_WAS_NOT_SENT)

        user.uuid = uuid
        user.save()

        return {"success": True}

    @staticmethod
    def sendUuidFromEmail(data):
        emailUuid = int(data["emailUuid"])
        user = models.User.objects.filter(uuid=emailUuid).first()
        if user is None:
            raise faults.ServiceFault("Invalid email uuid for confirmation!", error_code=error_codes.INVALID_EMAIL_UUID)

        return {"success": True}

    @staticmethod
    def confirmPassword(data):
        user = models.User.objects.filter(email=data["email"]).first()
        user.set_password(data["password"])
        user.save()

        return {"success": True}

    @staticmethod
    def deleteAccount(token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("User not found!", error_code=error_codes.USER_NOT_FOUND)

        user.delete()
        return {"success": True}


class ProfileService:
    @staticmethod
    def changePassword(token, data):
        user = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)

        if not user.check_password(data["oldPassword"]):
            raise faults.ServiceFault("Invalid password!",
                                      error_code=error_codes.INVALID_PASSWORD)

        user.set_password(data["password"])
        user.save()

        return {"success": True}

    @staticmethod
    def changePhoneSendSms(token, data):
        def scheduleDeleteSMSCode(u: models.User):
            u.smsCode = None
            u.save()
            return schedule.CancelJob  # run only once

        user = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)

        smsCode = utils.sendSMSPasswordConfirmation(data["internationalNumber"])
        user.smsCode = smsCode
        user.save()

        schedule.every(5).minutes.do(scheduleDeleteSMSCode, user)
        return {"success": True}

    @staticmethod
    def confirmationUuidSms(token, data):
        user = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)

        if user.smsCode != data["smsCode"]:
            raise faults.ServiceFault("Invalid SMS code!", error_code=error_codes.INVALID_SMS_CODE)

        user.smsCode = None
        if user.phone is not None:
            user.phone.delete()
        user.phone = models.Phone.objects.create(dialCode=data["phone"]["dialCode"],
                                                 internationalNumber=data["phone"]["internationalNumber"],
                                                 isoCode=data["phone"]["isoCode"],
                                                 nationalNumber=data["phone"]["nationalNumber"])

        user.save()

        return {"success": True}

    @staticmethod
    def submitProfile(data):
        email = data["email"]
        user = models.User.objects.filter(email=email).first()

        if user is None:
            raise faults.ServiceFault("User with that email not found!", error_code=error_codes.OBJECT_NOT_FOUND)

        try:
            simpleUser = user.simpleuser
        except Exception:
            raise faults.ServiceFault("User does not contain simple user!", error_code=error_codes.NULL_SIMPLE_USER)

        simpleUser.firstname = data["firstName"]
        simpleUser.lastname = data["lastName"]
        user.image = data["image"]
        simpleUser.save()
        user.save()

        return {"success": True}

    @staticmethod
    def retrieveFavouritesStores(token, pageNumber=1, pageSize=None):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        datetime_range = (
            datetime.datetime.combine(datetime.datetime.today(), datetime.time.min),
            datetime.datetime.combine(datetime.datetime.today(), datetime.time.max)
        )

        query = models.Store.objects.filter(Q(dayschedule__yearlyDate__date__range=datetime_range) |
                                            Q(specialdayschedule__yearlyDate__date__range=datetime_range),
                                            favourite__simpleUserId=simpleUser). \
            prefetch_related('dayschedule_set__yearlyDate', "specialdayschedule_set__yearlyDate",
                             'dayschedule_set__music_set__musicType',
                             'specialdayschedule_set__music_set__musicType',
                             'dayschedule_set__floorPlanId__seat_set__seatsinfodetail_set', 'address__province',
                             'address__postalCode__cityId', 'reviewsDetail', 'favourite_set').distinct()

        if pageSize is not None:
            query = query[(pageNumber - 1) * pageSize:pageNumber * pageSize]

        data = []
        for q in query:
            isOpen = q.storeOpen
            ds = q.dayschedule_set.first()
            if ds.isSpecial or ds is None:
                ds = q.specialdayschedule_set.first()
            minimumReservationPrice = ds.price
            minimumReservationPersons = ds.people
            if q.floorPlanEnabled:
                seats = ds.floorPlanId.seat_set.all()
                minFactor = -1
                for seat in seats:
                    for detail in seat.seatsinfodetail_set.all():
                        factor = detail.minPrice / detail.minPeople
                        if factor < minFactor:
                            minFactor = factor
                            minimumReservationPersons = detail.minPeople
                            minimumReservationPrice = detail.minPrice

            d = {
                'id': q.id,
                'name': q.name,
                'city': q.address.province.name,
                'stars': q.reviewsDetail.averageStars if isOpen else None,
                'starsCount': q.reviewsDetail.starsCount if isOpen else None,
                'hasParties': ds.hasEvent if isOpen else None,
                'hasDeals': ds.hasDeals if isOpen else None,
                'attachmentId': q.attachment.objectUrl,
                'minimumReservationPrice': minimumReservationPrice if isOpen else None,
                'minimumReservationPersons': minimumReservationPersons if isOpen else None,
                'storeType': q.storeType,
                'isOpen': isOpen,
                'createDate': utils.serializeTimezone(q.createDate),
                'online': q.online
            }
            data.append(d)

        return data

    @staticmethod
    def retrieveUserReviewsReservations(token, reservationId=None, pageNumber=1, pageSize=None):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        if reservationId is not None:
            query = models.Review.objects.filter(simpleUserId=simpleUser) \
                .prefetch_related('reservation__storeId__address', 'storeId__address__province',
                                  'storeId__address__postalCode', "storeId__city")
        else:
            query = models.Review.objects.filter(simpleUserId=simpleUser) \
                .prefetch_related('reservation__storeId__address', 'storeId__address__province',
                                  'storeId__address__postalCode', "storeId__city")

        if pageSize is not None:
            query = query[(pageNumber - 1) * pageSize:pageNumber * pageSize]

        data = []

        for q in query:
            d = {
                "review": {
                    "header": {
                        "storeId": q.storeId.id,
                        "averageStars": q.averageStars,
                        "comment": q.comment,
                        "createDate": utils.serializeTimezone(q.createDate),
                        "reservationId": q.reservation.id,
                        "firstName": simpleUser.firstname
                    },
                    "detail": [
                        {
                            "stars": q.entertainment,
                            "type": 1
                        },
                        {
                            "stars": q.place,
                            "type": 3
                        },
                        {
                            "stars": q.service,
                            "type": 2
                        },
                        {
                            "stars": q.quality,
                            "type": 4
                        }
                    ],
                    "reservation": {
                        "id": q.reservation.id,
                        "address": {
                            "address": q.storeId.address.address,
                            "city": q.storeId.city.name,
                            "postalCode": q.storeId.address.postalCode.code,
                            "coordinates": {
                                "lat": q.storeId.address.latitude,
                                "lon": q.storeId.address.longitude
                            }
                        },
                        "storeId": q.storeId.id,
                        "storeName": q.storeId.name,
                        "storeType": q.storeId.storeType,
                        "storeAttachmentId": q.storeId.attachment.objectUrl,
                        "storeBannerId": q.storeId.banner.id
                    }
                }
            }
            data.append(d)

        if reservationId is not None:
            return data[0] if len(data) > 0 else None
        return data


class PointsConfigurationService:
    @staticmethod
    def retrievePointsEarned():
        pointsConfigurations = models.PointsConfiguration.objects.all()
        serializer = serializers.RetrievePointsConfigurationSerializer(pointsConfigurations, many=True)
        return serializer.data


class FeaturedService:
    @staticmethod
    def retrieveFeaturedEvents():
        retrieveFeaturedEventsQuerySet = models.FeaturedEvent.objects.prefetch_related("event", "store").all()
        retrieveFeaturedEventsResponse = []
        for query in retrieveFeaturedEventsQuerySet:
            retrieveFeaturedEventsResponse.append({
                "id": query.store.id,
                "storeType": query.store.storeType,
                "eventName": query.event.eventName,
                "eventTexts": query.event.eventText,
                "eventImg": query.event.eventImg.objectUrl
            })
        return retrieveFeaturedEventsResponse

    @staticmethod
    def retrieveFeaturedStores():
        datetime_range = (
            datetime.datetime.combine(datetime.datetime.today(), datetime.time.min),
            datetime.datetime.combine(datetime.datetime.today(), datetime.time.max)
        )
        query = models.FeaturedStore.objects.filter(Q(store__dayschedule__yearlyDate__date__range=datetime_range) |
                                                    Q(store__specialdayschedule__yearlyDate__date__range=datetime_range)) \
            .prefetch_related('store__dayschedule_set__yearlyDate', 'store__dayschedule_set__music_set__musicType',
                              'store__specialdayschedule_set__music_set__musicType',
                              'store__dayschedule_set__floorPlanId__seat_set__seatsinfodetail_set',
                              'store__address__province',
                              'store__address__postalCode__cityId', "store__reviewsDetail").distinct()

        data = []
        for q in query:
            isOpen = q.store.storeOpen
            ds = q.store.dayschedule_set.first()
            if ds.isSpecial or ds is None:
                ds = q.store.specialdayschedule_set.first()
            minimumReservationPrice = ds.price
            minimumReservationPersons = ds.people
            if q.store.floorPlanEnabled:
                seats = ds.floorPlanId.seat_set.all()
                minFactor = -1
                for seat in seats:
                    for detail in seat.seatsinfodetail_set.all():
                        factor = detail.minPrice / detail.minPeople
                        if factor < minFactor:
                            minFactor = factor
                            minimumReservationPersons = detail.minPeople
                            minimumReservationPrice = detail.minPrice

            d = {
                'id': q.store.id,
                'name': q.store.name,
                'city': q.store.address.province.name,
                'stars': q.store.reviewsDetail.averageStars if isOpen else None,
                'starsCount': q.store.reviewsDetail.starsCount if isOpen else None,
                'hasParties': ds.hasEvent if isOpen else None,
                'hasDeals': ds.hasDeals if isOpen else None,
                'attachmentId': q.store.attachment.objectUrl,
                'minimumReservationPrice': minimumReservationPrice if isOpen else None,
                'minimumReservationPersons': minimumReservationPersons if isOpen else None,
                'storeType': q.store.storeType,
                'isOpen': isOpen,
                'createDate': utils.serializeTimezone(q.createDate),
                'online': q.online
            }
            data.append(d)

        return data


class CityService:
    @staticmethod
    def retrieveCities(data):
        currentCity = models.City.objects.filter(postcode__code=data["postalCode"], countryCode=data["countryCode"],
                                                 postcode__province__name=data["locality"]).first()
        currentCitySerializer = serializers.RetrieveCitiesSerializer(currentCity)
        cities = models.City.objects.all()
        citiesSerializer = serializers.RetrieveCitiesSerializer(cities, many=True)

        data = {
            "currentCity": currentCitySerializer.data,
            "cities": citiesSerializer.data
        }
        return data


class MusicService:
    @staticmethod
    def retrieveMusicCategories():
        musicCategories = models.MusicType.objects.all()
        musicCategoriesSerializer = serializers.RetrieveMusicCategoriesSerializer(musicCategories, many=True)

        return musicCategoriesSerializer.data


class NewsLettersService:
    @staticmethod
    def saveNewsLetters(token, newsLetters):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser: models.SimpleUser = user.simpleuser
        simpleUser.newsLetters = newsLetters
        simpleUser.save()

        return {
            "success": True
        }

    @staticmethod
    def retrieveNewLetters(token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser: models.SimpleUser = user.simpleuser
        return {"newsLetters": simpleUser.newsLetters}


class GeneralInformationService:
    @staticmethod
    def whatIs():
        whatIs: models.GeneralInformation = models.GeneralInformation.objects.filter(type='WHAT_IS').first()
        if whatIs is None:
            raise faults.ServiceFault('Object not found!', error_code=error_codes.OBJECT_NOT_FOUND)
        return whatIs.description

    @staticmethod
    def howItWorks():
        howItWorks: models.GeneralInformation = models.GeneralInformation.objects.filter(type='HOW_IT_WORKS').first()
        if howItWorks is None:
            raise faults.ServiceFault('Object not found!', error_code=error_codes.OBJECT_NOT_FOUND)
        return howItWorks.description

    @staticmethod
    def faq():
        faq: models.Faq = models.Faq.objects.all()
        serializer = serializers.FaqSerializer(faq, many=True)
        return serializer.data

    @staticmethod
    def termsOfUse():
        termsOfUse = models.GeneralInformation.objects.filter(type='TERMS_OF_USE').first()
        if termsOfUse is None:
            raise faults.ServiceFault('Object not found!', error_code=error_codes.OBJECT_NOT_FOUND)
        return termsOfUse.description

    @staticmethod
    def privacyPolicy():
        privacyPolicy = models.GeneralInformation.objects.filter(type='PRIVACY_POLICY').first()
        if privacyPolicy is None:
            raise faults.ServiceFault('Object not found!', error_code=error_codes.OBJECT_NOT_FOUND)
        return privacyPolicy.description

    @staticmethod
    def retrieveCommunication():
        communications = models.GeneralInformation.objects.filter(type__in=['EMAIL', 'TELEPHONE']).distinct()
        if len(communications) == 0:
            raise faults.ServiceFault('Object not found!', error_code=error_codes.OBJECT_NOT_FOUND)
        serializer = serializers.RetrieveCommunicationSerializer(communications, many=True)
        return serializer.data

    @staticmethod
    def submitReport(data):
        serializer = serializers.SubmitReportSerializer(data=data)
        if not serializer.is_valid():
            raise faults.ServiceFault('Invalid entry!', error_code=error_codes.INVALID_ENTRY)
        serializer.save()
        return {"success": True}


class SearchService:
    @staticmethod
    def searchWithLetters(data, token, pageNumber=1, pageSize=None):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        models.RecentSearch.objects.create(searchText=data['letters'], simpleUserId=simpleUser)

        datetime_range = (
            datetime.datetime.combine(datetime.datetime.today(), datetime.time.min),
            datetime.datetime.combine(datetime.datetime.today(), datetime.time.max)
        )

        query = models.Store.objects.filter(Q(dayschedule__yearlyDate__date__range=datetime_range) |
                                            Q(specialdayschedule__yearlyDate__date=datetime_range),
                                            storeType=data['storeType'], name__icontains=data['letters']). \
            prefetch_related('dayschedule_set__yearlyDate', "specialdayschedule_set__yearlyDate",
                             'dayschedule_set__music_set__musicType',
                             'specialdayschedule_set__music_set__musicType',
                             'dayschedule_set__floorPlanId__seat_set__seatsinfodetail_set', 'address__province',
                             'address__postalCode__cityId', 'reviewsDetail').distinct()

        if pageSize is not None:
            query = query[(pageNumber - 1) * pageSize:pageNumber * pageSize]

        data = []
        for q in query:
            isOpen = q.storeOpen
            ds = q.dayschedule_set.first()
            if ds.isSpecial or ds is None:
                ds = q.specialdayschedule_set.first()
            minimumReservationPrice = ds.price
            minimumReservationPersons = ds.people
            if q.floorPlanEnabled:
                seats = ds.floorPlanId.seat_set.all()
                minFactor = -1
                for seat in seats:
                    for detail in seat.seatsinfodetail_set.all():
                        factor = detail.minPrice / detail.minPeople
                        if factor < minFactor:
                            minFactor = factor
                            minimumReservationPersons = detail.minPeople
                            minimumReservationPrice = detail.minPrice

            d = {
                'id': q.id,
                'name': q.name,
                'city': q.address.province.name,
                'stars': q.reviewsDetail.averageStars if isOpen else None,
                'starsCount': q.reviewsDetail.starsCount if isOpen else None,
                'hasParties': ds.hasEvent if isOpen else None,
                'hasDeals': ds.hasDeals if isOpen else None,
                'attachmentId': q.attachment.objectUrl,
                'minimumReservationPrice': minimumReservationPrice if isOpen else None,
                'minimumReservationPersons': minimumReservationPersons if isOpen else None,
                'storeType': q.storeType,
                'isOpen': isOpen,
                'createDate': utils.serializeTimezone(q.createDate),
                'online': q.online
            }
            data.append(d)

        return data

    @staticmethod
    def retrieveRecentSearch(token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser
        recentSearches = models.RecentSearch.objects.filter(simpleUserId=simpleUser).distinct().order_by('-id')[:5]
        return [
            {
                "id": recentSearch.id,
                "searchtext": recentSearch.searchText
            } for recentSearch in recentSearches
        ]


class StoreProfileService:
    @staticmethod
    def retrieveStoreReviews(data, pageNumber, pageSize):
        sortOrder = data["sortOrder"]

        query = models.Review.objects.filter(storeId__id=data["id"]) \
            .prefetch_related('reservation__storeId__address', 'storeId__address__province',
                              'storeId__address__postalCode', "storeId__city", "simpleUserId")

        if sortOrder == 'ASC':
            query = query.order_by("averageStars")
        elif sortOrder == 'DESC':
            query = query.order_by("-averageStars")

        if pageSize is not None:
            query = query[(pageNumber - 1) * pageSize:pageNumber * pageSize]

        data = []

        for q in query:
            d = {
                "review": {
                    "header": {
                        "storeId": q.storeId.id,
                        "averageStars": q.averageStars,
                        "comment": q.comment,
                        "createDate": utils.serializeTimezone(q.createDate),
                        "reservationId": q.reservation.id,
                        "firstName": q.simpleUserId.firstname
                    },
                    "detail": [
                        {
                            "stars": q.entertainment,
                            "type": 1
                        },
                        {
                            "stars": q.place,
                            "type": 3
                        },
                        {
                            "stars": q.service,
                            "type": 2
                        },
                        {
                            "stars": q.quality,
                            "type": 4
                        }
                    ]
                }
            }
            data.append(d)

        return data

    @staticmethod
    def setFavourite(token, data):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        models.Favourite.objects.create(createDate=datetime.datetime.now(), storeId_id=data["id"],
                                        simpleUserId=simpleUser)

    @staticmethod
    def getFavourite(token, storeId):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        favourite = models.Favourite.objects.filter(storeId_id=storeId, simpleUserId=simpleUser).first()

        if favourite is None:
            return False

        return True

    @staticmethod
    def deleteFavourite(token, storeId):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        models.Favourite.objects.filter(storeId_id=storeId, simpleUserId=simpleUser).delete()

    @staticmethod
    def alreadyReservation(token, storeId):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        reservation = models.Reservation.objects.filter(simpleUserId=simpleUser, storeId_id=storeId).first()

        if reservation is None:
            return False

        return True

    @staticmethod
    def menuTourImages(storeId, show):
        images = models.MenuTourImage.objects.filter(store_id=storeId, image__imageUsage=show.upper()).distinct()

        return [image.image.objectUrl for image in images]

    @staticmethod
    def retrieveStore(storeId, dateFrom, dateTo):

        datetime_range = (
            datetime.datetime.combine(datetime.datetime.strptime(dateFrom, "%Y-%m-%d"),
                                      datetime.time.min),
            datetime.datetime.combine(datetime.datetime.strptime(dateTo, "%Y-%m-%d"),
                                      datetime.time.max)
        )

        store: models.Store = models.Store.objects.filter(id=storeId).first()
        floorPlan: models.FloorPlan = store.dayschedule_set.first().floorPlanId

        data = {
            "id": store.id,
            "storeType": store.storeType,
            "name": store.name,
            "attachmentId": store.attachment.objectUrl,
            "bannerId": store.banner.id,
            "stars": store.reviewsDetail.averageStars,
            "starsCount": store.reviewsDetail.starsCount,
            "storeOpen": store.storeOpen,
            "maxPeople": store.maxPeople,
            "peopleEnabled": store.peopleEnabled,
            "floorPlanEnabled": store.floorPlanEnabled,
            "floorPlan": {
                "maxSeats": floorPlan.maxSeats,
                "plan": floorPlan.plan,
                "seats": {
                    "seatsNumber": floorPlan.seatsNumber,
                    "seatsInfo": [
                        {
                            "id": seat.seatsInfoId.seatId,
                            "seatInfoDetails": [
                                {
                                    "infoId": seatInfoDetail.infoId,
                                    "people": seatInfoDetail.people,
                                    "minPeople": seatInfoDetail.minPeople,
                                    "maxPeople": seatInfoDetail.maxPeople,
                                    "minPrice": seatInfoDetail.minPrice
                                } for seatInfoDetail in seat.seatsinfodetail_set.all()
                            ]
                        } for seat in floorPlan.seat_set.prefetch_related('seatsInfoId', 'seatsinfodetail_set').all()
                    ]
                }
            },
            "info": {
                "about": store.info.about,
                "terms": store.info.terms,
                "phone": store.info.phone,  # should be list
                "facebook": store.info.facebook,
                "instagram": store.info.instagram
            },
            "participationPoints": store.participationPoints,
            "reviewsDetail": [
                {
                    "stars": store.reviewsDetail.entertainment,
                    "type": 1
                },
                {
                    "stars": store.reviewsDetail.service,
                    "type": 2
                },
                {
                    "stars": store.reviewsDetail.place,
                    "type": 3
                },
                {
                    "stars": store.reviewsDetail.quality,
                    "type": 4
                },
            ],
            "address": {
                "address": store.address.address,
                "city": store.city.name,
                "postalCode": store.address.postalCode.code,
                "coordinates": {
                    "lat": store.address.latitude,
                    "lon": store.address.longitude
                },
                "weeklySchedule": [
                                      {
                                          "workingHours": schedule.workingHoursFrom + " - " + schedule.workingHoursTo,
                                          "day": utils.serializeTimezone(schedule.yearlyDate.date),
                                          "isOpen": True,  # check
                                          "hasEvent": schedule.hasEvent,
                                          "deals": [
                                              {
                                                  "id": deal.id,
                                                  "maxPeople": deal.maxPeople,
                                                  "price": deal.price,
                                                  "description": deal.description
                                              } for deal in schedule.deals.all()
                                          ],  # check
                                          "event": {
                                              "eventName": schedule.event.eventName,
                                              "eventText": schedule.event.eventText,
                                              "eventImg": schedule.event.eventImg.objectUrl,
                                          } if schedule.event is not None else None,
                                          "musics": [
                                              {
                                                  "id": music.id,
                                                  "name": music.musicType.name
                                              } for music in schedule.music_set.prefetch_related("musicType").all()
                                          ],
                                          "people": schedule.people,
                                          "price": schedule.price,
                                          "dayTimes": [
                                              {
                                                  "hours": dayTime.hours,
                                                  "minutes": dayTime.minutes
                                              } for dayTime in schedule.daytime_set.all()
                                          ],
                                          "specialFloorPlan": {
                                              "maxSeats": store.specialdayschedule_set.filter(
                                                  yearlyDate__date=schedule.yearlyDate.date).first().floorPlan.maxSeats
                                          } if schedule.isSpecial else None
                                      } for schedule in store.dayschedule_set.filter(yearlyDate__date__range=datetime_range,
                                                                                     isSpecial=False).distinct()
                                      # check special day schedule also
                                  ] + [
                                      {
                                          "workingHours": schedule.workingHoursFrom + " - " + schedule.workingHoursTo,
                                          "day": utils.serializeTimezone(schedule.yearlyDate.date),
                                          "isOpen": True,  # check
                                          "hasEvent": schedule.hasEvent,
                                          "deals": [
                                              {
                                                  "id": deal.id,
                                                  "maxPeople": deal.maxPeople,
                                                  "price": deal.price,
                                                  "description": deal.description
                                              } for deal in schedule.deals.all()
                                          ],  # check
                                          "event": {
                                              "eventName": schedule.event.eventName,
                                              "eventText": schedule.event.eventText,
                                              "eventImg": schedule.event.eventImg.objectUrl,
                                          } if schedule.event is not None else None,
                                          "musics": [
                                              {
                                                  "id": music.id,
                                                  "name": music.musicType.name
                                              } for music in schedule.music_set.prefetch_related("musicType").all()
                                          ],
                                          "people": schedule.people,
                                          "price": schedule.price,
                                          "dayTimes": [
                                              {
                                                  "hours": dayTime.hours,
                                                  "minutes": dayTime.minutes
                                              } for dayTime in schedule.daytime_set.all()
                                          ],
                                          "specialFloorPlan": {
                                              "maxSeats": schedule.floorPlan.maxSeats,
                                              "plan": schedule.floorPlan.plan,
                                              "seats": {
                                                  "seatsNumber": schedule.floorPlan.seatsNumber,
                                                  "seatsInfo": [
                                                      {
                                                          "id": seat.seatsInfoId.seatId,
                                                          "seatInfoDetails": [
                                                              {
                                                                  "infoId": seatInfoDetail.infoId,
                                                                  "people": seatInfoDetail.people,
                                                                  "minPeople": seatInfoDetail.minPeople,
                                                                  "maxPeople": seatInfoDetail.maxPeople,
                                                                  "minPrice": seatInfoDetail.minPrice
                                                              } for seatInfoDetail in seat.seatsinfodetail_set.all()
                                                          ]
                                                      } for seat in
                                                      schedule.floorPlan.seat_set.prefetch_related('seatsInfoId',
                                                                                                   'seatsinfodetail_set').all()
                                                  ]
                                              }
                                          }
                                      } for schedule in
                                      store.specialdayschedule_set.prefetch_related('floorPlan').filter(
                                          yearlyDate__date__range=datetime_range).distinct()
                                  ]
            }
        }
        return data

    @staticmethod
    def retrieveStorePlanInfo(data):
        datetime_range = (
            datetime.datetime.combine(datetime.datetime.strptime(data["date"], "%Y-%m-%d"), datetime.time.min),
            datetime.datetime.combine(datetime.datetime.strptime(data["date"], "%Y-%m-%d"), datetime.time.max)
        )
        schedule = models.DaySchedule.objects.filter(yearlyDate__date__range=datetime_range, storeId=data["storeId"]).first()
        floorPlan: models.FloorPlan = schedule.floorPlanId
        reservationSeatsInfo = models.ReservationSeatsInfo.objects \
            .filter(reservationId__storeId=data["storeId"], reservationId__dayScheduleId__yearlyDate__date=data["date"]) \
            .prefetch_related("reservationId", "reservationId__simpleUserId__user").distinct()
        if schedule.isSpecial:
            schedule = models.SpecialDaySchedule.objects.filter(yearlyDate__date__range=datetime_range,
                                                                storeId=data["storeId"]).first()
            floorPlan = schedule.floorPlan
            reservationSeatsInfo = models.ReservationSeatsInfo.objects \
                .filter(reservationId__storeId=data["storeId"],
                        reservationId__specialDayScheduleId__yearlyDate__date=data["date"])

        return {
            "reservedSeatsInfo": [
                {
                    "id": seat.seatsInfoId.seatId,
                    "isAvailable": False if reservationSeatsInfo.filter(seat=seat).first() else True,
                    "image": reservationSeatsInfo.filter(seat=seat).first().reservationId.simpleUserId.user.image
                    if reservationSeatsInfo.filter(seat=seat).first() else None,
                    "userId": reservationSeatsInfo.filter(seat=seat).first().reservationId.simpleUserId.user.id
                    if reservationSeatsInfo.filter(seat=seat).first() else None,
                } for seat in floorPlan.seat_set.prefetch_related("seatsInfoId").all()
            ]
        }

    @staticmethod
    def retrieveBarSeatsInfo(data):
        def isAvailableSeatInfoDetail(schedule: models.DaySchedule, barSeatsInfoDetail: models.BarSeatsInfoDetail):
            reservations = schedule.reservation_set.filter(
                reservationsbarseatsinfo__barSeatsInfoDetail=barSeatsInfoDetail).distinct()
            for reservation in reservations:
                for reservationsBarSeatsInfo in reservation.reservationsbarseatsinfo_set.all():
                    pass

        datetime_range = (
            datetime.datetime.combine(datetime.datetime.strptime(data["date"], "%Y-%m-%d"), datetime.time.min),
            datetime.datetime.combine(datetime.datetime.strptime(data["date"], "%Y-%m-%d"), datetime.time.max)
        )

        schedule = models.DaySchedule.objects.filter(yearlyDate__date__range=datetime_range, storeId=data["storeId"]).first()
        barSeatsPlan: models.BarSeatsPlan = schedule.barSeatsPlanId
        if schedule.isSpecial:
            schedule = models.SpecialDaySchedule.objects.filter(yearlyDate__date__range=datetime_range,
                                                                storeId=data["storeId"]).first()
            barSeatsPlan = schedule.barSeatsPlan

        return {
            "reservedSeatsInfo": [
                {
                    "infoId": barSeatsInfoDetail.infoId,
                    "isAvailable": barSeatsInfoDetail.isAvailable,
                } for barSeatsInfo in barSeatsPlan.barseatsinfo_set.prefetch_related('barseatsinfodetail_set').all()
                for barSeatsInfoDetail in barSeatsInfo.barseatsinfodetail_set.all()
            ]
        }

    @staticmethod
    def retrievePointsOffers(storeId):
        return [
            {
                "text": pointOffer.text,
                "value": pointOffer.value
            } for pointOffer in models.PointsOffer.objects.filter(storeId=storeId).distinct().all()
        ]

    @staticmethod
    def retrievePeopleAvailability(data):
        def isAvailableDayTime(schedule: models.DaySchedule, reservations, people):
            totalPeopleReserved = 0
            for reservation in reservations:
                totalPeopleReserved += reservation.people

            return schedule.availableNumberOfPeople - totalPeopleReserved > people

        def getAvailableDayTimes(schedule: models.DaySchedule or models.SpecialDaySchedule, people, reservations):
            dayTimes = []

            for dayTime in schedule.daytime_set.all():
                if not dayTime.enabled:
                    continue
                reservations = reservations.filter(wishDate__hour=dayTime.hours,
                                                   wishDate__minute=dayTime.minutes).distinct()
                if isAvailableDayTime(schedule, reservations, people):
                    dayTimes.append(
                        {"hours": dayTime.hours, "minutes": dayTime.minutes, "discount": dayTime.discount or None})

            return dayTimes

        def scheduleSerializer(schedule: models.DaySchedule, people, reservations):
            dayTimes = getAvailableDayTimes(schedule, people, reservations)
            return {
                "availability": True if len(dayTimes) > 0 else False,
                "date": utils.serializeTimezone(schedule.yearlyDate.date),
                "dayTimes": dayTimes
            }

        start = utils.deSerializeTimezone(data['dateFrom']).date()
        end = utils.deSerializeTimezone(data['dateTo']).date()
        daySchedules = models.DaySchedule.objects.filter(yearlyDate__date__range=(start, end), isSpecial=False,
                                                         storeId_id=data["storeId"]).distinct() \
            .prefetch_related('daytime_set', 'reservation_set', 'yearlyDate').all()
        specialDaySchedules = models.SpecialDaySchedule.objects.filter(yearlyDate__date__range=(start, end),
                                                                       storeId_id=data["storeId"]).distinct() \
            .prefetch_related('daytime_set', 'reservation_set', 'yearlyDate').all()

        return [scheduleSerializer(schedule, data["people"], schedule.reservation_set.all()) for schedule in
                daySchedules] + [scheduleSerializer(schedule, data["people"], schedule.reservation_set.all()) for
                                 schedule in specialDaySchedules]


class StoreStepDealsService:
    @staticmethod
    def retrieveStoreDealsSchedule(data):
        datetime_range = (
            datetime.datetime.combine(datetime.datetime.strptime(data["date"], "%Y-%m-%d"), datetime.time.min),
            datetime.datetime.combine(datetime.datetime.strptime(data["date"], "%Y-%m-%d"), datetime.time.max)
        )

        query = models.DaySchedule.objects.filter(yearlyDate__date__range=datetime_range) \
            .prefetch_related('storeId', 'daytime_set', 'deals', 'event', 'music_set__musicType',
                              'barSeatsPlanId__barseatsinfo_set').first()

        if query is None:
            return None
        if query.isSpecial:
            query = models.SpecialDaySchedule.objects.filter(yearlyDate__date__range=datetime_range) \
                .prefetch_related('storeId', 'daytime_set', 'deals', 'event', 'music_set__musicType',
                                  'barSeatsPlan__barseatsinfo_set').first()

        data = {
            "day": data["date"],
            "dayTimes": serializers.DealDayTimeSerializer(query.daytime_set.all(), many=True).data,
            "deals": [{"id": d.id,
                       "maxPeople": d.maxPeople,
                       "price": d.price,
                       "description": d.description,
                       "beverageNum": d.beverageDealsItem.beverageNumber} if query.storeId.storeType != 2 and d.beverageDealsItem is not None else
                      {"maxPeople": d.maxPeople,
                       "price": d.price,
                       "description": d.description} for d in query.deals.all()],
            "event": {
                "eventImg": query.event.eventImg.id if query.event is not None else None,
                "eventName": query.event.eventName if query.event is not None else None
            },
            "hasEvent": query.hasEvent,
            "isOpen": query.storeId.storeOpen,
            "maxPeople": query.storeId.maxPeople,
            "musics": [{"id": m.id, "name": m.musicType.name} for m in query.music_set.all()],
            "person": query.people,
            "price": query.price
        }

        return data


class ReservationService:
    @staticmethod
    def retrieveReservations(token, pageNumber=None, pageSize=None, reservationId=None, cancelled=False):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        if reservationId is None:
            query = models.Reservation.objects.filter(simpleUserId=simpleUser, cancelled=cancelled).prefetch_related(
                'dayScheduleId__deals', 'storeId__address__province',
                'storeId__address__postalCode', 'storeId__city', "reservationPointsOffer",
                "reservationseatsinfo_set__seat__seatsInfoId",
                "reservationseatsinfo_set__seatInfoDetails",
                "reservationsbarseatsinfo_set__barSeatsInfo__barseatsinfodetail_set")
        else:
            query = models.Reservation.objects.filter(simpleUserId=simpleUser, cancelled=cancelled,
                                                      id=reservationId).prefetch_related(
                'dayScheduleId__deals', 'storeId__address__province',
                'storeId__address__postalCode', 'storeId__city',
                "reservationseatsinfo_set__seat__seatsInfoId",
                "reservationseatsinfo_set__seatInfoDetails",
                "reservationsbarseatsinfo_set__barSeatsInfo__barseatsinfodetail_set")

        if pageSize is not None:
            query = query[(pageNumber - 1) * pageSize:pageNumber * pageSize]

        data = []
        for q in query:
            d = {
                "id": q.id,
                "reservationNumber": q.reservationNumber,
                "storeType": q.storeId.storeType,
                "storeName": q.storeId.name,
                "address": {
                    "address": q.storeId.address.address,
                    "city": q.storeId.city.name,
                    "postalCode": q.storeId.address.postalCode.code,
                    "coordinates": {
                        "lat": q.storeId.address.latitude,
                        "lon": q.storeId.address.longitude
                    }
                },
                "storeId": q.storeId.id,
                "storeAttachmentId": q.storeId.attachment.objectUrl,
                "storeBannerId": q.storeId.banner.id,
                "fullname": q.fullname,
                "phone": q.phone,
                "couponcode": q.couponCode,
                "pointsburned": q.pointsburned,
                "discount": q.discount,
                "wishDate": q.wishDate,
                "bottles": q.bottles,
                "price": q.price,
                "people": q.people,
                "comment": q.comment,
                "dealId": q.dealId,
                "dealDescription": q.dealDescription,
                "cancelled": q.cancelled,
                "pointswon": q.pointswon,
                "reservationPointsOffer": serializers.ReservationPointsOfferSerializer(q.reservationPointsOffer).data
                if q.reservationPointsOffer else None,
                "reservationSeatsInfo": {
                    "studentPass": False,
                    "selectedSeatsInfo": [
                        {
                            "id": rsi.seat.seatsInfoId.seatId,
                            "infoId": rsi.seatInfoDetails.infoId,
                            "people": rsi.seatInfoDetails.people,
                            "minPeople": rsi.seatInfoDetails.minPeople,
                            "maxPeople": rsi.seatInfoDetails.maxPeople,
                            "minPrice": rsi.seatInfoDetails.minPrice
                        } for rsi in q.reservationseatsinfo_set.all()
                    ]
                } if q.reservationseatsinfo_set.all() is not None else None,
                "reservationBarSeatsInfo": {
                    "selectedBarSeatsInfo": [
                        {
                            "id": rbsi.id,
                            "name": rbsi.barSeatsInfo.name,
                            "barSeatsInfoDetails": [
                                {
                                    "infoId": detail.infoId,
                                    "people": detail.people,
                                    "minPeople": detail.minPeople,
                                    "maxPeople": detail.maxPeople,
                                    "minPrice": detail.minPrice,
                                    "seatName": detail.seatName
                                } for detail in rbsi.barSeatsInfo.barseatsinfodetail_set.all()
                            ]
                        } for rbsi in q.reservationsbarseatsinfo_set.all()
                    ]
                } if q.reservationsbarseatsinfo_set.all() is not None else None
            }
            data.append(d)

        if reservationId is not None:
            return data[0] if len(data) > 0 else None
        return data

    @staticmethod
    def cancelReservation(reservationId):
        reservation = models.Reservation.objects.filter(id=reservationId).first()
        reservation.cancelled = True
        reservation.save()

    @staticmethod
    def retrieveExistingReview(token, reservationId):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        if reservationId is not None:
            query = models.Review.objects.filter(simpleUserId=simpleUser) \
                .prefetch_related('reservation__storeId__address', 'storeId__address__province',
                                  'storeId__address__postalCode', "storeId__city")
        else:
            query = models.Review.objects.filter(simpleUserId=simpleUser) \
                .prefetch_related('reservation__storeId__address', 'storeId__address__province',
                                  'storeId__address__postalCode', "storeId__city")

        data = []

        for q in query:
            d = {
                "review": {
                    "header": {
                        "storeId": q.storeId.id,
                        "averageStars": q.averageStars,
                        "comment": q.comment,
                        "createDate": q.createDate,
                        "reservationId": q.reservation.id,
                        "firstName": simpleUser.firstname
                    },
                    "detail": [
                        {
                            "stars": q.entertainment,
                            "type": 1
                        },
                        {
                            "stars": q.place,
                            "type": 3
                        },
                        {
                            "stars": q.service,
                            "type": 2
                        },
                        {
                            "stars": q.quality,
                            "type": 4
                        }
                    ],
                }
            }
            data.append(d)

        if reservationId is not None:
            return data[0] if len(data) > 0 else None
        return data

    @staticmethod
    def storeUserReview(token, data):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        details = data["detail"]
        header = data["header"]
        entertainment = None,
        service = None
        place = None
        quality = None

        for detail in details:
            if detail["type"] == 1:
                entertainment = detail["stars"]
            elif detail["type"] == 2:
                service = detail["stars"]
            elif detail["type"] == 3:
                place = detail["stars"]
            elif detail["type"] == 4:
                quality = detail["stars"]

        averageStars = (entertainment + service + place + quality) / 4

        models.Review.objects.create(comment=header["comment"], createDate=datetime.datetime.now(),
                                     averageStars=averageStars, entertainment=entertainment,
                                     service=service, place=place, quality=quality, storeId_id=header["storeId"],
                                     simpleUserId=simpleUser, reservation_id=header["reservationId"])

        store = models.Store.objects.filter(id=header["storeId"]).prefetch_related("reviewsDetail",
                                                                                   "review_set").first()

        entertainment = 0
        service = 0
        place = 0
        quality = 0

        store.reviewsDetail.starsCount += 1
        for review in store.review_set.all():
            entertainment += review.entertainment
            service += review.service
            place += review.place
            quality += review.quality

        entertainment /= store.reviewsDetail.starsCount
        service /= store.reviewsDetail.starsCount
        place /= store.reviewsDetail.starsCount
        quality /= store.reviewsDetail.starsCount
        averageStars = (entertainment + place + service + quality) / 4

        store.reviewsDetail.entertainment = entertainment
        store.reviewsDetail.service = service
        store.reviewsDetail.place = place
        store.reviewsDetail.quality = quality
        store.reviewsDetail.averageStars = averageStars
        store.reviewsDetail.save()

        return {
            "success": True
        }

    @staticmethod
    def retrieveReviewDetailTypes():
        reviewDetails = models.ReviewDetailsType.objects.all()
        serializer = serializers.ReviewDetailsSerializer(reviewDetails, many=True)

        return serializer.data

    @staticmethod
    def reserveTempSeats(data, token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        if "seats" in data:
            seats = data["seats"]
            for seat in seats:
                models.TempSeatsReservation.objects.create(
                    storeId=data["storeId"],
                    wishDate=data["wishDate"],
                    seatInfoId=seat["id"],
                    seatInfoDetailsId=seat["infoId"]
                )

        return True

    @staticmethod
    def submitReservation(data, token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser = user.simpleuser

        reservation = models.Reservation.objects \
            .create(fullname=data["fullname"],
                    phone=data["phone"],
                    couponCode=data["couponcode"],
                    pointsburned=data["pointsburned"],
                    discount=data["discount"],
                    storeId_id=data["storeId"],
                    wishDate=data["wishDate"],
                    bottles=data["bottles"],
                    price=data["price"],
                    people=data["people"],
                    comment=data["comment"],
                    dealId=data["dealId"] if "dealId" in data else None,
                    notReal=data["notReal"],
                    simpleUserId=simpleUser)

        reservation.reservationNumber = utils.generateReservationCode(data["storeId"], reservation.id, data["fullname"])
        reservation.save()

        if "liveStagesInfo" in data and data["liveStagesInfo"]:
            liveStagesInfo = data["liveStagesInfo"]
            for reservationSeat in liveStagesInfo["reservationSeats"]:
                models.ReservationSeatsInfo.objects \
                    .create(seat=models.Seat.objects.filter(seatsInfoId__seatId=reservationSeat["id"]).first(),
                            seatInfoDetails=models.SeatsInfoDetail.objects.filter(
                                infoId=reservationSeat["infoId"]).first(),
                            reservationId=reservation)

        if "barSelectedSeats" in data and data["barSelectedSeats"]:
            barSelectedSeats = data["barSelectedSeats"]
            for barSelectedSeat in barSelectedSeats:
                models.ReservationsBarSeatsInfo.objects \
                    .create(reservationId=reservation,
                            barSeatsInfo=models.BarSeatsInfo.objects.filter(name=barSelectedSeat["id"])) \
                    .barSeatsInfoDetail.add(
                    models.BarSeatsInfoDetail.objects.filter(infoId=barSelectedSeat["infoId"]).first())

        simpleUser.points += - (data["pointsburned"] or 0)  # pointswon?

        simpleUser.save()
        return {
            "newPoints": simpleUser.points
        }
