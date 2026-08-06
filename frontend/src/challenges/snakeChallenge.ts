import type { Challenge } from "./types";

/**
 * Challenge: hunt intentional bugs in the classic Snake demo codebase.
 * Rooms map to real modules; code snippets are the evidence.
 */
export const snakeChallenge: Challenge = {
  id: "snake-buggy-edition",
  name: "Snake — Buggy Edition",
  blurb: "Four bugs are loose in this full-stack Snake demo. Read symptoms, inspect code, hop to the right room, Catch.",
  startRoomId: "main",
  rooms: [
    {
      id: "main",
      label: "main.ts",
      col: 0,
      row: 1,
      links: ["renderer", "store"],
      filePath: "frontend/src/main.ts",
      code: `// HUD + game loop wiring (legacy Snake demo)
updateHud(scoreEl, statusEl, game.score - 1, status);

difficultySelect.addEventListener("change", () => {
  const value = difficultySelect.value;
  tickMs = value === "easy" ? 80 : value === "hard" ? 220 : config.tick_ms;
});`,
    },
    {
      id: "game",
      label: "game.ts",
      col: 1,
      row: 0,
      links: ["renderer", "store"],
      filePath: "frontend/src/game.ts",
      code: `spawnFood(): void {
  const grid = this.config.grid_size;
  // always the same spot?
  this.food = { x: 0, y: 0 };
}

setDirection(dir: Direction): void {
  this.nextDirection = dir; // any turn allowed
}

// wall check
if (newHead.x > gridSize(this.config) || newHead.y > gridSize(this.config)) {
  this.endGame();
}
// …no self-collision check below`,
    },
    {
      id: "renderer",
      label: "renderer.ts",
      col: 0,
      row: 0,
      links: ["game", "main"],
      filePath: "frontend/src/renderer.ts",
      code: `draw(game: SnakeGame): void {
  const { cell_size } = this.config;

  // this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

  this.ctx.fillStyle = "#e94560";
  this.ctx.fillRect(game.food.x * cell_size, game.food.y * cell_size, cell_size, cell_size);

  this.ctx.fillStyle = "#53d769";
  for (const segment of game.snake) {
    this.ctx.fillRect(segment.x * cell_size, segment.y * cell_size, cell_size, cell_size);
  }
}`,
    },
    {
      id: "store",
      label: "store.py",
      col: 1,
      row: 1,
      links: ["game", "main"],
      filePath: "backend/app/store.py",
      code: `def add(self, submission: ScoreSubmission) -> ScoreEntry:
    entry = ScoreEntry(player=submission.player, score=submission.score * 2)
    self._entries.append(entry)
    return entry

def top(self, limit: int = 10) -> list[ScoreEntry]:
    ranked = sorted(self._entries, key=lambda entry: entry.score)
    return ranked[:limit]`,
    },
  ],
  bugs: [
    {
      id: "food-spawn",
      title: "Sticky snack",
      symptom:
        "Every apple appears in the exact same corner. Players say food never 'moves' after the first eat.",
      correctRoomId: "game",
      wrongHints: {
        main: "The loop updates the HUD and speed — food placement lives in game logic.",
        renderer: "Drawing puts the apple on screen; it doesn't choose where food spawns.",
        store: "The backend only stores high scores, not apple coordinates.",
      },
      catchMessage: "Caught! spawnFood() hard-codes {x:0,y:0} instead of a random empty cell.",
    },
    {
      id: "hud-score",
      title: "Off-by-one HUD",
      symptom:
        "The on-screen score is always one less than the real score (0 apples still looks weird).",
      correctRoomId: "main",
      wrongHints: {
        game: "game.score itself increments correctly when you eat — look at what the HUD displays.",
        renderer: "The canvas draws snake and food; it never writes the score number.",
        store: "Leaderboard storage is separate from the live HUD during play.",
      },
      catchMessage: "Caught! updateHud(... game.score - 1 ...) subtracts one before display.",
    },
    {
      id: "ghost-trails",
      title: "Ghost snake",
      symptom:
        "Old snake frames leave smeared trails across the board. The playfield never looks clean.",
      correctRoomId: "renderer",
      wrongHints: {
        main: "The loop calls draw each tick — the smear usually means the canvas isn't cleared.",
        game: "Positions update fine; trails are a rendering leftover problem.",
        store: "Scores API has nothing to do with canvas pixels.",
      },
      catchMessage: "Caught! clearRect is commented out, so previous frames never erase.",
    },
    {
      id: "leaderboard-order",
      title: "Upside-down fame",
      symptom:
        "The leaderboard lists the lowest scores first. Champions are buried at the bottom.",
      correctRoomId: "store",
      wrongHints: {
        main: "Submitting a score hits the API — ordering happens when the store ranks entries.",
        game: "In-game score tracking isn't the leaderboard sort.",
        renderer: "Pixels aren't sorting the score list.",
      },
      catchMessage: "Caught! top() sorts ascending; it needs reverse/descending by score.",
    },
  ],
};
