from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from django.db import models
from django.utils import timezone
from django.utils.translation import gettext_lazy as _
from .managers import CustomUserManager
from geopy.distance import distance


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
    name = models.CharField(max_length=120, db_column="name", null=True, blank=True)
    storeType = models.IntegerField(choices=storeTypes, db_column="storeType", null=True, blank=True)
    attachment = models.OneToOneField("Image", db_column="attachment", null=True, blank=True, on_delete=models.SET_NULL, related_name="attachment")
    banner = models.OneToOneField("Image", db_column="banner", null=True, blank=True, on_delete=models.SET_NULL, related_name="banner")
    participationPoints = models.BooleanField(default=False, db_column="participationPoints")
    maxPeople = models.IntegerField(null=False, blank=False, db_column="maxPeople")
    floorPlanEnabled = models.BooleanField(default=False, db_column="floorPlanEnabled")
    peopleEnabled = models.BooleanField(default=False, db_column="peopleEnabled")
    storeOpen = models.BooleanField(default=False, db_column="storeOpen")
    online = models.BooleanField(default=False, db_column="online")
    address = models.OneToOneField("Address", on_delete=models.CASCADE, db_column="address", null=True, blank=True)
    info = models.OneToOneField("Info", on_delete=models.CASCADE, db_column="info", null=True, blank=True)
    city = models.ForeignKey("City", db_column="city", on_delete=models.SET_NULL, null=True, blank=True)
    reviewsDetail = models.OneToOneField("ReviewsAverage", on_delete=models.CASCADE, db_column="reviewsDetail", null=True, blank=True)
    createDate = models.DateTimeField(auto_now_add=True, null=True, blank=True, db_column="createDate")

    class Meta:
        db_table = "Store"

    def __str__(self):
        return f"{self.name} store ({self.storeType})"

    def calculateDistance(self, lat, long):
        self.dist = distance((lat, long), (self.address.latitude, self.address.longitude)).km


class ReviewsAverage(models.Model):
    entertainment = models.DecimalField(max_digits=2, decimal_places=1, db_column="entertainment", null=True, blank=True)
    service = models.DecimalField(max_digits=2, decimal_places=1, db_column="service", null=True, blank=True)
    place = models.DecimalField(max_digits=2, decimal_places=1, db_column="place", null=True, blank=True)
    quality = models.DecimalField(max_digits=2, decimal_places=1, db_column="quality", null=True, blank=True)
    averageStars = models.DecimalField(max_digits=2, decimal_places=1, db_column="averageStars", null=True, blank=True)
    starsCount = models.IntegerField(default=0, db_column="starsCount", null=True, blank=True)

    class Meta:
        db_table = "ReviewsAverage"

    def __str__(self):
        return "Average Reviews Statistics"


class Address(models.Model):
    address = models.CharField(max_length=128, db_column="address", null=True, blank=True)
    province = models.ForeignKey('Province', null=True, blank=True, on_delete=models.SET_NULL, db_column="province")
    postalCode = models.ForeignKey('Postcode', db_column="postalCode", null=True, blank=True, on_delete=models.SET_NULL)
    latitude = models.DecimalField(max_digits=20, decimal_places=10, db_column="latitude", null=True, blank=True)
    longitude = models.DecimalField(max_digits=20, decimal_places=20, db_column="longitude", null=True, blank=True)

    class Meta:
        db_table = "Address"

    def __str__(self):
        return self.address


class Province(models.Model):
    name = models.CharField(max_length=256, db_column="name", null=True, blank=True)

    class Meta:
        db_table = "Province"

    def __str__(self):
        return self.name


