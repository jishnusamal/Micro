FROM python:3.10.7

COPY requirements.txt .

WORKDIR /

RUN pip install -r requirements.txt

COPY . .

ENV BOT_TOKEN 'MTA3NzIxNDU1OTYwMjk5OTM4Nw.G2MJ5o.cipEhYg2GfnaNHaMJSe-6fH3SnV-BwDb1vy2jQ' 
ENV API_URL 'https://micro-api.onrender.com'

CMD ["python", "bot.py"]