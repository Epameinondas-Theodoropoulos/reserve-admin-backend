from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from django.db import models
from django.utils import timezone
from django.utils.translation import gettext_lazy as _
from .managers import CustomUserManager


class Info(models.Model):
    about = models.TextField(db_column="about")
    terms = models.TextField(db_column="terms")

    class Meta:
        db_table = "Info"


class Address(models.Model):
    address = models.CharField(max_length=128, db_column="address")
    province = models.ForeignKey('Province', null=True, on_delete=models.SET_NULL, db_column="province")
    postalCode = models.ForeignKey('Postcode', db_column="postalCode", null=True, on_delete=models.SET_NULL)
    latitude = models.DecimalField(max_digits=128, decimal_places=64, db_column="latitude")
    longitude = models.DecimalField(max_digits=128, decimal_places=64, db_column="longitude")

    class Meta:
        db_table = "Address"


class Province(models.Model):
    name = models.CharField(max_length=256, db_column="name")

    class Meta:
        db_table = "Province"


class Postcode(models.Model):
    code = models.CharField(max_length=16, db_column="code")
    province = models.OneToOneField(Province, on_delete=models.CASCADE, db_column="province")
    cityId = models.ForeignKey('City', db_column="cityId", on_delete=models.CASCADE)

    class Meta:
        db_table = "Postcode"


class City(models.Model):
    name = models.CharField(max_length=256, db_column="name")
    countryCode = models.CharField(max_length=2, db_column="countryCode", null=True)

    class Meta:
        db_table = "City"


class Store(models.Model):
    storeTypes = (
        (1, 'clubs'),
        (2, 'rakadika'),
        (3, 'liveStages'),
        (4, 'bars'),
        (5, 'barClubs'),
        (6, 'clubBars'),
        (7, 'liveStagesBars'),
    )
    name = models.CharField(max_length=120, db_column="name", null=True)
    storeType = models.IntegerField(choices=storeTypes, db_column="storeType")
    attachment = models.TextField(db_column="attachment", null=True, blank=True)
    banner = models.TextField(db_column="banner", null=True, blank=True)
    participationPoints = models.BooleanField(default=False, db_column="participationPoints")
    maxPeople = models.IntegerField(null=False, blank=False, db_column="maxPeople")
    floorPlanEnabled = models.BooleanField(default=False, db_column="floorPlanEnabled")
    peopleEnabled = models.BooleanField(default=False, db_column="peopleEnabled")
    storeOpen = models.BooleanField(default=False, db_column="storeOpen")
    online = models.BooleanField(default=False, db_column="online")
    address = models.OneToOneField(Address, on_delete=models.CASCADE, db_column="address")
    info = models.OneToOneField(Info, on_delete=models.CASCADE, db_column="info")
    city = models.ForeignKey(City, db_column="city", on_delete=models.SET_NULL, null=True, blank=True)

    class Meta:
        db_table = "Store"


class DaySchedule(models.Model):
    yearlyDate = models.ManyToManyField("YearlyDate", db_column="yearlyDate")
    hasEvent = models.BooleanField(default=False, db_column="hasEvent")
    hasDeals = models.BooleanField(default=False, db_column="hasDeals")
    people = models.IntegerField(db_column="people")
    price = models.DecimalField(max_digits=8, decimal_places=2, db_column="price")
    availableNumberOfPeople = models.IntegerField(db_column="availableNumberOfPeople")
    workingHoursFrom = models.CharField(max_length=128, db_column="workingHoursFrom")
    workingHoursTo = models.CharField(max_length=128, db_column="workingHoursTo")
    event = models.OneToOneField('Event', on_delete=models.DO_NOTHING, null=True, blank=True)
    dayTimes = models.ManyToManyField("DayTime", db_column="dayTimes")
    storeId = models.ForeignKey(Store, db_column="storeId", on_delete=models.CASCADE)
    isSpecial = models.BooleanField(default=False, db_column="isSpecial")
    floorPlanId = models.ForeignKey("FloorPlan", db_column="floorPlanId", on_delete=models.CASCADE)
    barSeatsPlanId = models.ForeignKey("BarSeatsPlan", db_column="barSeatsPlanId", on_delete=models.CASCADE)

    class Meta:
        db_table = "DaySchedule"


