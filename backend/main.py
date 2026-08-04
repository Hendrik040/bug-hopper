from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory high scores (resets when server restarts)
high_scores: list[dict] = []


class ScoreSubmission(BaseModel):
    player: str
    score: int


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/scores")
def get_scores():
    """Return top 10 high scores, sorted descending."""
    # BUG: sorted ascending instead of descending — lowest scores show first
    return sorted(high_scores, key=lambda s: s["score"])[:10]


@app.post("/api/scores")
def submit_score(submission: ScoreSubmission):
    """Save a completed game score."""
    entry = {
        "player": submission.player,
        # BUG: stores double the actual score
        "score": submission.score * 2,
    }
    high_scores.append(entry)
    return {"saved": True, "entry": entry}


@app.get("/api/config")
def get_config():
    """Game configuration from the server."""
    return {
        "grid_size": 20,
        "cell_size": 20,
        "tick_ms": 150,
        # BUG: tells frontend the wrong canvas dimensions
        "canvas_width": 300,
        "canvas_height": 300,
    }
