from typing import Union

import random
import datetime

from MobileApp import models


def createStore(pos: int, storeType=1, online=True, maxPeople=100, storeOpen=True, lat=2312412, long=124124, cc="CC",
                floorPlanEnabled=True, peopleEnabled=False, postcode=12345):
    pos = str(pos)
    city = models.City.objects.create(name="city".join(pos), countryCode=cc)
    province = models.Province.objects.create(name="province".join(pos))
    postcode = models.Postcode.objects.create(code=postcode, province=province, cityId=city)
    address = models.Address.objects.create(address="address".join(pos), latitude=lat, longitude=long,
                                            postcode=postcode, province=province)
    return models.Store.objects.create(name="Store".join(pos), storeType=storeType, attachment="attachment".join(pos),
                                       banner="banner".join(pos), participationPoints=True, maxPeople=maxPeople,
                                       floorPlanEnabled=floorPlanEnabled, peopleEnabled=peopleEnabled,
                                       storeOpen=storeOpen,
                                       online=online, address=address)


def createPointsOffers(store: models.Store):
    points_offer_number = random.randint(1, 5)

    for j in range(points_offer_number):
        store.pointsoffer_set.create(text="text".join(str(j)), value=random.randint(100, 1000))


def createMenuTourImages(store: models.Store):
    images_number = random.randint(1, 5)
    i = store.name[-1]

    for j in range(images_number):
        models.MenuTourImage.objects.create(image="image".join(str(j)), store=store)
    info = models.Info.objects.create(about="about".join(i), terms="terms".join(i))
    store.info = info


def createReviewsAverage(store: models.Store):
    starsCount = random.randint(10, 300)
    evaluation = []

    for j in range(4):
        shift = random.randint(1, starsCount)
        evaluation.append(starsCount / shift)

    models.ReviewsAverage.objects.create(store=store, entertainment=evaluation[0],
                                         service=evaluation[1], place=evaluation[2], quality=evaluation[3],
                                         averageStars=sum(evaluation) / 4,
                                         starsCount=starsCount)


def createSeats(floorPlan: models.FloorPlan):
    maxSeats = floorPlan.maxSeats
    for j in range(1, maxSeats + 1):
        seatInfo = models.SeatsInfo.objects.create(seatId="seat".join(str(j)))
        seat = models.Seat.objects.create(floorPlanId=floorPlan, seatsInfoId=seatInfo)
        for k in range(1, 4):
            maxPeople = random.randint(3, 10)
            minPeople = random.randint(0, maxPeople)
            minPrice = random.randint(100, 5000) / 100
            models.SeatsInfoDetail.objects.create(infoId="info".join(str(k)),
                                                  people="people".join(str(k)),
                                                  minPeople=minPeople, maxPeople=maxPeople,
                                                  minPrice=minPrice, seatId=seat)


def createFloorPlan(index: int, schedule: Union[models.DaySchedule, models.SpecialDaySchedule]):
    maxSeats = random.randint(10, 100)
    seatsNumber = random.randint(0, maxSeats)
    schedule.floorPlan = models.FloorPlan.objects.create(
        plan="plan".join(str(index)), seatsNumber=seatsNumber, maxSeats=maxSeats
    )
    schedule.save()
    createSeats(floorPlan=schedule.floorPlan)


