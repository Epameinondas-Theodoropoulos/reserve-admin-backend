from rest_framework.serializers import ModelSerializer
from rest_framework import serializers
from . import models
from . import utils


class ImageSerializer(ModelSerializer):
    class Meta:
        model = models.Image
        fields = ['objectUrl', 'lastModified', 'lastModifiedDate', 'name', 'size', 'type', 'webkitRelativePath']


class FullNameSerializer(ModelSerializer):
    class Meta:
        model = models.User
        fields = ["firstName", "lastName"]


class PhoneSerializer(ModelSerializer):
    class Meta:
        model = models.Phone
        fields = ["dialCode", "internationalNumber", "isoCode", "nationalNumber"]


class UserSerializer(ModelSerializer):
    class Meta:
        model = models.User
        fields = ["id", "email", "token", "phone"]


class SimpleUserSerializer(ModelSerializer):
    phone = PhoneSerializer(read_only=True, required=False)
    image = serializers.CharField(max_length=1024, source="user.image")

    class Meta:
        model = models.SimpleUser
        fields = ["points", "fullName", "phone", "image"]


class NotificationSerializer(ModelSerializer):
    class Meta:
        model = models.Notification
        fields = '__all__'


class PointsOfferSerializer(ModelSerializer):
    class Meta:
        model = models.PointsOffer
        fields = ["storeId", "text", "value"]


class FeaturedEventStoreSerializer(ModelSerializer):
    class Meta:
        model = models.Store
        fields = ["storeId", "storeType"]


class FeaturedEventsEventSerializer(ModelSerializer):
    class Meta:
        model = models.Event
        fields = ["eventName", "eventText", "eventImg"]


class RetrieveCitiesSerializer(ModelSerializer):
    class Meta:
        model = models.City
        fields = ["id", "name"]


class RetrieveMusicCategoriesSerializer(ModelSerializer):
    class Meta:
        model = models.MusicType
        fields = "__all__"


class FaqSerializer(ModelSerializer):
    class Meta:
        model = models.Faq
        fields = ['question', 'answer']


class RetrieveCommunicationSerializer(ModelSerializer):
    class Meta:
        model = models.GeneralInformation
        fields = ['type', 'description']


class SubmitReportSerializer(ModelSerializer):
    class Meta:
        model = models.ErrorReport
        fields = ['email', 'fullname', 'description']


class DealDayTimeSerializer(ModelSerializer):
    class Meta:
        model = models.DayTime
        fields = ['hours', 'minutes']


class ReservationPointsOfferSerializer(ModelSerializer):
    class Meta:
        model = models.ReservationPointsOffer
        fields = ["text", "value"]


class RetrievePointsConfigurationSerializer(ModelSerializer):
    class Meta:
        model = models.PointsConfiguration
        fields = ('text', 'value', 'storeType')


class ReviewDetailsSerializer(ModelSerializer):
    class Meta:
        model = models.ReviewDetailsType
        fields = ["code", "name", "description"]


class SimpleUserSerializerAuthenticationResponse(ModelSerializer):
    token = serializers.CharField(max_length=512, source="user.token")
    email = serializers.CharField(max_length=60, source="user.email")
    # fullName = FullNameSerializer(read_only=True)
    phone = PhoneSerializer(read_only=True, source="user.phone")
    image = serializers.CharField(max_length=1024, source="user.image")

    class Meta:
        model = models.SimpleUser
        fields = ['id', 'email', 'points', 'fullName', 'phone', 'image', 'token', 'isFromFacebook', 'isFromGoogle']


