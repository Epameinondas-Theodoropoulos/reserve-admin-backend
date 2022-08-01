from django.urls import path, re_path
from requests import request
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
    path("shared/featuredEvents", views.retrieveFeaturedEvents),
    path("shared/cities", views.retrieveCities),
    # pending Nodas response
    path("shared/featuredStores", views.retrieveFeaturedStores),
    path("shared/musicCategories", views.retrieveMusicCategories),
    path("user/deleteAccount", views.deleteAccount),
    path("sideMenu/privacy/saveNewsLetters", views.saveNewsLetters),
    path("sideMenu/about/whatIs", views.whatIs),
    path("sideMenu/about/howItWorks", views.howItWorks),
    path("sideMenu/about/faq", views.faq),
    path("sideMenu/about/termsOfUse", views.termsOfUse),
    path("sideMenu/about/privacyPolicy", views.privacyPolicy),
    path("sideMenu/communication", views.retrieveCommunication),
    path("sideMenu/errorReport/report", views.submitReport),
    path("listing/searchWithLetters", views.searchWithLetters),
]
