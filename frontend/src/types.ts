export interface Point {
  x: number;
  y: number;
}

export interface GameConfig {
  grid_size: number;
  cell_size: number;
  tick_ms: number;
  canvas_width: number;
  canvas_height: number;
}

export interface ScoreEntry {
  player: string;
  score: number;
}

export type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
