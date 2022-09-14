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
def changePhoneSendSms(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]

    try:
        data = services.ProfileService.changePhoneSendSms(token, request.data)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_401_UNAUTHORIZED)@api_view(['POST'])


@api_view(['POST'])
def confirmationUuidSms(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]

    try:
        data = services.ProfileService.confirmationUuidSms(token, request.data)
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


@api_view(['DELETE'])
def deleteNotification(request, notificationId):
    if 'Authorization' not in request.headers:
        return Response(status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        data = services.NotificationService.deleteNotification(token, notificationId)
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_422_UNPROCESSABLE_ENTITY)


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


@api_view(['POST', 'GET'])
def saveNewsLetters(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    if request.method == "POST":
        result = services.NewsLettersService.saveNewsLetters(token, request.data)
        return Response(result, status=status.HTTP_200_OK)

    return Response(services.NewsLettersService.retrieveNewLetters(token), status=status.HTTP_200_OK)


@api_view(['DELETE'])
def deleteAccount(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    return Response(services.UserService.deleteAccount(token), status=status.HTTP_200_OK)


@api_view(['GET'])
def whatIs(request):
    try:
        data = services.GeneralInformationService.whatIs()
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_422_UNPROCESSABLE_ENTITY)


@api_view(['GET'])
def howItWorks(request):
    try:
        data = services.GeneralInformationService.howItWorks()
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_422_UNPROCESSABLE_ENTITY)


@api_view(['GET'])
def faq(request):
    data = services.GeneralInformationService.faq()
    return Response(data, status=status.HTTP_200_OK)


@api_view(['GET'])
def termsOfUse(request):
    try:
        data = services.GeneralInformationService.termsOfUse()
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_422_UNPROCESSABLE_ENTITY)


@api_view(['GET'])
def privacyPolicy(request):
    try:
        data = services.GeneralInformationService.privacyPolicy()
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_422_UNPROCESSABLE_ENTITY)


@api_view(['GET'])
def retrieveCommunication(request):
    try:
        data = services.GeneralInformationService.retrieveCommunication()
        return Response(data, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_422_UNPROCESSABLE_ENTITY)


@api_view(['POST'])
def submitReport(request):
    try:
        result = services.GeneralInformationService.submitReport(request.data)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def searchWithLetters(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.SearchService.searchWithLetters(request.data, token)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def searchAllStores(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    pageSize = int(request.GET['pageSize']) if 'pageSize' in request.GET else None
    pageNumber = int(request.GET['pageNumber']) if 'pageNumber' in request.GET else 1
    try:
        result = services.SearchService.searchWithLetters(request.data, token, pageNumber, pageSize)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveRecentSearch(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.SearchService.retrieveRecentSearch(token)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveFavouritesStores(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    pageSize = int(request.GET['pageSize']) if 'pageSize' in request.GET else None
    pageNumber = int(request.GET['pageNumber']) if 'pageNumber' in request.GET else 1
    try:
        result = services.ProfileService.retrieveFavouritesStores(token, pageNumber, pageSize)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveUserReviewsReservations(request, reservationId=None):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    pageSize = int(request.GET['pageSize']) if 'pageSize' in request.GET else None
    pageNumber = int(request.GET['pageNumber']) if 'pageNumber' in request.GET else 1
    try:
        result = services.ProfileService.retrieveUserReviewsReservations(token, reservationId, pageNumber, pageSize)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveStoreReviews(request):
    pageSize = int(request.GET['pageSize']) if 'pageSize' in request.GET else None
    pageNumber = int(request.GET['pageNumber']) if 'pageNumber' in request.GET else 1
    try:
        result = services.StoreProfileService.retrieveStoreReviews(request.data, pageNumber, pageSize)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['POST'])
def retrieveStoreDealsSchedule(request):
    try:
        result = services.StoreStepDealsService.retrieveStoreDealsSchedule(request.data)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveAllValidReservations(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    pageSize = int(request.GET['pageSize']) if 'pageSize' in request.GET else None
    pageNumber = int(request.GET['pageNumber']) if 'pageNumber' in request.GET else 1
    try:
        result = services.ReservationService.retrieveReservations(token, pageNumber, pageSize)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveAllCanceledReservations(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    pageSize = int(request.GET['pageSize']) if 'pageSize' in request.GET else None
    pageNumber = int(request.GET['pageNumber']) if 'pageNumber' in request.GET else 1
    try:
        result = services.ReservationService.retrieveReservations(token, pageNumber, pageSize, cancelled=True)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveReservation(request, reservationId):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.ReservationService.retrieveReservations(token, reservationId=reservationId)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['POST'])
def cancelReservation(request, reservationId):
    try:
        services.ReservationService.cancelReservation(reservationId)
        return Response(status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveExistingReview(request, reservationId):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.ReservationService.retrieveExistingReview(token, reservationId)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['POST'])
def storeUserReview(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.ReservationService.storeUserReview(token, request.data)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveReviewDetailTypes(request):
    try:
        result = services.ReservationService.retrieveReviewDetailTypes()
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['POST', 'DELETE'])
def setFavourite(request, storeId=None):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        if request.method == 'POST':
            services.StoreProfileService.setFavourite(token, request.data)
        elif request.method == 'DELETE':
            services.StoreProfileService.deleteFavourite(token, storeId)
        return Response(status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def getFavourite(request, storeId):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.StoreProfileService.getFavourite(token, storeId)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def alreadyReservation(request, storeId):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.StoreProfileService.alreadyReservation(token, storeId)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def menuTourImages(request, storeId):
    show = request.GET['show'] if 'show' in request.GET else "menu"
    try:
        result = services.StoreProfileService.menuTourImages(storeId, show)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveRecentReservations(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.ListingService.retrieveRecentReservations(token)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveStore(request, storeId):
    dateFrom = str(request.GET['dateFrom']) if 'dateFrom' in request.GET else None
    dateTo = str(request.GET['dateTo']) if 'dateTo' in request.GET else None
    try:
        result = services.StoreProfileService.retrieveStore(storeId, dateFrom, dateTo)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveStorePlanInfo(request):
    try:
        result = services.StoreProfileService.retrieveStorePlanInfo(request.data)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrieveBarSeatsInfo(request):
    try:
        result = services.StoreProfileService.retrieveBarSeatsInfo(request.data)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['GET'])
def retrievePointsOffers(request, storeId):
    try:
        result = services.StoreProfileService.retrievePointsOffers(storeId)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['POST'])
def retrievePeopleAvailability(request):
    try:
        result = services.StoreProfileService.retrievePeopleAvailability(request.data)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['POST'])
def reserveTempSeats(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        services.ReservationService.reserveTempSeats(request.data, token)
        return Response(status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)


@api_view(['POST'])
def submitReservation(request):
    if 'Authorization' not in request.headers:
        return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
    token = request.headers['Authorization'].split(' ')[1]
    try:
        result = services.ReservationService.submitReservation(request.data, token)
        return Response(result, status=status.HTTP_200_OK)
    except faults.ServiceFault as serviceFault:
        if serviceFault.error_code is None:
            return Response(status.HTTP_500_INTERNAL_SERVER_ERROR)
        return Response({"errorCode": serviceFault.error_code}, status=status.HTTP_406_NOT_ACCEPTABLE)