class SpecialDaySchedule(models.Model):
    yearlyDate = models.ManyToManyField("YearlyDate", db_column="yearlyDate")
    hasEvent = models.BooleanField(default=False, db_column="hasEvent")
    hasDeals = models.BooleanField(default=False, db_column="hasDeals")
    people = models.IntegerField(db_column="people")
    price = models.DecimalField(max_digits=8, decimal_places=2, db_column="price")
    availableNumberOfPeople = models.IntegerField(db_column="availableNumberOfPeople")
    workingHours = models.CharField(max_length=128, db_column="workingHours")
    event = models.OneToOneField('Event', on_delete=models.DO_NOTHING, null=True, blank=True)
    dayTimes = models.ManyToManyField("DayTime", db_column="dayTimes")
    storeId = models.ForeignKey(Store, db_column="storeId", on_delete=models.CASCADE)
    isSpecial = models.BooleanField(default=False, db_column="isSpecial")
    floorPlan = models.OneToOneField("FloorPlan", db_column="floorPlan", on_delete=models.CASCADE)
    barSeatsPlan = models.OneToOneField("BarSeatsPlan", db_column="barSeatsPlan", on_delete=models.CASCADE)

    class Meta:
        db_table = "SpecialDaySchedule"


class MenuTourImage(models.Model):
    image = models.CharField(max_length=1024, db_column="image")
    store = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="store")

    class Meta:
        db_table = "MenuTourImage"


class ReviewsAverage(models.Model):
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId")
    entertainment = models.DecimalField(max_digits=3, decimal_places=2, db_column="entertainment")
    service = models.DecimalField(max_digits=3, decimal_places=2, db_column="service")
    place = models.DecimalField(max_digits=3, decimal_places=2, db_column="place")
    quality = models.DecimalField(max_digits=3, decimal_places=2, db_column="quality")
    averageStars = models.DecimalField(max_digits=3, decimal_places=2, db_column="averageStars")
    starsCount = models.IntegerField(default=0, db_column="starsCount")

    class Meta:
        db_table = "ReviewsAverage"


class Reviews(models.Model):
    comment = models.TextField(db_column="comment")
    createDate = models.DateField(db_column="createDate")
    averageStars = models.DecimalField(max_digits=3, decimal_places=2, db_column="averageStars")
    entertainment = models.DecimalField(max_digits=3, decimal_places=2, db_column="entertainment")
    service = models.DecimalField(max_digits=3, decimal_places=2, db_column="service")
    place = models.DecimalField(max_digits=3, decimal_places=2, db_column="place")
    quality = models.DecimalField(max_digits=3, decimal_places=2, db_column="quality")
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId")
    # If a simple user deletes his account we must keep track of the review and say something like "deleted account"
    # Similar things must happen to all related fields where user participates
    simpleUserId = models.ForeignKey('SimpleUser', on_delete=models.SET_NULL, db_column="simpleUserId", null=True)

    class Meta:
        db_table = "Reviews"


