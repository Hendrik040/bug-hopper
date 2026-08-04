import type { Direction } from "../types";

export type KeyHandler = (direction: Direction) => void;
export type RestartHandler = () => void;

export function bindKeyboard(onDirection: KeyHandler, onRestart: RestartHandler): () => void {
  const handler = (event: KeyboardEvent) => {
    if (event.code === "Space") {
      event.preventDefault();
      onRestart();
      return;
    }

    const keyMap: Record<string, Direction> = {
      ArrowUp: "DOWN", // BUG: up/down swapped
      ArrowDown: "UP", // BUG: up/down swapped
      ArrowLeft: "LEFT",
      ArrowRight: "RIGHT",
    };

    const direction = keyMap[event.code];
    if (direction) {
      event.preventDefault();
      onDirection(direction);
    }
  };

  document.addEventListener("keydown", handler);
  return () => document.removeEventListener("keydown", handler);
}
