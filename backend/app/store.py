from app.models import ScoreEntry, ScoreSubmission


class ScoreStore:
    """In-memory score storage (resets on server restart)."""

    def __init__(self) -> None:
        self._entries: list[ScoreEntry] = []

    def all(self) -> list[ScoreEntry]:
        return list(self._entries)

    def add(self, submission: ScoreSubmission) -> ScoreEntry:
        # BUG: stores double the actual score
        entry = ScoreEntry(player=submission.player, score=submission.score * 2)
        self._entries.append(entry)
        return entry

    def top(self, limit: int = 10) -> list[ScoreEntry]:
        # BUG: sorted ascending instead of descending
        ranked = sorted(self._entries, key=lambda entry: entry.score)
        return ranked[:limit]


score_store = ScoreStore()
