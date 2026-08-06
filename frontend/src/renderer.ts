import type { BugHopper } from "./bugHopper";
import type { Room } from "./challenges/types";

const ORANGE = "#FF6A3D";
const HOODIE = "#E85A2B";
const HOOD_LINING = "#FFB089";
const MAP_BG = "#1C1410";
const ROOM_BG = "#2A211C";
const ROOM_ACTIVE = "#3D2E24";
const ROOM_BORDER = "#5C4033";
const MUTED = "#BFA894";

export class HopperRenderer {
  private ctx: CanvasRenderingContext2D;
  private readonly cellW: number;
  private readonly cellH: number;
  private readonly pad = 28;
  private readonly gap = 18;

  constructor(private canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D not supported");
    this.ctx = ctx;
    canvas.width = 520;
    canvas.height = 520;
    this.cellW = (canvas.width - this.pad * 2 - this.gap) / 2;
    this.cellH = (canvas.height - this.pad * 2 - this.gap) / 2;
  }

  private roomRect(room: Room): { x: number; y: number; w: number; h: number } {
    return {
      x: this.pad + room.col * (this.cellW + this.gap),
      y: this.pad + room.row * (this.cellH + this.gap),
      w: this.cellW,
      h: this.cellH,
    };
  }

  draw(hopper: BugHopper): void {
    const { ctx, canvas } = this;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // warm warren background
    const grad = ctx.createRadialGradient(
      canvas.width * 0.3,
      canvas.height * 0.2,
      40,
      canvas.width * 0.5,
      canvas.height * 0.5,
      canvas.width * 0.7
    );
    grad.addColorStop(0, "#2A1F18");
    grad.addColorStop(1, MAP_BG);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    this.drawPaths(hopper);

    for (const room of hopper.challenge.rooms) {
      this.drawRoom(room, room.id === hopper.roomId);
    }

    const here = hopper.currentRoom;
    const rect = this.roomRect(here);
    this.drawRabbit(rect.x + rect.w / 2, rect.y + rect.h / 2 + 12);

    // soft “bug signal” pulse — not on the correct room (no spoilers)
    this.drawSignal(hopper);
  }

  private drawPaths(hopper: BugHopper): void {
    const { ctx } = this;
    const drawn = new Set<string>();
    ctx.strokeStyle = "#4A3428";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";

    for (const room of hopper.challenge.rooms) {
      const a = this.roomRect(room);
      for (const linkId of room.links) {
        const key = [room.id, linkId].sort().join(":");
        if (drawn.has(key)) continue;
        drawn.add(key);
        const other = hopper.roomById(linkId);
        if (!other) continue;
        const b = this.roomRect(other);
        ctx.beginPath();
        ctx.moveTo(a.x + a.w / 2, a.y + a.h / 2);
        ctx.lineTo(b.x + b.w / 2, b.y + b.h / 2);
        ctx.stroke();
      }
    }
  }

  private drawRoom(room: Room, active: boolean): void {
    const { ctx } = this;
    const { x, y, w, h } = this.roomRect(room);
    const r = 16;

    ctx.fillStyle = active ? ROOM_ACTIVE : ROOM_BG;
    ctx.strokeStyle = active ? ORANGE : ROOM_BORDER;
    ctx.lineWidth = active ? 3 : 2;
    this.roundRect(x, y, w, h, r);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = active ? ORANGE : MUTED;
    ctx.font = "600 15px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(room.label, x + w / 2, y + 28);

    ctx.fillStyle = MUTED;
    ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
    ctx.fillText("module room", x + w / 2, y + 46);
  }

  private drawSignal(hopper: BugHopper): void {
    if (!hopper.currentBug || hopper.phase === "complete") return;
    const { ctx } = this;
    const t = performance.now() / 400;
    const alpha = 0.25 + Math.sin(t) * 0.15;
    ctx.save();
    ctx.fillStyle = `rgba(255, 106, 61, ${alpha})`;
    ctx.font = "13px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("⟡ bug signal nearby — inspect code, then hop", this.canvas.width / 2, 18);
    ctx.restore();
  }

  /** Original orange hoodie rabbit (CodeRabbit-inspired colors, not their brand) */
  private drawRabbit(cx: number, cy: number): void {
    const { ctx } = this;

    // ears
    ctx.fillStyle = ORANGE;
    this.ellipse(cx - 14, cy - 38, 8, 18);
    this.ellipse(cx + 14, cy - 38, 8, 18);
    ctx.fillStyle = HOOD_LINING;
    this.ellipse(cx - 14, cy - 38, 4, 10);
    this.ellipse(cx + 14, cy - 38, 4, 10);

    // hoodie body
    ctx.fillStyle = HOODIE;
    this.roundRect(cx - 28, cy - 8, 56, 48, 14);
    ctx.fill();

    // hood
    ctx.beginPath();
    ctx.arc(cx, cy - 10, 26, Math.PI, 0);
    ctx.fillStyle = HOODIE;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy - 8, 20, Math.PI, 0);
    ctx.fillStyle = HOOD_LINING;
    ctx.fill();

    // face
    ctx.fillStyle = ORANGE;
    ctx.beginPath();
    ctx.arc(cx, cy - 6, 18, 0, Math.PI * 2);
    ctx.fill();

    // eyes
    ctx.fillStyle = "#2A1810";
    ctx.beginPath();
    ctx.arc(cx - 7, cy - 8, 2.5, 0, Math.PI * 2);
    ctx.arc(cx + 7, cy - 8, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // nose
    ctx.fillStyle = "#C44A2A";
    ctx.beginPath();
    ctx.arc(cx, cy - 2, 2, 0, Math.PI * 2);
    ctx.fill();

    // hoodie pocket
    ctx.strokeStyle = "#C44A2A";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy + 18);
    ctx.lineTo(cx + 12, cy + 18);
    ctx.stroke();

    // feet
    ctx.fillStyle = ORANGE;
    this.ellipse(cx - 12, cy + 40, 10, 5);
    this.ellipse(cx + 12, cy + 40, 10, 5);
  }

  private ellipse(x: number, y: number, rx: number, ry: number): void {
    const { ctx } = this;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  private roundRect(x: number, y: number, w: number, h: number, r: number): void {
    const { ctx } = this;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}
