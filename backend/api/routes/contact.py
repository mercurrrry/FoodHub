from fastapi import APIRouter
from schemas.contact import ContactForm
from services.email_service import send_email

router = APIRouter()


@router.post("/send-email")
def handle_contact(form: ContactForm):
    send_email(form.name, form.phone, form.message)
    return {"message": "Письмо отправлено"}
