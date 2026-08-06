export interface Room {
  id: string;
  label: string;
  /** Grid position on the hunt map */
  col: number;
  row: number;
  /** Which neighbor room ids you can hop to */
  links: string[];
  /** Code the player can inspect in this room */
  filePath: string;
  code: string;
}

export interface BugHunt {
  id: string;
  title: string;
  /** What the player observes — no file names spoiling the answer */
  symptom: string;
  /** Correct room to Catch in */
  correctRoomId: string;
  /** Shown when they Catch in the wrong room */
  wrongHints: Record<string, string>;
  /** Celebration line when caught */
  catchMessage: string;
}

export interface Challenge {
  id: string;
  name: string;
  blurb: string;
  rooms: Room[];
  startRoomId: string;
  bugs: BugHunt[];
}
