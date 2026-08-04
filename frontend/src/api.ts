import type { GameConfig, ScoreEntry } from "./types";

const API_BASE = "http://localhost:8000";

export async function fetchConfig(): Promise<GameConfig> {
  const res = await fetch(`${API_BASE}/api/config`);
  if (!res.ok) throw new Error("Failed to load config");
  return res.json();
}

export async function fetchScores(): Promise<ScoreEntry[]> {
  const res = await fetch(`${API_BASE}/api/scores`);
  if (!res.ok) throw new Error("Failed to load scores");
  return res.json();
}

export async function submitScore(player: string, score: number): Promise<void> {
  const res = await fetch(`${API_BASE}/api/scores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ player, score }),
  });
  if (!res.ok) throw new Error("Failed to submit score");
}
