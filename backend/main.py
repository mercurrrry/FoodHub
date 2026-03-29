from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.routes import restaurants, contact

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# подключаем роуты
app.include_router(restaurants.router)
app.include_router(contact.router)
