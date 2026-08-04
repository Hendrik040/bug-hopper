from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import game_config, health, scores

app = FastAPI(
    title="Snake Game API",
    description="Backend for the buggy snake game demo",
    version="0.2.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(scores.router)
app.include_router(game_config.router)
