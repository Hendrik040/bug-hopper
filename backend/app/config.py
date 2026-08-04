from dataclasses import dataclass


@dataclass(frozen=True)
class Settings:
    grid_size: int = 20
    cell_size: int = 20
    tick_ms: int = 150
    max_leaderboard_entries: int = 10
    api_version: str = "0.2.0"


settings = Settings()
