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
    def getStoreListing(request_data):
        for music_id in request_data["musicIds"]:
            models.WeeklySchedule.objects.music_set.filter

        args = [request_data["storeType"]]
        query = f"""SELECT Store.id, name, stars, starsCount, hasEvent, hasDeals,
                           attachmentId, price, availableNumberOfPeople,
                           storeType, storeOpen FROM Store JOIN WeeklySchedule WS on Store.id = WS.storeId
                           JOIN Music M on WS.id = M.weeklyScheduleId JOIN MusicType MT on M.musicType_id = MT.id
                    JOIN YearlyDate YD on WS.yearlyDate = YD.id WHERE YD.date = '{request_data["currentDate"]}'
                   AND Store.storeType = %s"""
        # data = models.Store.objects.raw(query, request_data["currentDate"], request_data["storeType"])
        if "hasDeals" in request_data:
            query += " AND hasDeals = %s"
            # data = data.filter(hasDeals=request_data["hasDeals"])
            args.append(request_data["hasDeals"])
        if "hasEvent" in request_data:
            query += " AND hasEvent = %s"
            # data = data.filter(hasDeals=request_data["hasEvent"])
            args.append(request_data["hasEvent"])

        data = models.Store.objects.raw(query, args)
        serializer = serializers.ListingSerializer(data, many=True)
        print(data.query)
        return serializer.data

    @staticmethod
    def getListing(request_data, pageSize, pageNumber):
        sortBy = 1
        if 'sortBy' in request_data:
            sortBy = request_data['sortBy']

        q = Q(weeklyschedule__yearlyDate__date=request_data['currentDate'])
        query = models.Store.objects.filter(storeType=request_data['storeType']). \
            prefetch_related('weeklyschedule_set__yearlyDate', 'weeklyschedule_set__music_set__musicType',
                             'floorPlan__seat_set__seatsInfoDetails', 'address__province',
                             'address__postalCode__cityId')

        if 'hasParties' in request_data:
            q &= Q(weeklyschedule__hasEvent=request_data['hasParties'])

        if 'hasDeals' in request_data:
            q &= Q(weeklyschedule__hasDeals=request_data['hasParties'])

        if 'cityId' in request_data:
            q &= Q(address__postalCode__cityId=request_data['cityId'])

        query = query.filter(q)

        if 'musicIds' in request_data:
            for musicId in request_data['musicIds']:
                query = query.filter(weeklyschedule__music__musicType=musicId)

        if pageSize is not None:
            query = query[(pageNumber - 1) * pageSize:pageNumber * pageSize]

        data = []
        for q in query:
            isOpen = q.storeOpen
            ws = q.weeklyschedule_set.first()
            minimumReservationPrice = ws.price
            minimumReservationPersons = ws.people
            if q.floorPlanEnabled:
                seats = q.floorPlan.seat_set.all()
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
                'hasParties': ws.hasEvent if isOpen else None,
                'hasDeals': ws.hasDeals if isOpen else None,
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