class ListingStoresSerializerWithDist(ModelSerializer):
    city = serializers.CharField(source='address.province.name')
    stars = serializers.DecimalField(source='reviewsDetail.averageStars', max_digits=2, decimal_places=1)
    starsCount = serializers.IntegerField(source='reviewsDetail.starsCount')
    hasParties = serializers.SerializerMethodField(method_name="getHasParties")
    hasDeals = serializers.SerializerMethodField(method_name='getHasDeals')
    attachmentId = serializers.CharField(source='attachment.objectUrl')
    minimumReservationPrice = serializers.SerializerMethodField(method_name='getMinimumReservationPrice')
    minimumReservationPersons = serializers.SerializerMethodField(method_name='getMinimumReservationPersons')
    isOpen = serializers.CharField(source='storeOpen')
    createDate = serializers.SerializerMethodField(method_name='getCreateDate')
    dist = serializers.SerializerMethodField(method_name="getDistance", required=False)

    def getHasParties(self, store: models.Store):
        daySchedule: models.DaySchedule = store.dayschedule_set.first()
        return daySchedule.hasEvent

    def getHasDeals(self, store: models.Store):
        daySchedule: models.DaySchedule = store.dayschedule_set.first()
        return daySchedule.hasDeals

    def getMinimumReservationPrice(self, store: models.Store):
        ds: models.DaySchedule = store.dayschedule_set.first()
        minimumReservationPrice = ds.price
        if store.floorPlanEnabled:
            seats = ds.floorPlanId.seat_set.all()
            minFactor = -1
            for seat in seats:
                for detail in seat.seatsinfodetail_set.all():
                    factor = detail.minPrice / detail.minPeople
                    if factor < minFactor:
                        minFactor = factor
                        minimumReservationPrice = detail.minPrice
        return minimumReservationPrice

    def getMinimumReservationPersons(self, store: models.Store):
        ds: models.DaySchedule = store.dayschedule_set.first()
        minimumReservationPersons = ds.price
        if store.floorPlanEnabled:
            seats = ds.floorPlanId.seat_set.all()
            minFactor = -1
            for seat in seats:
                for detail in seat.seatsinfodetail_set.all():
                    factor = detail.minPrice / detail.minPeople
                    if factor < minFactor:
                        minFactor = factor
                        minimumReservationPersons = detail.minPeople
        return minimumReservationPersons

    def getCreateDate(self, store: models.Store):
        return utils.serializeTimezone(store.createDate)

    def getDistance(self, store: models.Store):
        return getattr(store, 'dist', None)

    class Meta:
        model = models.Store
        fields = ['id', 'name', 'city', 'stars', 'starsCount', 'hasParties', 'hasDeals', 'attachmentId',
                  'minimumReservationPrice', 'minimumReservationPersons', 'storeType', 'isOpen', 'createDate', 'online', 'dist']


class ListingStoresSerializer(ModelSerializer):
    city = serializers.CharField(source='address.province.name')
    stars = serializers.DecimalField(source='reviewsDetail.averageStars', max_digits=2, decimal_places=1)
    starsCount = serializers.IntegerField(source='reviewsDetail.starsCount')
    hasParties = serializers.SerializerMethodField(method_name="getHasParties")
    hasDeals = serializers.SerializerMethodField(method_name='getHasDeals')
    attachmentId = serializers.CharField(source='attachment.objectUrl')
    minimumReservationPrice = serializers.SerializerMethodField(method_name='getMinimumReservationPrice')
    minimumReservationPersons = serializers.SerializerMethodField(method_name='getMinimumReservationPersons')
    isOpen = serializers.CharField(source='storeOpen')
    createDate = serializers.SerializerMethodField(method_name='getCreateDate')

    def getHasParties(self, store: models.Store):
        daySchedule: models.DaySchedule = store.dayschedule_set.first()
        return daySchedule.hasEvent

    def getHasDeals(self, store: models.Store):
        daySchedule: models.DaySchedule = store.dayschedule_set.first()
        return daySchedule.hasDeals

    def getMinimumReservationPrice(self, store: models.Store):
        ds: models.DaySchedule = store.dayschedule_set.first()
        minimumReservationPrice = ds.price
        if store.floorPlanEnabled:
            seats = ds.floorPlanId.seat_set.all()
            minFactor = -1
            for seat in seats:
                for detail in seat.seatsinfodetail_set.all():
                    factor = detail.minPrice / detail.minPeople
                    if factor < minFactor:
                        minFactor = factor
                        minimumReservationPrice = detail.minPrice
        return minimumReservationPrice

    def getMinimumReservationPersons(self, store: models.Store):
        ds: models.DaySchedule = store.dayschedule_set.first()
        minimumReservationPersons = ds.price
        if store.floorPlanEnabled:
            seats = ds.floorPlanId.seat_set.all()
            minFactor = -1
            for seat in seats:
                for detail in seat.seatsinfodetail_set.all():
                    factor = detail.minPrice / detail.minPeople
                    if factor < minFactor:
                        minFactor = factor
                        minimumReservationPersons = detail.minPeople
        return minimumReservationPersons

    def getCreateDate(self, store: models.Store):
        return utils.serializeTimezone(store.createDate)

    class Meta:
        model = models.Store
        fields = ['id', 'name', 'city', 'stars', 'starsCount', 'hasParties', 'hasDeals', 'attachmentId',
                  'minimumReservationPrice', 'minimumReservationPersons', 'storeType', 'isOpen', 'createDate', 'online']


class FeaturedEventsSerializer(ModelSerializer):
    id = serializers.IntegerField(source="store.id")
    storeType = serializers.CharField(source="store.storeType")
    eventName = serializers.CharField(source="event.eventName")
    eventTexts = serializers.CharField(source="event.eventText")
    eventImg = serializers.CharField(source="event.eventImg")

    class Meta:
        model = models.FeaturedEvent
        fields = ['id', 'storeType', 'eventName', 'eventTexts', 'eventImg']


class RetrievePeopleAvailabilitySerializerResp(ModelSerializer):
    # availability = models.

    class Meta:
        model = models.DaySchedule
        fields = '__all__'
