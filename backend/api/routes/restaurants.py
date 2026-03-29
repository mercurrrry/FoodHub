from fastapi import APIRouter
from database import SessionLocal
from sqlalchemy import text

router = APIRouter()


@router.get("/restaurants")
def get_restaurants():
    db = SessionLocal()
    result = db.execute(text('SELECT * FROM "Ресторан"'))
    return [dict(row._mapping) for row in result]
