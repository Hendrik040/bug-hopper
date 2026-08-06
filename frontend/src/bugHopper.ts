import type { BugHunt, Challenge, Room } from "./challenges/types";

export type HuntPhase = "hunting" | "feedback" | "complete";

export class BugHopper {
  readonly challenge: Challenge;
  roomId: string;
  bugIndex = 0;
  caught = 0;
  phase: HuntPhase = "hunting";
  feedback = "";
  lastCatchCorrect: boolean | null = null;

  constructor(challenge: Challenge) {
    this.challenge = challenge;
    this.roomId = challenge.startRoomId;
  }

  get currentBug(): BugHunt | null {
    return this.challenge.bugs[this.bugIndex] ?? null;
  }

  get currentRoom(): Room {
    const room = this.challenge.rooms.find((r) => r.id === this.roomId);
    if (!room) throw new Error(`Unknown room: ${this.roomId}`);
    return room;
  }

  roomById(id: string): Room | undefined {
    return this.challenge.rooms.find((r) => r.id === id);
  }

  canMoveTo(targetId: string): boolean {
    return this.currentRoom.links.includes(targetId);
  }

  move(direction: "UP" | "DOWN" | "LEFT" | "RIGHT"): boolean {
    if (this.phase === "complete") return false;

    const here = this.currentRoom;
    const target = this.challenge.rooms.find((room) => {
      if (!here.links.includes(room.id)) return false;
      if (direction === "LEFT") return room.col === here.col - 1 && room.row === here.row;
      if (direction === "RIGHT") return room.col === here.col + 1 && room.row === here.row;
      if (direction === "UP") return room.row === here.row - 1 && room.col === here.col;
      if (direction === "DOWN") return room.row === here.row + 1 && room.col === here.col;
      return false;
    });

    if (!target) return false;
    this.roomId = target.id;
    if (this.phase === "feedback") {
      this.phase = "hunting";
      this.feedback = "";
      this.lastCatchCorrect = null;
    }
    return true;
  }

  /** Attempt to catch the active bug in the current room */
  catch(): void {
    if (this.phase === "complete") return;
    const bug = this.currentBug;
    if (!bug) return;

    if (this.roomId === bug.correctRoomId) {
      this.caught += 1;
      this.lastCatchCorrect = true;
      this.feedback = bug.catchMessage;
      this.bugIndex += 1;
      if (this.bugIndex >= this.challenge.bugs.length) {
        this.phase = "complete";
        this.feedback += " 🥕 All bugs caught — warren secure!";
      } else {
        this.phase = "feedback";
      }
      return;
    }

    this.lastCatchCorrect = false;
    this.phase = "feedback";
    this.feedback =
      bug.wrongHints[this.roomId] ??
      "Not this room. Re-read the symptom — which module would own that behavior?";
  }

  reset(): void {
    this.roomId = this.challenge.startRoomId;
    this.bugIndex = 0;
    this.caught = 0;
    this.phase = "hunting";
    this.feedback = "";
    this.lastCatchCorrect = null;
  }
}
