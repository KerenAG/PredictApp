"""Pruebas básicas del módulo de autenticación."""

def test_health_check(client):
    resp = client.get("/")
    assert resp.status_code == 200
    assert "PredictApp" in resp.json()["message"]

def test_auth_status(client):
    resp = client.get("/auth/status")
    assert resp.status_code == 200
    assert resp.json()["status"] == "ok"

def test_register_user(client):
    resp = client.post("/auth/register", json={
        "name": "Ana García",
        "email": "ana@predictapp.com",
        "password": "secure123",
        "role": "Project Manager"
    })
    assert resp.status_code == 201
    data = resp.json()
    assert data["email"] == "ana@predictapp.com"
    assert data["role"] == "Project Manager"
    assert "id" in data

def test_register_duplicate_email(client):
    payload = {"name": "X", "email": "dup@predictapp.com", "password": "123456"}
    client.post("/auth/register", json=payload)
    resp = client.post("/auth/register", json=payload)
    assert resp.status_code == 400
    assert "registrado" in resp.json()["detail"]

def test_login_success(client, registered_user):
    resp = client.post("/auth/login", json={
        "email": registered_user["email"],
        "password": registered_user["password"]
    })
    assert resp.status_code == 200
    data = resp.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["email"] == registered_user["email"]

def test_login_wrong_password(client, registered_user):
    resp = client.post("/auth/login", json={
        "email": registered_user["email"],
        "password": "wrongpassword"
    })
    assert resp.status_code == 401

def test_login_unknown_email(client):
    resp = client.post("/auth/login", json={
        "email": "noexiste@predictapp.com",
        "password": "abc"
    })
    assert resp.status_code == 401

def test_get_me(client, auth_headers):
    resp = client.get("/auth/me", headers=auth_headers)
    assert resp.status_code == 200
    assert "email" in resp.json()

def test_get_me_no_token(client):
    resp = client.get("/auth/me")
    assert resp.status_code == 401
