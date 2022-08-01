from errno import errorcode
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


class ListingService:
    @staticmethod
    def getListing(request_data, pageSize, pageNumber):
        sortBy = 1
        if 'sortBy' in request_data:
            sortBy = request_data['sortBy']

        query = models.Store.objects.filter(storeType=request_data['storeType'], dayschedule__yearlyDate__date=request_data['currentDate'],
                                            specialdayschedule__yearlyDate__date=request_data['currentDate']). \
            prefetch_related('dayschedule_set__yearlyDate', 'dayschedule_set__music_set__musicType',
                             'specialdayschedule_set__music_set__musicType',
                             'dayschedule_set__floorPlanId__seat_set__seatsinfodetails_set', 'address__province',
                             'address__postalCode__cityId')

        models.Store.objects.filter()

        q = Q()

        if 'hasParties' in request_data:
            q &= Q(dayschedule__hasEvent=request_data['hasParties'], specialdayschedule__hasEvent=request_data['hasParties'])

        if 'hasDeals' in request_data:
            q &= Q(dayschedule__hasDeals=request_data['hasDeals'], specialdayschedule__hasDeals=request_data['hasDeals'])

        if 'cityId' in request_data:
            q &= Q(address__postalCode__cityId=request_data['cityId'])

        query = query.filter(q)

        if 'musicIds' in request_data:
            for musicId in request_data['musicIds']:
                query = query.filter(dayschedule__music__musicType=musicId, specialdayschedule__music__musicType=musicId)

        if pageSize is not None:
            query = query[(pageNumber - 1) * pageSize:pageNumber * pageSize]

        data = []
        for q in query:
            isOpen = q.storeOpen
            ds = q.dayschedule_set.first()
            if ds.isSpecial:
                ds = q.specialdayschedule_set.first()
            minimumReservationPrice = ds.price
            minimumReservationPersons = ds.people
            if q.floorPlanEnabled:
                seats = ds.floorPlanId.seat_set.all()
                for seat in seats:
                    for detail in seat.seatsInfoDetails.all():
                        if int(detail.people) < minimumReservationPersons:
                            minimumReservationPersons = int(detail.people)
                        if minimumReservationPrice > int(detail.minPrice):
                            minimumReservationPrice = int(detail.minPrice)

            d = {
                'id': q.id,
                'name': q.name,
                'city': q.address.province.name,
                'stars': q.stars if isOpen else None,
                'starsCount': q.starsCount if isOpen else None,
                'hasParties': ds.hasEvent if isOpen else None,
                'hasDeals': ds.hasDeals if isOpen else None,
                'attachmentId': q.attachmentId,
                'minimumReservationPrice': minimumReservationPrice if isOpen else None,
                'minimumReservationPersons': minimumReservationPersons if isOpen else None,
                'storeType': q.storeType,
                'isOpen': isOpen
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


class NotificationService:
    @staticmethod
    def retrieveNotifications(token: str):
        user = models.User.objects.filter(token=token).first()
        simpleUser = models.SimpleUser.objects.filter(user=user).first()
        if user is None:
            return None
        serializer = serializers.NotificationSerializer(simpleUser.notifications.order_by("-createDate")[:25],
                                                        many=True)
        return serializer.data


class UserService:
    @staticmethod
    def registerUser(data):
        if models.User.objects.filter(email=data["email"]).first() is not None:
            raise faults.ServiceFault("Email already exists", error_code=error_codes.EMAIL_ALREADY_EXISTS)

        user = models.User.objects.create_user(email=data["email"], password=data["password"], role="SIMPLE_USER")
        user = models.User.objects.filter(id=user.id).prefetch_related("phone").first()
        token = Token.objects.create(user=user)
        user.token = token.key
        user.save()
        simpleUser = models.SimpleUser.objects.create(user=user, firstname=data["firstName"], lastname=data["lastName"],
                                                      points=1000)

        registerUserSerializer = serializers.UserSerializer(user)
        registerSimpleUserSerializer = serializers.SimpleUserSerializer(simpleUser)
        data = dict(registerUserSerializer.data) | dict(registerSimpleUserSerializer.data)
        print(data)

        return data

    @staticmethod
    def registerFacebookUser(data):
        if models.User.objects.filter(email=data["email"]).first() is not None:
            raise faults.ServiceFault("Email already exists", error_code=error_codes.EMAIL_ALREADY_EXISTS)

        user = models.User.objects.create_user(email=data["email"], password=data["password"], role="SIMPLE_USER",
                                               image=data["image"])
        user = models.User.objects.filter(id=user.id).prefetch_related("phone").first()
        token = Token.objects.create(user=user)
        user.token = token.key
        user.save()
        simpleUser = models.SimpleUser.objects.create(user=user, firstname=data["firstName"], lastname=data["lastName"],
                                                      points=1000, isFromSocial=True)

        registerUserSerializer = serializers.UserSerializer(user)
        registerSimpleUserSerializer = serializers.SimpleUserSerializer(simpleUser)
        data = dict(registerUserSerializer.data) | dict(registerSimpleUserSerializer.data)
        print(data)

        return data

    @staticmethod
    def registerGoogleUser(data):
        if models.User.objects.filter(email=data["email"]).first() is not None:
            raise faults.ServiceFault("Email already exists", error_code=error_codes.EMAIL_ALREADY_EXISTS)

        user = models.User.objects.create_user(email=data["email"], password=data["password"], role="SIMPLE_USER",
                                               image=data["image"])
        user = models.User.objects.filter(id=user.id).prefetch_related("phone").first()
        token = Token.objects.create(user=user)
        user.token = token.key
        user.save()
        simpleUser = models.SimpleUser.objects.create(user=user, firstname=data["firstName"], lastname=data["lastName"],
                                                      points=1000, isFromSocial=True,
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


class PointsConfigurationService:
    @staticmethod
    def retrievePointsEarned():
        pointsConfigurations = models.PointsConfiguration.objects.all()
        serializer = serializers.PointsConfigurationSerializer(pointsConfigurations, many=True)

        return serializer.data


class FeaturedService:
    @staticmethod
    def retrieveFeaturedEvents():
        retrieveFeaturedEventsQuerySet = models.FeaturedEvent.objects.prefetch_related("event", "store").all()
        retrieveFeaturedEventsResponse = []
        for query in retrieveFeaturedEventsQuerySet:
            query: models.FeaturedEvent
            retrieveFeaturedEventsResponse.append({
                "id": query.store.id,
                "storeType": query.store.storeType,
                "eventName": query.event.eventName,
                "eventTexts": query.event.eventText,
                "eventImg": serializers.ImageSerializer(query.event.eventImg).data
            })
        return retrieveFeaturedEventsResponse

    @staticmethod
    def retrieveFeaturedStores():
        retrieveFeaturedEventsQuerySet = models.FeaturedStore.objects.prefetch_related("event", "store").all()
        retrieveFeaturedEventsResponse = []
        for query in retrieveFeaturedEventsQuerySet:
            query: models.FeaturedEvent
            retrieveFeaturedEventsResponse.append({
                "id": query.store.id,
                "storeType": query.store.storeType,
                "eventName": query.event.eventName,
                "eventTexts": query.event.eventText,
                "eventImg": serializers.ImageSerializer(query.event.eventImg).data
            })
        return retrieveFeaturedEventsResponse


class CityService:
    @staticmethod
    def retrieveCities(data):
        currentCity = models.City.objects.filter(postcode__code=data.postalCode, countryCode=data.countryCode).first()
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
    def saveNewsLetters(data, token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser: models.SimpleUser = user.simpleUser
        simpleUser.newsLetters = data["newsLetters"]
        simpleUser.save()

    @staticmethod
    def retrieveNewLetters(token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser: models.SimpleUser = user.simpleUser
        return {"newsLetters": simpleUser.newsLetters}


class GeneralInformationService:
    @staticmethod
    def whatIs():
        whatIs: models.GeneralInformation = models.GeneralInformation.objects.filter(type='what-is').first()
        if whatIs is None:
            raise faults.ServiceFault('Object not found!', error_code=error_codes.OBJECT_NOT_FOUND)
        return whatIs.description

    @staticmethod
    def howItWorks():
        howItWorks: models.GeneralInformation = models.GeneralInformation.objects.filter(type='how-it-works').first()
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
        termsOfUse: models.GeneralInformation = models.GeneralInformation.objects.filter(type='terms-of-use').first()
        if termsOfUse is None:
            raise faults.ServiceFault('Object not found!', error_code=error_codes.OBJECT_NOT_FOUND)
        return termsOfUse.description

    @staticmethod
    def privacyPolicy():
        privacyPolicy: models.GeneralInformation = models.GeneralInformation.objects.filter(type='privacy-policy').first()
        if privacyPolicy is None:
            raise faults.ServiceFault('Object not found!', error_code=error_codes.OBJECT_NOT_FOUND)
        return privacyPolicy.description

    @staticmethod
    def retrieveCommunication():
        communications = models.GeneralInformation.objects.filter(type__in=['email', 'telephone']).first()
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
        return {"success":True}


class SearchService:
    @staticmethod
    def searchWithLetters(data, token):
        user: models.User = models.User.objects.filter(token=token).first()
        if user is None:
            raise faults.ServiceFault("Invalid token authentication!",
                                      error_code=error_codes.INVALID_TOKEN_AUTHORIZATION)
        simpleUser: models.SimpleUser = user.simpleUser

        models.RecentSearch.objects.create(searchText=data['letters'], simpleUser=simpleUser)

        stores = models.Store.objects.filter(storeType=data['storeType'], name__icontains=data['letters'])

        query = models.Store.objects.filter(storeType=request_data['storeType'], dayschedule__yearlyDate__date=request_data['currentDate'],
                                            specialdayschedule__yearlyDate__date=request_data['currentDate']). \
            prefetch_related('dayschedule_set__yearlyDate', 'dayschedule_set__music_set__musicType',
                             'specialdayschedule_set__music_set__musicType',
                             'dayschedule_set__floorPlanId__seat_set__seatsinfodetails_set', 'address__province',
                             'address__postalCode__cityId')
