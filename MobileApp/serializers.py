from rest_framework.serializers import ModelSerializer
from rest_framework import serializers
from . import models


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
