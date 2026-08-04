from fastapi import APIRouter

from app.models import GameConfig
from app.config import settings

router = APIRouter(tags=["config"])


@router.get("/api/config", response_model=GameConfig)
def get_config() -> GameConfig:
    return GameConfig(
        grid_size=settings.grid_size,
        cell_size=settings.cell_size,
        tick_ms=settings.tick_ms,
        # BUG: tells frontend the wrong canvas dimensions
        canvas_width=300,
        canvas_height=300,
    )
