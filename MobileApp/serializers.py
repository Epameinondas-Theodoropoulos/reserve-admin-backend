from rest_framework.serializers import ModelSerializer, Serializer
from rest_framework import serializers
from . import models


class FullNameSerializer(ModelSerializer):
    class Meta:
        model = models.User
        fields = ["firstName", "lastName"]


class PhoneSerializer(ModelSerializer):
    class Meta:
        models = models.Phone
        fields = ["dialCode", "internationalNumber", "isoCode", "nationalNumber", "image"]


class UserSerializer(ModelSerializer):
    class Meta:
        model = models.User
        fields = ["id", "email", "token", "phone"]


class SimpleUserSerializer(ModelSerializer):
    fullName = FullNameSerializer(read_only=True)
    phone = PhoneSerializer(read_only=True)

    class Meta:
        model = models.SimpleUser
        fields = ["points", "fullName", "phone"]


class NotificationSerializer(ModelSerializer):
    class Meta:
        model = models.Notification
        fields = '__all__'


class PointsConfigurationSerializer(ModelSerializer):
    class Meta:
        model = models.PointsConfiguration
        fields = ["storeId", "text", "value"]
