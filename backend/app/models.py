from pydantic import BaseModel, Field


class ScoreSubmission(BaseModel):
    player: str = Field(min_length=1, max_length=32)
    score: int = Field(ge=0)


class ScoreEntry(BaseModel):
    player: str
    score: int


class HealthResponse(BaseModel):
    status: str
    version: str


class GameConfig(BaseModel):
    grid_size: int
    cell_size: int
    tick_ms: int
    canvas_width: int
    canvas_height: int


class SaveScoreResponse(BaseModel):
    saved: bool
    entry: ScoreEntry
