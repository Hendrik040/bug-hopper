import type { ScoreEntry } from "../types";

export function renderLeaderboardItems(scores: ScoreEntry[]): string {
  if (scores.length === 0) {
    return "";
  }

  return scores.map((entry, index) => `<li>${index + 1}. ${entry.player}: ${entry.score}</li>`).join("");
}

export function bindLeaderboard(listEl: HTMLOListElement): {
  refresh: (scores: ScoreEntry[]) => void;
} {
  return {
    refresh(scores: ScoreEntry[]) {
      listEl.innerHTML = renderLeaderboardItems(scores);
    },
  };
}
