import { fetchScores, submitScore } from "./api";
import { BugHopper } from "./bugHopper";
import { snakeChallenge } from "./challenges/snakeChallenge";
import { bindCodePanel } from "./components/CodePanel";
import { bindLeaderboard } from "./components/Leaderboard";
import { updateHud } from "./components/Hud";
import { bindHopperKeys } from "./input/keyboard";
import { HopperRenderer } from "./renderer";
import "./styles.css";

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const scoreEl = document.getElementById("score") as HTMLSpanElement;
const totalEl = document.getElementById("total") as HTMLSpanElement;
const statusEl = document.getElementById("status") as HTMLSpanElement;
const symptomEl = document.getElementById("symptom") as HTMLParagraphElement;
const bugTitleEl = document.getElementById("bug-title") as HTMLParagraphElement;
const feedbackEl = document.getElementById("feedback") as HTMLParagraphElement;
const filePathEl = document.getElementById("file-path") as HTMLSpanElement;
const codeViewEl = document.getElementById("code-view") as HTMLElement;
const catchBtn = document.getElementById("catch-btn") as HTMLButtonElement;
const restartBtn = document.getElementById("restart-btn") as HTMLButtonElement;
const scoresList = document.getElementById("scores-list") as HTMLOListElement;
const challengeBlurb = document.getElementById("challenge-blurb") as HTMLParagraphElement;
const saveScoreEl = document.getElementById("save-score") as HTMLDivElement;
const playerNameInput = document.getElementById("player-name") as HTMLInputElement;
const submitScoreBtn = document.getElementById("submit-score") as HTMLButtonElement;

function init(): void {
  const hopper = new BugHopper(snakeChallenge);
  const renderer = new HopperRenderer(canvas);
  const codePanel = bindCodePanel(filePathEl, codeViewEl);
  const leaderboard = bindLeaderboard(scoresList);

  totalEl.textContent = String(snakeChallenge.bugs.length);
  challengeBlurb.textContent = snakeChallenge.blurb;

  function paint(): void {
    renderer.draw(hopper);
    codePanel.show(hopper.currentRoom);

    const bug = hopper.currentBug;
    if (hopper.phase === "complete") {
      bugTitleEl.textContent = "Hunt complete";
      symptomEl.textContent = "Every bug in this warren is bagged. Save your score or press R to hunt again.";
      updateHud(scoreEl, statusEl, hopper.caught, "Complete");
      statusEl.className = "status-over";
      saveScoreEl.hidden = false;
      catchBtn.disabled = true;
    } else if (bug) {
      bugTitleEl.textContent = bug.title;
      symptomEl.textContent = bug.symptom;
      updateHud(scoreEl, statusEl, hopper.caught, hopper.phase === "feedback" ? "Clue" : "Hunting");
      catchBtn.disabled = false;
      saveScoreEl.hidden = true;
    }

    if (hopper.feedback) {
      feedbackEl.hidden = false;
      feedbackEl.textContent = hopper.feedback;
      feedbackEl.className =
        "feedback " + (hopper.lastCatchCorrect ? "good" : hopper.lastCatchCorrect === false ? "bad" : "");
    } else {
      feedbackEl.hidden = true;
      feedbackEl.textContent = "";
    }
  }

  function tryCatch(): void {
    hopper.catch();
    paint();
  }

  function restart(): void {
    hopper.reset();
    saveScoreEl.hidden = true;
    paint();
  }

  catchBtn.addEventListener("click", tryCatch);
  restartBtn.addEventListener("click", restart);

  bindHopperKeys(
    (direction) => {
      hopper.move(direction);
      paint();
    },
    tryCatch,
    restart
  );

  submitScoreBtn.addEventListener("click", async () => {
    const name = playerNameInput.value.trim() || "AnonRabbit";
    try {
      await submitScore(name, hopper.caught);
      const scores = await fetchScores();
      leaderboard.refresh(scores);
    } catch (err) {
      console.error(err);
      feedbackEl.hidden = false;
      feedbackEl.className = "feedback bad";
      feedbackEl.textContent = "Could not reach the API — is the backend running?";
    }
  });

  fetchScores()
    .then((scores) => leaderboard.refresh(scores))
    .catch(() => {
      /* backend optional for solo play */
    });

  // animate signal pulse
  const loop = () => {
    renderer.draw(hopper);
    requestAnimationFrame(loop);
  };
  paint();
  requestAnimationFrame(loop);
}

init();
