import pytest
from httpx import ASGITransport, AsyncClient

from app.main import app
from app.store import score_store


@pytest.fixture(autouse=True)
def clear_scores():
    score_store._entries.clear()
    yield
    score_store._entries.clear()


@pytest.fixture
async def client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


@pytest.mark.asyncio
async def test_submit_and_list_scores(client):
    response = await client.post(
        "/api/scores",
        json={"player": "Alice", "score": 10},
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["saved"] is True

    list_response = await client.get("/api/scores")
    assert list_response.status_code == 200
    scores = list_response.json()
    assert len(scores) == 1
    assert scores[0]["player"] == "Alice"


@pytest.mark.asyncio
async def test_rejects_empty_player_name(client):
    response = await client.post(
        "/api/scores",
        json={"player": "", "score": 5},
    )
    assert response.status_code == 422
