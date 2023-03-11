import requests
from decouple import config

def user_login(email, password):
    url = 'http://127.0.0.1:5064/auth/token/'
    r = requests.post(url, {
        'email': email,
        'password': password,
    })
    with open('data.json', 'w+') as file:
        file.write(str(r.json()))
    return r.json().access