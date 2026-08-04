export function renderHud(score: number, status: "Ready" | "Playing" | "Game Over"): string {
  const statusClass = status === "Game Over" ? "status-over" : "status-playing";
  return `
    <span>Score: <strong id="score">${score}</strong></span>
    <span>Status: <strong id="status" class="${statusClass}">${status}</strong></span>
  `;
}

export function updateHud(scoreEl: HTMLElement, statusEl: HTMLElement, score: number, status: string): void {
  scoreEl.textContent = String(score);
  statusEl.textContent = status;
  statusEl.className = status === "Game Over" ? "status-over" : "status-playing";
}
