import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.database import Base, get_db
from app.main import app

# BD en memoria solo para tests
TEST_DATABASE_URL = "sqlite:///./test_predictapp.db"
engine_test = create_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine_test)

def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

@pytest.fixture(scope="session", autouse=True)
def setup_db():
    Base.metadata.create_all(bind=engine_test)
    yield
    Base.metadata.drop_all(bind=engine_test)
    import os
    if os.path.exists("./test_predictapp.db"):
        os.remove("./test_predictapp.db")

@pytest.fixture
def client():
    return TestClient(app)

@pytest.fixture
def registered_user(client):
    """Crea un usuario de prueba y retorna sus credenciales."""
    payload = {
        "name": "Test User",
        "email": "test@predictapp.com",
        "password": "test1234",
        "role": "Administrador"
    }
    client.post("/auth/register", json=payload)
    return payload

@pytest.fixture
def auth_headers(client, registered_user):
    """Retorna headers con token JWT válido."""
    resp = client.post("/auth/login", json={
        "email": registered_user["email"],
        "password": registered_user["password"]
    })
    token = resp.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}
