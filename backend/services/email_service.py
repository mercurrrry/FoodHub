import os
import smtplib
from email.mime.text import MIMEText
from dotenv import load_dotenv

load_dotenv()  # .env

SMTP_SERVER = os.getenv("SMTP_SERVER")
SMTP_PORT = int(os.getenv("SMTP_PORT"))

EMAIL = os.getenv("EMAIL")
PASSWORD = os.getenv("PASSWORD")


def send_email(name: str, phone: str, message: str):
    text = f"""
    Новая заявка:

    ФИО: {name}
    Телефон: {phone}

    Сообщение:
    {message}
    """

    msg = MIMEText(text)
    msg["Subject"] = "Новая заявка с сайта FoodHub"
    msg["From"] = EMAIL
    msg["To"] = EMAIL

    try:
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(EMAIL, PASSWORD)
        server.send_message(msg)
        server.quit()
    except Exception as e:
        print("Ошибка отправки:", e)
        raise e
