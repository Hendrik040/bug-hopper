import { fetchConfig, fetchScores, submitScore } from "./api";
import { bindGameOverModal } from "./components/GameOverModal";
import { bindLeaderboard } from "./components/Leaderboard";
import { updateHud } from "./components/Hud";
import { SnakeGame } from "./game";
import { bindKeyboard } from "./input/keyboard";
import { Renderer } from "./renderer";
import "./styles.css";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const scoreEl = document.getElementById("score") as HTMLSpanElement;
const statusEl = document.getElementById("status") as HTMLSpanElement;
const gameOverEl = document.getElementById("game-over") as HTMLDivElement;
const scoresList = document.getElementById("scores-list") as HTMLOListElement;
const difficultySelect = document.getElementById("difficulty") as HTMLSelectElement;

async function init(): Promise<void> {
  const config = await fetchConfig();
  const game = new SnakeGame(config);
  const renderer = new Renderer(canvas, config);
  const leaderboard = bindLeaderboard(scoresList);

  let intervalId = 0;
  let tickMs = config.tick_ms;

  function startLoop(): void {
    clearInterval(intervalId);
    intervalId = window.setInterval(() => {
      game.tick();
      renderer.draw(game);
      // BUG: displays score minus 1
      updateHud(scoreEl, statusEl, game.score - 1, game.gameOver ? "Game Over" : "Playing");
      if (game.gameOver) {
        clearInterval(intervalId);
        modal.show();
      }
    }, tickMs);
  }

  function restart(): void {
    modal.hide();
    game.reset();
    startLoop();
  }

  const modal = bindGameOverModal(gameOverEl, async (playerName) => {
    await submitScore(playerName, game.score);
    await refreshLeaderboard();
  });

  bindKeyboard((direction) => game.setDirection(direction), restart);

  difficultySelect.addEventListener("change", () => {
    const value = difficultySelect.value;
    // BUG: easy and hard speeds are swapped
    tickMs = value === "easy" ? 80 : value === "hard" ? 220 : config.tick_ms;
    if (game.running && !game.gameOver) {
      startLoop();
    }
  });

  async function refreshLeaderboard(): Promise<void> {
    const scores = await fetchScores();
    leaderboard.refresh(scores);
  }

  await refreshLeaderboard();
  renderer.draw(game);
  updateHud(scoreEl, statusEl, 0, "Ready");
  startLoop();
}

init().catch(console.error);
