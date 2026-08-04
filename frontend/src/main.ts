import { fetchConfig, fetchScores, submitScore } from "./api";
import { SnakeGame } from "./game";
import { Renderer } from "./renderer";
import type { Direction } from "./types";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const scoreEl = document.getElementById("score") as HTMLSpanElement;
const statusEl = document.getElementById("status") as HTMLSpanElement;
const gameOverEl = document.getElementById("game-over") as HTMLDivElement;
const playerNameInput = document.getElementById("player-name") as HTMLInputElement;
const submitBtn = document.getElementById("submit-score") as HTMLButtonElement;
const scoresList = document.getElementById("scores-list") as HTMLOListElement;

async function init(): Promise<void> {
  const config = await fetchConfig();
  const game = new SnakeGame(config);
  const renderer = new Renderer(canvas, config);

  let intervalId: number;

  function startLoop(): void {
    clearInterval(intervalId);
    intervalId = window.setInterval(() => {
      game.tick();
      renderer.draw(game);
      // BUG: displays score minus 1
      scoreEl.textContent = String(game.score - 1);
      statusEl.textContent = game.gameOver ? "Game Over" : "Playing";
      if (game.gameOver) {
        clearInterval(intervalId);
        gameOverEl.classList.add("visible");
      }
    }, config.tick_ms);
  }

  function restart(): void {
    gameOverEl.classList.remove("visible");
    game.reset();
    startLoop();
  }

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      restart();
      return;
    }

    const keyMap: Record<string, Direction> = {
      ArrowUp: "DOWN",    // BUG: up/down swapped
      ArrowDown: "UP",    // BUG: up/down swapped
      ArrowLeft: "LEFT",
      ArrowRight: "RIGHT",
    };

    const dir = keyMap[e.code];
    if (dir) {
      e.preventDefault();
      game.setDirection(dir);
    }
  });

  submitBtn.addEventListener("click", async () => {
    const name = playerNameInput.value.trim() || "Anonymous";
    await submitScore(name, game.score);
    await refreshLeaderboard();
    gameOverEl.classList.remove("visible");
  });

  async function refreshLeaderboard(): Promise<void> {
    const scores = await fetchScores();
    scoresList.innerHTML = scores
      .map((s) => `<li>${s.player}: ${s.score}</li>`)
      .join("");
  }

  await refreshLeaderboard();
  renderer.draw(game);
  startLoop();
}

init().catch(console.error);