class Postcode(models.Model):
    code = models.CharField(max_length=16, db_column="code", null=True, blank=True)
    province = models.OneToOneField(Province, on_delete=models.CASCADE, db_column="province", null=True, blank=True)
    cityId = models.ForeignKey('City', db_column="cityId", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "Postcode"

    def __str__(self):
        return self.code


class City(models.Model):
    name = models.CharField(max_length=256, db_column="name", null=True, blank=True)
    countryCode = models.CharField(max_length=2, db_column="countryCode", null=True, blank=True)

    class Meta:
        db_table = "City"

    def __str__(self):
        return self.name


class Info(models.Model):
    about = models.TextField(db_column="about", null=True, blank=True)
    terms = models.TextField(db_column="terms", null=True, blank=True)
    facebook = models.TextField(db_column="facebook", null=True, blank=True)
    instagram = models.TextField(db_column="instagram", null=True, blank=True)
    phone = models.TextField(db_column="phone", null=True, blank=True)

    class Meta:
        db_table = "Info"


class Review(models.Model):
    comment = models.TextField(db_column="comment", null=True, blank=True)
    createDate = models.DateTimeField(db_column="createDate", null=True, blank=True)
    averageStars = models.DecimalField(max_digits=2, decimal_places=1, db_column="averageStars", null=True, blank=True)
    entertainment = models.DecimalField(max_digits=2, decimal_places=1, db_column="entertainment", null=True, blank=True)
    service = models.DecimalField(max_digits=2, decimal_places=1, db_column="service", null=True, blank=True)
    place = models.DecimalField(max_digits=2, decimal_places=1, db_column="place", null=True, blank=True)
    quality = models.DecimalField(max_digits=2, decimal_places=1, db_column="quality", null=True, blank=True)
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId", null=True, blank=True)
    # If a simple user deletes his account we must keep track of the review and say something like "deleted account"
    # Similar things must happen to all related fields where user participates
    simpleUserId = models.ForeignKey('SimpleUser', on_delete=models.SET_NULL, db_column="simpleUserId", null=True, blank=True)
    reservation = models.OneToOneField("Reservation", db_column="reservation", null=True, blank=True, on_delete=models.DO_NOTHING)

    class Meta:
        db_table = "Review"

    def __str__(self):
        return f"Review for {self.storeId.name} store"


class Reservation(models.Model):
    reservationNumber = models.CharField(max_length=512, unique=True, db_column="Reservations", null=True, blank=True)
    dealId = models.IntegerField(default=0, db_column="dealId", null=True, blank=True)
    dealDescription = models.TextField(db_column="dealDescription", null=True, blank=True)
    cancelled = models.BooleanField(default=False, db_column="cancelled")
    confirmed = models.BooleanField(default=False, db_column="confirmed")
    notReal = models.BooleanField(db_column="notReal", default=False)
    comment = models.TextField(db_column="comment", null=True, blank=True)
    couponCode = models.CharField(max_length=1024, db_column="couponCode", null=True, blank=True)
    discount = models.CharField(max_length=8, default="0", db_column="discount", null=True, blank=True)
    fullname = models.CharField(max_length=128, db_column="fullname", null=True, blank=True)
    people = models.IntegerField(default=0, db_column="people", null=True, blank=True)
    phone = models.CharField(max_length=64, db_column="phone", null=True, blank=True)
    pointsburned = models.IntegerField(db_column="pointsburned", null=True, blank=True)
    price = models.DecimalField(default=0, decimal_places=2, max_digits=6, null=True, blank=True)
    bottles = models.IntegerField(default=0, db_column="bottles", null=True, blank=True)
    wishDate = models.DateTimeField(db_column="wishDate", null=True, blank=True)
    pointswon = models.IntegerField(db_column="pointswon", null=True, blank=True)
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId", null=False, blank=False)
    simpleUserId = models.ForeignKey('SimpleUser', on_delete=models.SET_NULL, db_column="simpleUserId", null=True, blank=True)
    dayScheduleId = models.ForeignKey("DaySchedule", db_column="dayScheduleId", null=True, blank=True,
                                      on_delete=models.SET_NULL)
    specialDayScheduleId = models.ForeignKey("SpecialDaySchedule", db_column="specialDayScheduleId",
                                             on_delete=models.SET_NULL, null=True, blank=True)
    reservationPointsOffer = models.OneToOneField("ReservationPointsOffer", db_column="reservationPointsOffer",
                                                  null=True, blank=True, on_delete=models.SET_NULL)

    class Meta:
        db_table = "Reservation"

    def __str__(self):
        return f"{str(self.reservationNumber)} ({self.storeId.name})"


class ReservationPointsOffer(models.Model):
    text = models.CharField(max_length=256, db_column="text")
    value = models.IntegerField(db_column="value")
    storeId = models.ForeignKey(Store, db_column="storeId", null=True, blank=True, on_delete=models.CASCADE)

    class Meta:
        db_table = "ReservationPointsOffer"

    def __str__(self):
        return self.text


class ManualReservation(models.Model):
    firstname = models.CharField(max_length=256, db_column="firstname", null=True, blank=True)
    lastname = models.CharField(max_length=256, db_column="lastname", null=True, blank=True)
    wishDate = models.DateTimeField(db_column="wishDate", null=True, blank=True)
    email = models.CharField(max_length=128, db_column="email", null=True, blank=True)
    phone = models.CharField(max_length=64, db_column="phone", null=True, blank=True)
    comment = models.TextField(db_column="comment", null=True, blank=True)
    noShow = models.IntegerField(db_column="noShow", null=True, blank=True)
    cancelled = models.BooleanField(default=False, db_column="cancelled")
    people = models.IntegerField(db_column="people", null=True, blank=True)
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId", null=True, blank=True)
    specialDayScheduleId = models.ForeignKey("SpecialDaySchedule", db_column="specialDayScheduleId",
                                             on_delete=models.SET_NULL, null=True, blank=True)
    reservationPointsOffer = models.OneToOneField("ReservationPointsOffer", db_column="reservationPointsOffer",
                                                  null=True, blank=True, on_delete=models.SET_NULL)

    class Meta:
        db_table = "ManualReservation"


class MenuTourImage(models.Model):
    image = models.OneToOneField("Image", db_column="image", null=True, blank=True, on_delete=models.SET_NULL)
    store = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="store", null=True, blank=True)

    class Meta:
        db_table = "MenuTourImage"

    def __str__(self):
        return f"Tour image for {self.store.name}"


