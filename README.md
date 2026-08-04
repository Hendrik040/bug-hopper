# Snake Game (Buggy Edition 🐛)

A small Snake game with a **Python/FastAPI** backend and a **TypeScript/Vite** frontend.

## Setup

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload
```

Runs at http://localhost:8000

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs at http://localhost:5173

## How to Play

- **Arrow keys** to move the snake
- Eat the red food to grow and score points
- Don't hit the walls or yourself
- **Space** to restart after game over
- Enter your name and save your score to the leaderboard

## Project Structure

```
backend/
  main.py          — FastAPI server (scores + config)
frontend/
  src/
    main.ts        — entry point, input handling, game loop
    game.ts        — snake logic
    renderer.ts    — canvas drawing
    api.ts         — backend communication
    types.ts       — shared types
```
