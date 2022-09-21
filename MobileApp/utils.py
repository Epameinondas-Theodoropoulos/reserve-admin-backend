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
