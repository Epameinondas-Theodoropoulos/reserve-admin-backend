from django.urls import path, re_path
from . import views


urlpatterns = [
    re_path(r'^Listing/storeListing/$', views.storeListing),
    path("auth/register", views.register),
    path("auth/facebookRegister", views.facebookRegister),
    path("auth/googleRegister", views.facebookRegister),
    path("auth/login", views.login),
    path("auth/autoLogin", views.autoLogin),
    path("auth/sendUuidToEmail", views.sendUuidToEmail),
    path("auth/sendUuidFromEmail", views.sendUuidFromEmail),
    path("auth/confirmPassword", views.confirmPassword),
    path("profile/changePassword", views.changePassword),
    path("profile/submitProfile", views.submitProfile),
    path("profile/pointsEarned", views.retrievePointsEarned),
    # re_path("^profile/favouritesStores/$"),
    path('shared/notifications', views.retrieveNotifications),
    re_path(r'^shared/notifications/$', views.deleteNotification),
]
