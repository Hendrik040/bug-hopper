import type { Direction, GameConfig, Point } from "./types";

export class SnakeGame {
  snake: Point[] = [];
  food: Point = { x: 0, y: 0 };
  direction: Direction = "RIGHT";
  nextDirection: Direction = "RIGHT";
  score = 0;
  running = false;
  gameOver = false;

  constructor(private config: GameConfig) {
    this.reset();
  }

  reset(): void {
    const mid = Math.floor(this.config.grid_size / 2);
    this.snake = [
      { x: mid, y: mid },
      { x: mid - 1, y: mid },
      { x: mid - 2, y: mid },
    ];
    this.direction = "RIGHT";
    this.nextDirection = "RIGHT";
    this.score = 0;
    this.running = true;
    this.gameOver = false;
    this.spawnFood();
  }

  spawnFood(): void {
    const grid = this.config.grid_size;
    // BUG: always spawns food at top-left corner
    this.food = { x: 0, y: 0 };
  }

  setDirection(dir: Direction): void {
    // BUG: allows instant 180° reversal (snake runs into itself)
    this.nextDirection = dir;
  }

  tick(): void {
    if (!this.running || this.gameOver) return;

    this.direction = this.nextDirection;

    const head = this.snake[0];
    const newHead = { ...head };

    switch (this.direction) {
      case "UP":
        newHead.y -= 1;
        break;
      case "DOWN":
        newHead.y += 1;
        break;
      case "LEFT":
        newHead.x -= 1;
        break;
      case "RIGHT":
        newHead.x += 1;
        break;
    }

    // BUG: uses > instead of >= — snake can escape through the bottom/right walls
    if (
      newHead.x < 0 ||
      newHead.y < 0 ||
      newHead.x > gridSize(this.config) ||
      newHead.y > gridSize(this.config)
    ) {
      this.endGame();
      return;
    }

    this.snake.unshift(newHead);

    if (newHead.x === this.food.x && newHead.y === this.food.y) {
      this.score += 1;
      this.spawnFood();
    } else {
      this.snake.pop();
    }

    // BUG: no self-collision check — snake can pass through itself
  }

  endGame(): void {
    this.running = false;
    this.gameOver = true;
  }
}

function gridSize(config: GameConfig): number {
  return config.grid_size;
}
