import random
import string
import jwt
# import urllib.request
# import urllib.parse
# from ReserveBackendApi.settings import SMS_API_KEY, SMS_SENDER
from hashlib import sha256
from ReserveBackendApi import settings
import datetime
from twilio.rest import Client
from rest_framework.response import Response
from . import error_codes
from rest_framework import status


# def sendSMS(numbers, message):
#     data = urllib.parse.urlencode({'apikey': SMS_API_KEY, 'numbers': numbers,
#                                    'message': message, 'sender': SMS_SENDER})
#     data = data.encode('utf-8')
#     request = urllib.request.Request("https://api.txtlocal.com/send/?")
#     f = urllib.request.urlopen(request, data)
#     fr = f.read()
#     return fr


def generate_random_code():
    return int(''.join([random.choice(string.digits) for _ in range(5)]))


def generateReservationCode(storeId, reservationId, fullname):
    return str(sha256((str(reservationId) + fullname + str(storeId)).encode()).hexdigest())


def serializeTimezone(value):
    return datetime.datetime.strftime(value, "%a %b %d %Y %X")


def deSerializeTimezone(value):
    value, _ = value.split(" (")
    return datetime.datetime.strptime(value.split("(")[0], "%a %b %d %Y %X GMT%z")


def sendSMSPasswordConfirmation(internationalNumber: str):
    code = generate_random_code()

    client = Client(settings.ACCOUNT_SID, settings.AUTH_TOKEN)
    message = f"Reserved:\n Hello! Your phone code confirmation is {code}"

    client.messages.create(body=message, from_='+19362431997', to='+306984882054')

    return code


def generate_jwt_token(user):
    """
    Generates a JSON Web Token that stores this user's ID and has an expiry
    date set to 60 days into the future.
    """
    dt = datetime.datetime.now() + datetime.timedelta(days=60)

    token = jwt.encode({
        'id': user.pk,
        'exp': int(dt.strftime('%S'))
    }, settings.SECRET_KEY, algorithm='HS256')

    return token


def datetimeRange(date):
    datetime_range = (
        datetime.datetime.combine(datetime.datetime.strptime(date, "%Y-%m-%d"),
                                  datetime.time.min),
        datetime.datetime.combine(datetime.datetime.strptime(date, "%Y-%m-%d"),
                                  datetime.time.max)
    )
    return datetime_range


def datetimeRangeFullFormat(date: str):
    datetimeFormat, timezoneStr = date.split(" GMT", maxsplit=1)
    # +0300 (Eastern European Summer Time)
    [timezoneNumber, timezoneName] = timezoneStr.split(" ", maxsplit=1)
    hours = int(timezoneNumber[0:2])
    minutes = int(timezoneNumber[2:4])

    dt = datetime.datetime.strptime(datetimeFormat, "%a %b %d %Y %X")
    dt += datetime.timedelta(hours=hours, minutes=minutes)

    datetime_range = (
        datetime.datetime.combine(dt, datetime.time.min),
        datetime.datetime.combine(dt, datetime.time.max)
    )
    return {
        "datetimeRange": datetime_range,
        "timezoneNumber": timezoneNumber,
        "timezoneName": timezoneName
    }


def datetimeRangeFullFormatDateRange(date_start: str, date_end: str):
    datetimeStartFormat, timezoneStartStr = date_start.split(" GMT", maxsplit=1)
    datetimeEndFormat, timezoneEndStr = date_end.split(" GMT", maxsplit=1)
    [timezoneStartNumber, timezoneStartName] = timezoneStartStr.split(" ", maxsplit=1)
    [timezoneEndNumber, timezoneEndName] = timezoneEndStr.split(" ", maxsplit=1)
    startHours = int(timezoneStartNumber[0:2])
    startMinutes = int(timezoneStartNumber[2:4])
    endHours = int(timezoneEndNumber[0:2])
    endMinutes = int(timezoneEndNumber[2:4])
    dt_start = datetime.datetime.strptime(datetimeStartFormat, "%a %b %d %Y %X")
    dt_start += datetime.timedelta(hours=startHours, minutes=startMinutes)
    dt_end = datetime.datetime.strptime(datetimeStartFormat, "%a %b %d %Y %X")
    dt_end += datetime.timedelta(hours=endHours, minutes=endMinutes)
    datetime_range = (
        dt_start,
        dt_end
    )
    return {
        "datetimeRange": datetime_range,
        "timezoneStartNumber": timezoneStartNumber,
        "timezoneStartName": timezoneStartName,
        "timezoneEndNumber": timezoneEndNumber,
        "timezoneEndName": timezoneEndName
    }


def datetimeStrFullFormat(dt: datetime.datetime, timezoneNumber: str, timezoneName: str):
    hours = int(timezoneNumber[0:2])
    minutes = int(timezoneNumber[2:4])
    dt -= datetime.timedelta(hours=hours, minutes=minutes)
    dt_str = datetime.datetime.strftime(dt, "%a %b %d %Y %X")
    dt_str += f"GMT{timezoneNumber} {timezoneName}"
    return dt_str


def tokenValidation(operation):
    def validateToken(*args, **kwargs):
        request = args[0]
        if 'Authorization' not in request.headers:
            return Response({"errorCode": error_codes.INVALID_TOKEN_AUTHORIZATION}, status=status.HTTP_401_UNAUTHORIZED)
        operation(*args, **kwargs)
    return validateToken
