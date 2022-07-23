from rest_framework.decorators import api_view
from . import services
from rest_framework.response import Response
from rest_framework import status
from . import faults
from . import error_codes


@api_view(['POST'])
def storeListing(request):
    return Response(services.ListingService.getListing(request.data,
                                                       int(request.GET[
                                                               'pageSize']) if 'pageSize' in request.GET else None,
                                                       int(request.GET[
                                                               'pageNumber']) if 'pageNumber' in request.GET else 1),
                    status=status.HTTP_200_OK)


@api_view(['GET'])
def retrieveNotifications(request):
    print(request.headers)
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    print(token)
    return Response(services.NotificationService.retrieveNotifications(token), status=status.HTTP_200_OK)


@api_view(['POST'])
def register(request):
    try:
        data = services.UserService.registerUser(request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code == 0:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def facebookRegister(request):
    try:
        data = services.UserService.registerFacebookUser(request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code == 0:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def googleRegister(request):
    try:
        data = services.UserService.registerGoogleUser(request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code == 0:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def login(request):
    try:
        data = services.UserService.loginUser(request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code == 0:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def autoLogin(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]

    try:
        data = services.UserService.autoLoginUser(token)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def sendUuidToEmail(request):
    try:
        data = services.UserService.sendUuidToEmail(request.data)
        return Response(data, status=status.HTTP_202_ACCEPTED)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_422_UNPROCESSABLE_ENTITY)


@api_view(['POST'])
def sendUuidFromEmail(request):
    try:
        data = services.UserService.sendUuidFromEmail(request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def confirmPassword(request):
    try:
        data = services.UserService.confirmPassword(request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def changePassword(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]

    try:
        data = services.ProfileService.changePassword(token, request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def submitProfile(request):
    try:
        data = services.ProfileService.submitProfile(request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_422_UNPROCESSABLE_ENTITY)


@api_view(['GET'])
def retrievePointsEarned(request):
    try:
        data = services.PointsConfigurationService.retrievePointsEarned()
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_404_NOT_FOUND)


@api_view(['GET'])
def retrieveFavouritesStores(request):
    pageSize = int(request.GET['pageSize']) if 'pageSize' in request.GET else None
    pageNumber = int(request.GET['pageNumber']) if 'pageNumber' in request.GET else 1


@api_view(['DELETE'])
def deleteNotification(request):
    if 'Authorization' not in request.headers:
        return Response(status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]


@api_view(['GET'])
def retrieveFeaturedEvents(request):
    data = services.FeaturedService.retrieveFeaturedEvents()
    return Response(data, status=status.HTTP_200_OK)


@api_view(['POST'])
def retrieveCities(request):
    data = services.CityService.retrieveCities(request.data)
    return Response(data, status=status.HTTP_200_OK)


@api_view(['GET'])
def retrieveFeaturedStores(request):
    data = services.FeaturedService.retrieveFeaturedStores()
    return Response(data, status=status.HTTP_200_OK)


@api_view(['GET'])
def retrieveMusicCategories(request):
    data = services.MusicService.retrieveMusicCategories()
    return Response(data, status=status.HTTP_200_OK)