class FloorPlan(models.Model):
    plan = models.TextField(db_column="plan", null=True, blank=True)
    seatsNumber = models.IntegerField(db_column="seatsNumber", null=True, blank=True)
    maxSeats = models.IntegerField(db_column="maxSeats", null=True, blank=True)

    class Meta:
        db_table = "FloorPlan"

    def __str__(self):
        return self.plan


class Seat(models.Model):
    floorPlanId = models.ForeignKey(FloorPlan, on_delete=models.CASCADE, db_column="floorPlanId", null=True, blank=True)
    seatsInfoId = models.ForeignKey('SeatsInfo', on_delete=models.CASCADE, db_column="seatsInfoId", null=True, blank=True)

    class Meta:
        db_table = "Seat"


class SeatsInfo(models.Model):
    seatId = models.CharField(max_length=256, db_column="seatId", null=True, blank=True)

    class Meta:
        db_table = "SeatsInfo"

    def __str__(self):
        return self.seatId


class SeatsInfoDetail(models.Model):
    infoId = models.CharField(max_length=512, db_column="infoId")
    people = models.CharField(max_length=8, db_column="people")
    minPeople = models.IntegerField(db_column="minPeople")
    maxPeople = models.IntegerField(db_column="maxPeople")
    minPrice = models.DecimalField(max_digits=8, decimal_places=2, db_column="minPrice")
    seatId = models.ForeignKey(Seat, db_column="seatId", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "SeatsInfoDetail"

    def __str__(self):
        return self.infoId


class ReservationSeatsInfo(models.Model):
    seat = models.OneToOneField(Seat, on_delete=models.CASCADE, db_column="seat")
    seatInfoDetails = models.OneToOneField(SeatsInfoDetail, on_delete=models.CASCADE, db_column="seatInfoDetails", null=True, blank=True)
    reservationId = models.ForeignKey(Reservation, on_delete=models.CASCADE, db_column="reservationId", null=True, blank=True)

    class Meta:
        db_table = "ReservationSeatsInfo"

    def __str__(self):
        return f"{self.seat.seatsInfoId.seatId} - {self.seatInfoDetails.infoId} (reserved: {self.reservationId.reservationNumber})"


class TempSeatsReservation(models.Model):
    storeId = models.IntegerField(db_column="storeId")
    wishDate = models.DateTimeField(db_column="wishDate")
    seatInfoId = models.CharField(max_length=512, db_column="seatInfoId")
    seatInfoDetailsId = models.CharField(max_length=512, db_column="seatInfoDetailsId")

    class Meta:
        db_table = "TempSeatsReservation"


class BarSeatsPlan(models.Model):
    maxSeats = models.IntegerField(db_column="maxSeats")
    numberOfGroupSeats = models.IntegerField(db_column="numberOfGroupSeats")

    class Meta:
        db_table = "BarSeatsPlan"

    def __str__(self):
        return str(self.maxSeats) + " - " + str(self.numberOfGroupSeats)


class BarSeatsInfo(models.Model):
    name = models.CharField(max_length=128, db_column="name")
    numberOfVariantsSeats = models.IntegerField(db_column="numberOfVariantsSeats")
    barSeatsPlanId = models.ForeignKey(BarSeatsPlan, on_delete=models.CASCADE, db_column="barSeatsPlanId", null=True, blank=True)

    class Meta:
        db_table = "BarSeatsInfo"

    def __str__(self):
        return f"{self.name}"


class BarSeatsInfoDetail(models.Model):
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
    barSeatsInfoId = models.ForeignKey(BarSeatsInfo, on_delete=models.CASCADE, db_column="barSeatsInfoId", null=True, blank=True)

    class Meta:
        db_table = "BarSeatsInfoDetail"

    def __str__(self):
        return self.infoId


class ReservationsBarSeatsInfo(models.Model):
    reservationId = models.ForeignKey(Reservation, on_delete=models.CASCADE, db_column="reservationId", null=True, blank=True)
    barSeatsInfo = models.ForeignKey(BarSeatsInfo, db_column="barSeatsInfo", null=True, blank=True, on_delete=models.CASCADE)
    barSeatsInfoDetail = models.ManyToManyField(BarSeatsInfoDetail, db_column="barSeatsInfoDetail")

    class Meta:
        db_table = "ReservationsBarSeatsInfo"

    def __str__(self):
        return f"{self.barSeatsInfo.name} - {self.barSeatsInfoDetail.name} (reserved: {self.reservationId.reservationNumber})"


class TempBarSeatsReservation(models.Model):
    storeId = models.IntegerField(db_column="storeId")
    wishDate = models.DateTimeField(db_column="wishDate")
    barSeatInfoId = models.CharField(max_length=256, db_column="barSeatInfoId")
    barSeatInfoDetailsId = models.CharField(max_length=512, db_column="barSeatInfoDetailsId")

    class Meta:
        db_table = "TempBarSeatsReservations"


class YearlyDate(models.Model):
    date = models.DateTimeField(db_column="date")

    class Meta:
        db_table = "YearlyDate"

    def __str__(self):
        return str(self.date)


class DaySchedule(models.Model):
    yearlyDate = models.OneToOneField("YearlyDate", db_column="yearlyDate", on_delete=models.SET_NULL, null=True, blank=True)
    hasEvent = models.BooleanField(default=False, db_column="hasEvent")
    hasDeals = models.BooleanField(default=False, db_column="hasDeals")
    people = models.IntegerField(db_column="people")
    price = models.DecimalField(max_digits=8, decimal_places=2, db_column="price")
    availableNumberOfPeople = models.IntegerField(db_column="availableNumberOfPeople")
    workingHoursFrom = models.CharField(max_length=128, db_column="workingHoursFrom")
    workingHoursTo = models.CharField(max_length=128, db_column="workingHoursTo")
    event = models.ForeignKey('Event', on_delete=models.DO_NOTHING, null=True, blank=True)
    deals = models.ManyToManyField("Deal", db_column="deals", null=True, blank=True)
    storeId = models.ForeignKey(Store, db_column="storeId", on_delete=models.CASCADE, null=True, blank=True)
    isSpecial = models.BooleanField(default=False, db_column="isSpecial")
    floorPlanId = models.ForeignKey("FloorPlan", db_column="floorPlanId", on_delete=models.CASCADE, null=True, blank=True)
    barSeatsPlanId = models.ForeignKey("BarSeatsPlan", db_column="barSeatsPlanId", on_delete=models.CASCADE, null=True, blank=True)
    # specialDaySchedule = models.OneToOneField('SpecialDaySchedule', db_column='specialDaySchedule', null=True, blank=True, on_delete=models.CASCADE)

    class Meta:
        db_table = "DaySchedule"

    def __str__(self):
        return f"{str(self.yearlyDate.date)} ({self.storeId.name})"

    @property
    def availability(self):
        reservations = self.reservation_set.all()
        reservedPeople = 0
        for reservation in reservations:
            reservedPeople += reservation.people

        # manual_reservations = self
        return self.storeId.maxPeople > reservedPeople


class SpecialDaySchedule(models.Model):
    yearlyDate = models.OneToOneField("YearlyDate", db_column="yearlyDate", on_delete=models.SET_NULL, null=True, blank=True)
    hasEvent = models.BooleanField(default=False, db_column="hasEvent")
    hasDeals = models.BooleanField(default=False, db_column="hasDeals")
    people = models.IntegerField(db_column="people")
    price = models.DecimalField(max_digits=8, decimal_places=2, db_column="price")
    availableNumberOfPeople = models.IntegerField(db_column="availableNumberOfPeople")
    workingHoursFrom = models.CharField(max_length=128, db_column="workingHoursFrom", null=True, blank=True)
    workingHoursTo = models.CharField(max_length=128, db_column="workingHoursTo", null=True, blank=True)
    event = models.OneToOneField('Event', on_delete=models.DO_NOTHING, null=True, blank=True)
    deals = models.ManyToManyField("Deal", db_column="deals", null=True, blank=True)
    storeId = models.ForeignKey(Store, db_column="storeId", on_delete=models.CASCADE, null=True, blank=True)
    isSpecial = models.BooleanField(default=False, db_column="isSpecial")
    floorPlan = models.OneToOneField("FloorPlan", db_column="floorPlan", on_delete=models.CASCADE, null=True, blank=True)
    barSeatsPlan = models.OneToOneField("BarSeatsPlan", db_column="barSeatsPlan", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "SpecialDaySchedule"

    def __str__(self):
        return f"{str(self.yearlyDate.date)} ({self.storeId.name})"


class DayTime(models.Model):
    enabled = models.BooleanField(default=True, db_column="enabled")
    hours = models.CharField(max_length=16, db_column="hours")
    minutes = models.CharField(max_length=16, db_column="minutes")
    discount = models.CharField(max_length=64, db_column="discount", null=True, blank=True)
    dayScheduleId = models.ForeignKey(DaySchedule, db_column="dayScheduleId", null=True, blank=True, on_delete=models.CASCADE)
    specialDayScheduleId = models.ForeignKey(SpecialDaySchedule, db_column="specialDayScheduleId", null=True, blank=True, on_delete=models.CASCADE)

    class Meta:
        db_table = "DayTime"

    def __str__(self):
        return f"{self.hours}:{self.minutes}"


class Deal(models.Model):
    dealId = models.IntegerField(db_column="dealId", default=0)
    maxPeople = models.IntegerField(db_column="maxPeople", null=True, blank=True)
    price = models.DecimalField(max_digits=7, decimal_places=2, db_column="price")
    description = models.TextField(db_column="description")
    beverageDealsItem = models.OneToOneField("BeverageDealsItem", db_column="beverageDealsItem", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "Deal"

    def __str__(self):
        return f"Deal #{self.dealId}"


class BeverageDealsItem(models.Model):
    beverageType = models.IntegerField(db_column="beverageType", null=True, blank=True)
    beverageNumber = models.IntegerField(db_column="beverageNumber", null=True, blank=True)
    treatType = models.IntegerField(db_column="treatType", null=True, blank=True)
    treatNumber = models.IntegerField(db_column="treatNumber", null=True, blank=True)

    class Meta:
        db_table = "BeverageDealsItem"

    def __str__(self):
        return f"{self.beverageType}-{self.beverageNumber}-{self.treatType}-{self.treatNumber}"


class MenuDealsItem(models.Model):
    label = models.CharField(max_length=128, db_column="label", null=True, blank=True)
    value = models.IntegerField(db_column="value", null=True, blank=True)
    dealId = models.ForeignKey(Deal, db_column="dealId", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "MenuDealsItem"

    def __str__(self):
        return f"{self.label} - {self.value}"


class MusicType(models.Model):
    name = models.CharField(max_length=64, db_column="name")

    class Meta:
        db_table = "MusicType"

    def __str__(self):
        return self.name


class Music(models.Model):
    musicType = models.ForeignKey(MusicType, on_delete=models.CASCADE, null=True, blank=True)
    dayScheduleId = models.ForeignKey(DaySchedule, on_delete=models.CASCADE, db_column="dayScheduleId", null=True, blank=True)
    specialDayScheduleId = models.ForeignKey(SpecialDaySchedule, on_delete=models.CASCADE, db_column="specialDayScheduleId", null=True, blank=True)

    class Meta:
        db_table = "Music"

    def __str__(self):
        return f"{self.musicType.name} music"


class Event(models.Model):
    eventName = models.CharField(max_length=64, db_column="eventName")
    eventText = models.TextField(db_column="eventText")
    eventImg = models.OneToOneField("Image", db_column="eventImg", null=True, blank=True, on_delete=models.SET_NULL)

    class Meta:
        db_table = "Event"

    def __str__(self):
        return self.eventName


class Notification(models.Model):
    typeEnum = (
        ("GENERAL", "general"),
        ("STORE", "store")
    )
    title = models.CharField(max_length=512, db_column="title")
    content = models.TextField(db_column="content")
    type = models.CharField(max_length=16, choices=typeEnum, db_column="type")
    date = models.DateTimeField(db_column="date")
    createDate = models.DateTimeField(db_column="createDate")
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId", null=True, blank=True)

    class Meta:
        db_table = "Notification"

    def __str__(self):
        return self.title


class RecentSearch(models.Model):
    searchText = models.CharField(max_length=256, db_column="searchText")
    createDate = models.DateTimeField(db_column="createDate", auto_now_add=True)
    simpleUserId = models.ForeignKey('SimpleUser', on_delete=models.CASCADE, db_column="simpleUserId", null=True, blank=True)

    class Meta:
        db_table = "RecentSearch"

    def __str__(self):
        return self.searchText


class HomePageImage(models.Model):
    image = models.OneToOneField("Image", db_column="image", null=True, blank=True, on_delete=models.SET_NULL)

    class Meta:
        db_table = "HomePageImage"

    def __str__(self):
        return f"HomePageImage{self.id}"


class FeaturedStore(models.Model):
    createDate = models.DateTimeField(db_column="createDate")
    store = models.OneToOneField(Store, db_column="store", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "FeaturedStore"

    def __str__(self):
        return self.store.name


class FeaturedEvent(models.Model):
    createDate = models.DateTimeField(db_column="createDate")
    event = models. OneToOneField(Event, db_column="event", on_delete=models.CASCADE, null=True, blank=True)
    store = models.OneToOneField(Store, db_column="store", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "FeaturedEvent"

    def __str__(self):
        return self.event.eventName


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
    storeType = models.IntegerField(choices=storeTypes, db_column="storeType", default=0)

    class Meta:
        db_table = "PointsConfiguration"

    def __str__(self):
        return f"{self.text} - {self.value} ({self.storeType})"


class PointsOffer(models.Model):
    text = models.TextField(db_column="text")
    value = models.IntegerField(db_column="value")
    storeId = models.ForeignKey(Store, on_delete=models.CASCADE, db_column="storeId", null=True, blank=True)

    class Meta:
        db_table = "PointsOffer"

    def __str__(self):
        return f"{self.text} - {self.value}"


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

    def __str__(self):
        return f"{(str(self.code))} - {self.description}"


class Favourite(models.Model):
    createDate = models.DateTimeField(db_column="createDate")
    storeId = models.ForeignKey(Store, on_delete=models.DO_NOTHING, db_column="storeId", null=True, blank=True)
    simpleUserId = models.ForeignKey('SimpleUser', on_delete=models.SET_NULL, db_column="simpleUserId", null=True, blank=True)

    class Meta:
        db_table = "Favourite"

    def __str__(self):
        return self.storeId.name


class Faq(models.Model):
    question = models.TextField(db_column="question")
    answer = models.TextField(db_column="answer")

    class Meta:
        db_table = "Faq"

    def __str__(self):
        return self.question


class GeneralInformation(models.Model):
    types = (
        ("WHAT_IS", "what-is"),
        ("HOW_IT_WORKS", "how-it-works"),
        ("TERMS_OF_USE", "terms-of-use"),
        ("PRIVACY_POLICY", "privacy-policy"),
        ("EMAIL", "email"),
        ("TELEPHONE", "telephone")
    )

    type = models.CharField(max_length=16, choices=types, db_column="type")
    description = models.TextField(db_column="description")

    class Meta:
        db_table = "GeneralInformation"

    def __str__(self):
        return self.type


class User(AbstractBaseUser, PermissionsMixin):
    roles = (
        ("SIMPLE_USER", "simple-user"),
        ("STORE_USER", "store-user"),
        ("ADMIN_USER", "admin-user"),
    )

    email = models.EmailField(_('email address'), unique=True, db_column="email")
    image = models.TextField(db_column="image")
    token = models.CharField(max_length=1024, db_column="token", null=True, blank=True)
    lastLogin = models.DateTimeField(db_column="lastLogin", default=timezone.now)
    createDate = models.DateTimeField(db_column="createDate", default=timezone.now)
    password = models.CharField(max_length=1024, db_column="password", null=True, blank=True)
    role = models.CharField(choices=roles, db_column="role", max_length=32)
    uuid = models.IntegerField(db_column="uuid", null=True, blank=True)
    phone = models.OneToOneField('Phone', on_delete=models.DO_NOTHING, db_column="phone", null=True, blank=True)
    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    date_joined = models.DateTimeField(default=timezone.now)
    smsCode = models.CharField(max_length=10, db_column="smsCode", null=True, blank=True)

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
    firstName = models.CharField(max_length=128, db_column="firstname")
    lastName = models.CharField(max_length=128, db_column="lastname")
    points = models.IntegerField(db_column="points", default=0)
    isFromFacebook = models.BooleanField(default=False, db_column="isFromFacebook")
    isFromGoogle = models.BooleanField(default=False, db_column="isFromGoogle")
    newsLetters = models.BooleanField(default=False, db_column="newsLetters")
    noShow = models.IntegerField(db_column="noShow", default=0)
    notifications = models.ManyToManyField(Notification, db_column="notifications")
    serverAuthCode = models.CharField(max_length=1024, db_column="serverAuthCode", null=True, blank=True)
    accessToken = models.TextField(max_length=1024, db_column="accessToken", null=True, blank=True)
    idToken = models.TextField(db_column="idToken", null=True, blank=True)
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    expires = models.IntegerField(db_column="expires", null=True, blank=True)
    expires_in = models.IntegerField(db_column="expires_in", null=True, blank=True)

    class Meta:
        db_table = "SimpleUser"

    def __str__(self):
        return f"{self.firstName} {self.lastName}"

    @property
    def fullName(self):
        return {
            "firstName": self.firstName,
            "lastName": self.lastName
        }


class StoreUser(models.Model):
    storeName = models.CharField(max_length=128, db_column="storeName")
    rememberMe = models.BooleanField(default=False, db_column="rememberMe")
    tin = models.CharField(max_length=128, db_column="tin")
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    store = models.OneToOneField(Store, on_delete=models.SET_NULL, null=True)

    class Meta:
        db_table = "StoreUser"

    def __str__(self):
        return self.store.name


class Phone(models.Model):
    internationalNumber = models.CharField(max_length=64, db_column="internationalNumber")
    nationalNumber = models.CharField(max_length=64, db_column="nationalNumber")
    isoCode = models.CharField(max_length=64, db_column="isoCode")
    dialCode = models.CharField(max_length=64, db_column="dialCode")

    class Meta:
        db_table = "Phone"

    def __str__(self):
        return self.internationalNumber


class ErrorReport(models.Model):
    email = models.CharField(max_length=256, db_column="email")
    fullname = models.CharField(max_length=256, db_column="fullname")
    description = models.TextField(db_column="description")
    createDate = models.DateTimeField(db_column="createDate", auto_now_add=True)

    class Meta:
        db_table = "ErrorReport"

    def __str__(self):
        return self.description[:30]


class Affiliate(models.Model):
    code = models.CharField(max_length=512, db_column="code")
    email = models.CharField(max_length=256, db_column="email")
    firstname = models.CharField(max_length=128, db_column="firstname")
    lastname = models.CharField(max_length=128, db_column="lastname")
    createDate = models.DateTimeField(db_column="createDate")
    timesUsed = models.IntegerField(default=0, db_column="timesUsed")
    simpleUserId = models.ForeignKey(SimpleUser, on_delete=models.CASCADE, db_column="simpleUserId", null=True, blank=True)

    class Meta:
        db_table = "Affiliate"

    def __str__(self):
        return self.code


class PromoCode(models.Model):
    code = models.CharField(max_length=512, db_column="code")
    createDate = models.DateTimeField(db_column="createDate")
    timesCanUsed = models.IntegerField(default=0, db_column="timesCanUsed")

    class Meta:
        db_table = "PromoCode"

    def __str__(self):
        return self.code


class UserPromoCode(models.Model):
    timesUsed = models.IntegerField(default=0, db_column="timesUsed")
    createDate = models.DateTimeField(db_column="createDate")
    promoCodeId = models.ForeignKey(PromoCode, db_column="promoCodeId", on_delete=models.CASCADE, null=True, blank=True)
    simpleUserId = models.ForeignKey(SimpleUser, on_delete=models.CASCADE, db_column="simpleUserId", null=True, blank=True)

    class Meta:
        db_table = "UserPromoCode"

    def __str__(self):
        return self.promoCodeId.code


class BannedUser(models.Model):
    email = models.CharField(max_length=256, db_column="email")
    firstname = models.CharField(max_length=128, db_column="firstname")
    number = models.CharField(max_length=64, db_column="number")
    lastname = models.CharField(max_length=128, db_column="lastname")

    class Meta:
        db_table = "BannedUser"

    def __str__(self):
        return self.email


class Subscription(models.Model):
    subscriptionChoices = (
        ("BASIC", "basic"),
        ("STANDARD", "standard"),
        ("PREMIUM", "premium"),
    )
    subscriptionType = models.CharField(max_length=32, choices=subscriptionChoices, db_column="subscriptionType", default="basic")
    active = models.BooleanField(default=True, db_column="active")
    startDate = models.DateTimeField(db_column="startDate")
    endDate = models.DateTimeField(db_column="endDate")
    storeUsedId = models.ForeignKey(StoreUser, db_column="storeUserId", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "Subscription"

    def __str__(self):
        return f"{self.storeUsedId.store.name} - {self.subscriptionType}"


class Image(models.Model):
    imageUsageChoices = (
        ("PROFILE", "profile"),
        ("BANNER", "banner"),
        ("EVENT", "event"),
        ("MENU", "menu"),
        ("TOUR", "tour"),
    )
    objectUrl = models.TextField(db_column="objectUrl")
    lastModified = models.IntegerField(db_column="lastModified")
    lastModifiedDate = models.DateTimeField(db_column="lastModifiedDate")
    name = models.CharField(max_length=256)
    size = models.IntegerField(db_column="size")
    type = models.CharField(max_length=128)
    webkitRelativePath = models.TextField(db_column="webkitRelativePath")
    imageUsage = models.CharField(max_length=16, db_column="imageUsage", choices=imageUsageChoices, null=True, blank=True)

    class Meta:
        db_table = "Image"

    def __str__(self):
        return self.name


class MenuGroup(models.Model):
    label = models.CharField(max_length=128)
    value = models.CharField(max_length=256)
    storeId = models.ForeignKey(Store, db_column="storeId", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "MenuGroup"

    def __str__(self):
        return f"{self.label} - {self.value}"


class MenuGroupItem(models.Model):
    label = models.CharField(max_length=128)
    value = models.CharField(max_length=256)
    menuGroupId = models.ForeignKey(MenuGroup, db_column="menuGroupId", on_delete=models.CASCADE, null=True, blank=True)

    class Meta:
        db_table = "MenuGroupItem"

    def __str__(self):
        return f"{self.label} - {self.value}"