def createSchedule(store: models.Store):
    i = store.name[-1]
    rand_working_days = random.randint(3, 8)

    days_week = [j for j in range(7)]

    working_days_week = []

    for j in range(rand_working_days):
        selected_day = random.choice(days_week)
        days_week.remove(selected_day)
        working_days_week.append(selected_day)

    working_days_week.sort()
    date = datetime.date.today()
    date_stop = datetime.date(date.year + 1, date.month, date.day)

    working_hours_list = ['8:00 - 15:00', '9:00 - 20:00', '15:00 - 0:30', '0:00 - 3:30', '0:00 - 5:00']

    delta = datetime.timedelta(days=1)
    while date <= date_stop:
        day_week = date.weekday()
        if day_week in working_days_week:
            is_special = not bool(random.randrange(0, 10))
            yearlyDate = models.YearlyDate.objects.create(date=date)
            hasEvent = bool(random.randint(0, 1))
            hasDeals = bool(random.randint(0, 1))
            people = random.randint(10, maxPeople)
            price = random.randint(10, 200) + random.randint(0, 100) / 100
            availableNumberOfPeople = people
            working_hours = random.choice(working_hours_list)
            workingHoursFrom, workingHoursTo = working_hours.split(' - ')
            start_digit = int(workingHoursFrom[0])
            start_digit_half_hour = int(workingHoursFrom[2])
            end_digit = int(workingHoursTo[0])
            end_digit_half_hour = int(workingHoursTo[2])
            digit = start_digit
            digit_half_hour = start_digit_half_hour
            dayTimes = []
            while digit != end_digit and digit_half_hour != end_digit:
                hours = str(digit)
                if len(hours) == 1:
                    hours = "0".join(hours)
                minutes = str(digit_half_hour).join("0")
                dayTime = models.DayTime.objects.filter(minutes=minutes, hours=hours)
                dayTimes.append(dayTime)
                if end_digit_half_hour == 3:
                    end_digit += 1
                    if end_digit == 24:
                        end_digit = 0
                    end_digit_half_hour = 0
                else:
                    end_digit_half_hour = 3
                pass
            event = None
            if hasEvent:
                event = models.Event.objects.create(eventName="eventName".join(str(i)),
                                                    eventText="eventText".join(str(i)),
                                                    eventImg="eventImg".join(str(i)))

            floorPlan = None

            # Trigger FloorPlan
            if store.storeType != 7 and store.floorPlanEnabled:
                maxSeats = random.randint(10, 100)
                seatsNumber = random.randint(0, maxSeats)
                floorPlan = models.FloorPlan.objects.create(plan="plan".join(str(i)),
                                                            seatsNumber=seatsNumber,
                                                            maxSeats=seatsNumber)

                for j in range(1, maxSeats + 1):
                    seatInfo = models.SeatsInfo.objects.create(seatId="seat".join(str(j)))
                    seat = models.Seat.objects.create(floorPlanId=floorPlan, seatsInfoId=seatInfo)
                    for k in range(1, 4):
                        maxPeople = random.randint(3, 10)
                        minPeople = random.randint(0, maxPeople)
                        minPrice = random.randint(100, 5000) / 100
                        models.SeatsInfoDetail.objects.create(infoId="info".join(str(k)),
                                                              people="people".join(str(k)),
                                                              minPeople=minPeople, maxPeople=maxPeople,
                                                              minPrice=minPrice, seatId=seat)

            daySchedule = models.DaySchedule.objects.create(yearlyDate=yearlyDate, hasEvent=hasEvent, hasDeals=hasDeals,
                                                            people=people, price=price,
                                                            availableNumberOfPeople=availableNumberOfPeople,
                                                            workingHoursFrom=workingHoursFrom,
                                                            workingHoursTo=workingHoursTo,
                                                            event=event, storeId=store, isSpecial=is_special,
                                                            floorPlanId=floorPlan)
            for dayTime in dayTimes:
                daySchedule.dayTimes.add(dayTime)
            daySchedule.save()
        date += delta


def storeListing(numberOfStores=5):
    for i in range(numberOfStores):
        online = bool(random.randint(0, 1))
        floorPlanEnabled = bool(random.randint(0, 1))
        maxPeople = random.randint(10, 150)
        lat = random.randint(-8932453, 22313415)
        long = random.randint(-8932453, 22313415)
        postcode = random.randint(11111, 99999)
        store = createStore(i, online=online, storeOpen=online, maxPeople=maxPeople, lat=lat, long=long,
                            floorPlanEnabled=floorPlanEnabled, peopleEnabled=not floorPlanEnabled, postcode=postcode)


