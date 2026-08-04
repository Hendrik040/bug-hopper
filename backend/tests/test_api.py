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
async def test_health(client):
    response = await client.get("/api/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert "version" in payload


@pytest.mark.asyncio
async def test_config_returns_grid_settings(client):
    response = await client.get("/api/config")
    assert response.status_code == 200
    payload = response.json()
    assert payload["grid_size"] == 20
    assert payload["cell_size"] == 20
    assert payload["tick_ms"] == 150