class Reservation(models.Model):
    reservationNumber = models.IntegerField(unique=True, db_column="Reservations")
    dealId = models.IntegerField(default=0, db_column="dealId")
    dealDescription = models.TextField(db_column="dealDescription")
    cancelled = models.BooleanField(default=False, db_column="cancelled")
    confirmed = models.BooleanField(default=False, db_column="confirmed")
    notReal = models.BooleanField(db_column="notReal", default=False)
    comment = models.TextField(db_column="comment", null=True, blank=True)
    couponCode = models.CharField(max_length=1024, db_column="couponCode")
    discount = models.CharField(max_length=8, default="0", db_column="discount")
    fullname = models.CharField(max_length=128, db_column="fullname")
    people = models.IntegerField(default=0, db_column="people")
    phone = models.CharField(max_length=64, db_column="phone")
    pointsburned = models.IntegerField(db_column="pointsburned")
    price = models.DecimalField(default=0, decimal_places=2, max_digits=6)
    bottles = models.IntegerField(default=0, db_column="bottles")
    wishDate = models.DateField(db_column="wishDate")
    pointswon = models.IntegerField(db_column="pointswon")
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId", null=False, blank=False)
    simpleUserId = models.OneToOneField('SimpleUser', on_delete=models.SET_NULL, db_column="simpleUserId", null=True)
    dayScheduleId = models.ForeignKey(DaySchedule, db_column="dayScheduleId", null=True, blank=True,
                                      on_delete=models.CASCADE)
    specialDayScheduleId = models.ForeignKey(SpecialDaySchedule, db_column="specialDayScheduleId",
                                             on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "Reservation"


class ManualReservation(models.Model):
    firstname = models.CharField(max_length=256, db_column="firstname")
    lastname = models.CharField(max_length=256, db_column="lastname")
    wishDate = models.DateField(db_column="wishDate")
    email = models.CharField(max_length=128, db_column="email")
    phone = models.CharField(max_length=64, db_column="phone")
    comment = models.TextField(db_column="comment")
    noShow = models.IntegerField(db_column="noShow")
    cancelled = models.BooleanField(default=False, db_column="cancelled")
    people = models.IntegerField(db_column="people")
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId")

    class Meta:
        db_table = "ManualReservation"


class FloorPlan(models.Model):
    plan = models.TextField(db_column="plan")
    seatsNumber = models.IntegerField(db_column="seatsNumber")
    maxSeats = models.IntegerField(db_column="maxSeats")

    class Meta:
        db_table = "FloorPlan"


class Seat(models.Model):
    floorPlanId = models.ForeignKey(FloorPlan, on_delete=models.CASCADE, db_column="floorPlanId")
    seatsInfoId = models.ForeignKey('SeatsInfo', on_delete=models.CASCADE, db_column="seatsInfoId")

    class Meta:
        db_table = "Seat"


class SeatsInfo(models.Model):
    seatId = models.CharField(max_length=256, db_column="seatId", null=True, blank=True)

    class Meta:
        db_table = "SeatsInfo"


class SeatsInfoDetails(models.Model):
    infoId = models.CharField(max_length=512, db_column="infoId")
    people = models.CharField(max_length=8, db_column="people")
    minPeople = models.IntegerField(db_column="minPeople")
    maxPeople = models.IntegerField(db_column="maxPeople")
    minPrice = models.DecimalField(max_digits=8, decimal_places=2, db_column="minPrice")
    seatId = models.ForeignKey(Seat, db_column="seatId", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "SeatsInfoDetails"


class ReservationSeatsInfo(models.Model):
    seat = models.OneToOneField(Seat, on_delete=models.CASCADE, db_column="seat")
    seatInfoDetailsId = models.OneToOneField(SeatsInfoDetails, on_delete=models.CASCADE, db_column="seatInfoDetailsId")
    reservationId = models.ForeignKey(Reservation, on_delete=models.CASCADE, db_column="reservationId")

    class Meta:
        db_table = "ReservationSeatsInfo"


class TempSeatsReservation(models.Model):
    storeId = models.IntegerField(db_column="storeId")
    wishDate = models.DateField(db_column="wishDate")
    seatInfoId = models.CharField(max_length=512, db_column="seatInfoId")
    seatInfoDetailsId = models.CharField(max_length=512, db_column="seatInfoDetailsId")

    class Meta:
        db_table = "TempSeatsReservation"


class BarSeatsPlan(models.Model):
    maxSeats = models.IntegerField(db_column="maxSeats")
    numberOfGroupSeats = models.IntegerField(db_column="numberOfGroupSeats")

    class Meta:
        db_table = "BarSeatsPlan"


class BarSeatsInfo(models.Model):
    name = models.CharField(max_length=128, db_column="name")
    numberOfVariantsSeats = models.IntegerField(db_column="numberOfVariantsSeats")
    barSeatsPlanId = models.ForeignKey(BarSeatsPlan, on_delete=models.CASCADE, db_column="barSeatsPlanId")

    class Meta:
        db_table = "BarSeatsInfo"


class BarSeatsInfoDetails(models.Model):
    seatNameChoices = (
        ("STAND", "Στάντ"),
        ("SOFA", "Καναπές"),
        ("TABLE", "Τραπέζι"),
        ("BARSEAT", "Πάσο Bar"),
        ("ROUNDTABLE", "Στρογγυλό Τραπέζι"),
        ("SUNBEDS", "Ξαπλώστρες"),
        ("POUF", "Πουφ"),
        ("BED", "Κρεβάτι"),
    )

    infoId = models.CharField(max_length=256, db_column="infoId")
    people = models.CharField(max_length=8, db_column="people")
    minPeople = models.IntegerField(db_column="minPeople")
    maxPeople = models.IntegerField(db_column="maxPeople")
    minPrice = models.DecimalField(max_digits=8, decimal_places=2, db_column="minPrice")
    seatName = models.CharField(max_length=64, choices=seatNameChoices, db_column="seatName")
    availableNumber = models.IntegerField(db_column="availableNumber")
    isAvailable = models.BooleanField(default=False, db_column="isAvailable")
    barSeatsInfoId = models.ForeignKey(BarSeatsInfo, on_delete=models.CASCADE, db_column="barSeatsInfoId")

    class Meta:
        db_table = "BarSeatsInfoDetails"


class ReservationsBarSeatsInfo(models.Model):
    reservationId = models.ForeignKey(Reservation, on_delete=models.CASCADE, db_column="reservationId")
    barSeatsInfo = models.ManyToManyField(BarSeatsInfo, db_column="barSeatsInfo")
    barSeatsInfoDetails = models.ManyToManyField(BarSeatsInfoDetails, db_column="barSeatsInfoDetails")

    class Meta:
        db_table = "ReservationsBarSeatsInfo"


class TempBarSeatsReservation(models.Model):
    storeId = models.IntegerField(db_column="storeId")
    wishDate = models.DateField(db_column="wishDate")
    barSeatInfoId = models.CharField(max_length=256, db_column="barSeatInfoId")
    barSeatInfoDetailsId = models.CharField(max_length=512, db_column="barSeatInfoDetailsId")

    class Meta:
        db_table = "TempBarSeatsReservations"


class YearlyDate(models.Model):
    date = models.DateField(db_column="date")

    class Meta:
        db_table = "YearlyDate"


class DayTime(models.Model):
    hours = models.CharField(max_length=16, db_column="hours")
    minutes = models.CharField(max_length=16, db_column="minutes")

    class Meta:
        db_table = "DayTime"


class Deal(models.Model):
    maxPeople = models.IntegerField(db_column="maxPeople")
    price = models.DecimalField(max_digits=7, decimal_places=2, db_column="price")
    description = models.TextField(db_column="description")
    quantity = models.IntegerField(db_column="quantity")
    dayScheduleId = models.ForeignKey(DaySchedule, on_delete=models.CASCADE, db_column="dayScheduleId", null=True,
                                      blank=True)
    specialDayScheduleId = models.ForeignKey(SpecialDaySchedule, on_delete=models.CASCADE,
                                             db_column="specialDayScheduleId", null=True, blank=True)
    simpleUserId = models.ForeignKey('SimpleUser', on_delete=models.CASCADE, db_column="simpleUserId", null=True)

    class Meta:
        db_table = "Deal"


class MusicType(models.Model):
    name = models.CharField(max_length=64, db_column="name")

    class Meta:
        db_table = "MusicType"


class Music(models.Model):
    musicType = models.ForeignKey(MusicType, on_delete=models.CASCADE)

    # weeklyScheduleId = models.ForeignKey(WeeklySchedule, on_delete=models.CASCADE, db_column="weeklyScheduleId")

    class Meta:
        db_table = "Music"


class Event(models.Model):
    eventName = models.CharField(max_length=64, db_column="eventName")
    eventText = models.TextField(db_column="eventText")
    eventImg = models.TextField(db_column="eventImg")

    class Meta:
        db_table = "Event"


class Notification(models.Model):
    typeEnum = (
        ("GENERAL", "general"),
        ("STORE", "store")
    )
    title = models.CharField(max_length=512, db_column="title")
    content = models.TextField(db_column="content")
    type = models.CharField(max_length=16, choices=typeEnum, db_column="type")
    date = models.DateField(db_column="date")
    createDate = models.DateField(db_column="createDate")
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId", null=True, blank=True)

    class Meta:
        db_table = "Notification"


class RecentSearch(models.Model):
    searchText = models.CharField(max_length=256, db_column="searchText")
    createDate = models.DateField(db_column="createDate")
    simpleUserId = models.ForeignKey('SimpleUser', on_delete=models.CASCADE, db_column="simpleUserId")

    class Meta:
        db_table = "RecentSearch"


class HomePageImage(models.Model):
    image = models.TextField(db_column="image")

    class Meta:
        db_table = "HomePageImages"


class FeaturedEvent(models.Model):
    createDate = models.DateField(db_column="createDate")

    class Meta:
        db_table = "FeaturedEvent"


class FeaturedStore(models.Model):
    createDate = models.DateField(db_column="createDate")
    storeId = models.OneToOneField(Store, db_column="storeId", on_delete=models.CASCADE)

    class Meta:
        db_table = "FeaturedStore"


class PointsConfiguration(models.Model):
    storeTypes = (
        (0, "general"),
        (1, 'clubs'),
        (2, 'rakadika'),
        (3, 'liveStages'),
        (4, 'bars'),
        (5, 'barClubs'),
        (6, 'clubBars'),
        (7, 'liveStagesBars'),
    )

    text = models.TextField(db_column="text")
    value = models.IntegerField(db_column="value")
    storeId = models.IntegerField(choices=storeTypes, db_column="storeId", default=0)

    class Meta:
        db_table = "PointsConfiguration"


class PointsOffer(models.Model):
    text = models.TextField(db_column="text")
    value = models.IntegerField(db_column="value")
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId")

    class Meta:
        db_table = "PointsOffer"


class Favourite(models.Model):
    createDate = models.DateField(db_column="createDate")
    storeId = models.ForeignKey(Store, on_delete=models.DO_NOTHING, db_column="storeId")
    simpleUserId = models.ForeignKey('SimpleUser', on_delete=models.SET_NULL, db_column="simpleUserId", null=True)

    class Meta:
        db_table = "Favourite"


class ReviewDetailsType(models.Model):
    codeTypes = (
        (1, "entertainment"),
        (2, "service"),
        (3, "place"),
        (4, "quality"),
    )

    code = models.IntegerField(choices=codeTypes, db_column="code")
    description = models.TextField(db_column="description")
    name = models.CharField(max_length=128, db_column="name")

    class Meta:
        db_table = "ReviewDetailsType"


class Faq(models.Model):
    question = models.TextField(db_column="question")
    answer = models.TextField(db_column="answer")

    class Meta:
        db_table = "Faq"


class GeneralInformation(models.Model):
    types = (
        ("WHAT_IS", "what-is"),
        ("HOW_IT_WORKS", "how-it-works"),
        ("TERMS_OF_USE", "terms-of-use"),
        ("PRIVACY_POLICY", "privacy-policy"),
    )

    type = models.CharField(max_length=16, choices=types, db_column="type")
    description = models.TextField(db_column="description")

    class Meta:
        db_table = "GeneralInformation"


class User(AbstractBaseUser, PermissionsMixin):
    roles = (
        ("SIMPLE_USER", "simple-user"),
        ("STORE_USER", "store-user"),
        ("ADMIN_USER", "admin-user"),
    )

    email = models.EmailField(_('email address'), unique=True, db_column="email")
    image = models.TextField(db_column="image")
    token = models.CharField(max_length=1024, db_column="token", null=True, blank=True)
    lastLogin = models.DateField(db_column="lastLogin", default=timezone.now)
    createDate = models.DateField(db_column="createDate", default=timezone.now)
    password = models.CharField(max_length=1024, db_column="password", null=True, blank=True)
    role = models.CharField(choices=roles, db_column="role", max_length=32)
    uuid = models.IntegerField(db_column="uuid", null=True, blank=True)
    phone = models.OneToOneField('Phone', on_delete=models.DO_NOTHING, db_column="phone", null=True, blank=True)
    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    date_joined = models.DateTimeField(default=timezone.now)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = []

    objects = CustomUserManager()

    class Meta:
        db_table = "User"

    @property
    def is_anonymous(self):
        """
        Always return False. This is a way of comparing User objects to
        anonymous users.
        """
        return False

    @property
    def is_authenticated(self):
        """
        Always return False. This is a way of comparing User objects to
        anonymous users.
        """
        return True

    def __str__(self):
        return self.email


class SimpleUser(models.Model):
    firstname = models.CharField(max_length=128, db_column="firstname")
    lastname = models.CharField(max_length=128, db_column="lastname")
    points = models.IntegerField(db_column="points", default=0)
    isFromSocial = models.BooleanField(default=False, db_column="isFromSocial")
    newsLetters = models.BooleanField(default=False, db_column="newsLetters")
    noShow = models.IntegerField(db_column="noShow", default=0)
    notifications = models.ManyToManyField(Notification, db_column="notifications")
    serverAuthCode = models.CharField(max_length=1024, db_column="serverAuthCode", null=True, blank=True)
    accessToken = models.CharField(max_length=1024, db_column="accessToken", null=True, blank=True)
    idToken = models.CharField(max_length=1024, db_column="idToken", null=True, blank=True)
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    class Meta:
        db_table = "SimpleUser"


class StoreUser(models.Model):
    storeName = models.CharField(max_length=128, db_column="storeName")
    rememberMe = models.BooleanField(default=False, db_column="rememberMe")
    tin = models.CharField(max_length=128, db_column="tin")
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    store = models.OneToOneField(Store, on_delete=models.SET_NULL, null=True)

    class Meta:
        db_table = "StoreUser"


class Phone(models.Model):
    internationalNumber = models.CharField(max_length=64, db_column="internationalNumber")
    nationalNumber = models.CharField(max_length=64, db_column="nationalNumber")
    isoCode = models.CharField(max_length=64, db_column="isoCode")
    dialCode = models.CharField(max_length=64, db_column="dialCode")

    class Meta:
        db_table = "Phone"


class ErrorReport(models.Model):
    email = models.CharField(max_length=256, db_column="email")
    fullname = models.CharField(max_length=256, db_column="fullname")
    description = models.TextField(db_column="description")
    createDate = models.DateField(db_column="createDate")

    class Meta:
        db_table = "ErrorReport"


class Affiliate(models.Model):
    code = models.CharField(max_length=512, db_column="code")
    email = models.CharField(max_length=256, db_column="email")
    firstname = models.CharField(max_length=128, db_column="firstname")
    lastname = models.CharField(max_length=128, db_column="lastname")
    createDate = models.DateField(db_column="createDate")
    timesUsed = models.IntegerField(default=0, db_column="timesUsed")
    simpleUserId = models.ForeignKey(SimpleUser, on_delete=models.CASCADE, db_column="simpleUserId")

    class Meta:
        db_table = "Affiliate"


class PromoCode(models.Model):
    code = models.CharField(max_length=512, db_column="code")
    createDate = models.DateField(db_column="createDate")
    timesCanUsed = models.IntegerField(default=0, db_column="timesCanUsed")

    class Meta:
        db_table = "PromoCode"


class UserPromoCode(models.Model):
    timesUsed = models.IntegerField(default=0, db_column="timesUsed")
    createDate = models.DateField(db_column="createDate")
    simpleUserId = models.ForeignKey(SimpleUser, on_delete=models.CASCADE, db_column="simpleUserId")

    class Meta:
        db_table = "UserPromoCode"


class BannedUser(models.Model):
    email = models.CharField(max_length=256, db_column="email")
    firstname = models.CharField(max_length=128, db_column="firstname")
    number = models.CharField(max_length=64, db_column="number")
    lastname = models.CharField(max_length=128, db_column="lastname")

    class Meta:
        db_table = "BannedUser"


class Subscriptions(models.Model):
    basic = models.BooleanField(default=True, db_column="basic")
    standard = models.BooleanField(default=True, db_column="standard")
    premium = models.BooleanField(default=True, db_column="premium")

    class Meta:
        db_table = "Subscriptions"


class Image(models.Model):
    objectUrl = models.TextField(db_column="objectUrl")
    lastModified = models.IntegerField(db_column="lastModified")
    lastModifiedDate = models.DateField(db_column="lastModifiedDate")
    name = models.CharField(max_length=256)
    size = models.IntegerField(db_column="size")
    type = models.CharField(max_length=128)
    webkitRelativePath = models.TextField(db_column="webkitRelativePath")

    class Meta:
        db_table = "Image"


class MenuGroup(models.Model):
    label = models.CharField(max_length=128)
    value = models.CharField(max_length=256)

    class Meta:
        db_table = "MenuGroup"


class MenuGroupItem(models.Model):
    label = models.CharField(max_length=128)
    value = models.CharField(max_length=256)
    menuGroupId = models.ForeignKey(MenuGroup, db_column="menuGroupId", on_delete=models.CASCADE)

    class Meta:
        db_table = "MenuGroupItem"
