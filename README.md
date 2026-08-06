# Bug Hopper

Learn **where to look** when debugging — as an orange hoodie rabbit.

You get a **symptom**, inspect **code in each room**, hop across the warren map, and **Catch** when you think you’ve found the buggy module.

> Dual-world MVP: warren map + code panel. Challenge content is the intentional bugs from the old Snake demo.

## How to play

1. Read the **symptom** (what’s going wrong).
2. Open each room’s code with **arrow keys / WASD**.
3. Form a hypothesis: which file owns that behavior?
4. Press **Enter / Space / E** (or **Catch bug here**) in that room.
5. Wrong room → a narrowing hint. Right room → bug caught. Clear all four.

## Quick start

### Backend (leaderboard — optional for solo play)

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API: http://localhost:8000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App: http://localhost:5173

Optional: copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE`.

## Docker

```bash
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend: http://localhost:8000

## Architecture

```mermaid
flowchart LR
  Map["Warren map (rabbit)"] --> Hopper["BugHopper state"]
  Code["Code panel"] --> Hopper
  Hopper --> Challenge["Challenge JSON-like data"]
  Hopper -->|scores| API["FastAPI leaderboard"]
```

| Piece | Role |
| --- | --- |
| `frontend/src/bugHopper.ts` | Hunt state: room, active bug, catch / hints |
| `frontend/src/challenges/` | Rooms, symptoms, snippets, correct module |
| `frontend/src/renderer.ts` | Map + orange hoodie rabbit |
| `backend/app/store.py` | In-memory hopper board (still has demo bugs!) |

## Learning goal

Train the reflex: **symptom → likely module → verify**. The rabbit is the coach’s costume; the skill is narrowing search.
