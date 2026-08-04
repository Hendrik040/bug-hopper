from fastapi import APIRouter

from app.config import settings
from app.models import SaveScoreResponse, ScoreEntry, ScoreSubmission
from app.store import score_store

router = APIRouter(tags=["scores"])


@router.get("/api/scores", response_model=list[ScoreEntry])
def get_scores() -> list[ScoreEntry]:
    return score_store.top(settings.max_leaderboard_entries)


@router.post("/api/scores", response_model=SaveScoreResponse)
def submit_score(submission: ScoreSubmission) -> SaveScoreResponse:
    entry = score_store.add(submission)
    return SaveScoreResponse(saved=True, entry=entry)
