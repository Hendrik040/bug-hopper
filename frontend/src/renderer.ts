import type { GameConfig } from "./types";
import type { SnakeGame } from "./game";

export class Renderer {
  private ctx: CanvasRenderingContext2D;

  constructor(
    private canvas: HTMLCanvasElement,
    private config: GameConfig
  ) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D not supported");
    this.ctx = ctx;

    canvas.width = config.canvas_width;
    canvas.height = config.canvas_height;
  }

  draw(game: SnakeGame): void {
    const { cell_size } = this.config;

    // BUG: never clears the canvas — old frames leave ghost trails
    // this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw food
    this.ctx.fillStyle = "#e94560";
    this.ctx.fillRect(
      game.food.x * cell_size,
      game.food.y * cell_size,
      cell_size,
      cell_size
    );

    // Draw snake
    this.ctx.fillStyle = "#53d769";
    for (const segment of game.snake) {
      this.ctx.fillRect(
        segment.x * cell_size,
        segment.y * cell_size,
        cell_size,
        cell_size
      );
    }
  }
}
