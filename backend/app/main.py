from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import game_config, health, scores

app = FastAPI(
    title="Bug Hopper API",
    description="Leaderboard backend for Bug Hopper (debug-hunt learning game)",
    version="0.3.0",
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
