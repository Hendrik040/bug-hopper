import type { Room } from "../challenges/types";

export function bindCodePanel(
  pathEl: HTMLElement,
  codeEl: HTMLElement
): { show: (room: Room) => void } {
  return {
    show(room: Room) {
      pathEl.textContent = room.filePath;
      codeEl.textContent = room.code;
    },
  };
}
