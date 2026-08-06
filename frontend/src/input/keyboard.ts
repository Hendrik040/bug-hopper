import type { Direction } from "../types";

export type MoveHandler = (direction: Direction) => void;
export type ActionHandler = () => void;

export function bindHopperKeys(
  onMove: MoveHandler,
  onCatch: ActionHandler,
  onRestart: ActionHandler
): () => void {
  const handler = (event: KeyboardEvent) => {
    if (event.code === "Space" || event.code === "Enter" || event.code === "KeyE") {
      event.preventDefault();
      onCatch();
      return;
    }
    if (event.code === "KeyR") {
      event.preventDefault();
      onRestart();
      return;
    }

    const keyMap: Record<string, Direction> = {
      ArrowUp: "UP",
      ArrowDown: "DOWN",
      ArrowLeft: "LEFT",
      ArrowRight: "RIGHT",
      KeyW: "UP",
      KeyS: "DOWN",
      KeyA: "LEFT",
      KeyD: "RIGHT",
    };

    const direction = keyMap[event.code];
    if (direction) {
      event.preventDefault();
      onMove(direction);
    }
  };

  document.addEventListener("keydown", handler);
  return () => document.removeEventListener("keydown", handler);
}
