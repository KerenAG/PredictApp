"""Pruebas básicas del módulo de proyectos."""

PROJECT_PAYLOAD = {
    "name": "Sistema PredictApp",
    "description": "Plataforma de gestión",
    "manager": "Keren Guilamo",
    "progress": 72.0,
    "status": "En desarrollo",
    "risk": "Medio"
}

def test_list_projects_empty(client):
    resp = client.get("/projects/")
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)

def test_dashboard_stats(client):
    resp = client.get("/projects/dashboard")
    assert resp.status_code == 200
    data = resp.json()
    assert "total_projects" in data
    assert "active_projects" in data
    assert "risks_detected" in data

def test_predictive_analysis(client):
    resp = client.get("/projects/predictive")
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)

def test_create_project_requires_auth(client):
    resp = client.post("/projects/", json=PROJECT_PAYLOAD)
    assert resp.status_code == 401

def test_create_project(client, auth_headers):
    resp = client.post("/projects/", json=PROJECT_PAYLOAD, headers=auth_headers)
    assert resp.status_code == 201
    data = resp.json()
    assert data["name"] == PROJECT_PAYLOAD["name"]
    assert data["progress"] == PROJECT_PAYLOAD["progress"]
    assert data["risk"] == PROJECT_PAYLOAD["risk"]
    return data["id"]

def test_get_project_by_id(client, auth_headers):
    # Crear primero
    create_resp = client.post("/projects/", json=PROJECT_PAYLOAD, headers=auth_headers)
    pid = create_resp.json()["id"]
    # Obtener
    resp = client.get(f"/projects/{pid}")
    assert resp.status_code == 200
    assert resp.json()["id"] == pid

def test_get_project_not_found(client):
    resp = client.get("/projects/99999")
    assert resp.status_code == 404

def test_update_project(client, auth_headers):
    create_resp = client.post("/projects/", json=PROJECT_PAYLOAD, headers=auth_headers)
    pid = create_resp.json()["id"]
    resp = client.put(f"/projects/{pid}", json={"progress": 90.0, "status": "Completado"}, headers=auth_headers)
    assert resp.status_code == 200
    assert resp.json()["progress"] == 90.0
    assert resp.json()["status"] == "Completado"

def test_delete_project(client, auth_headers):
    create_resp = client.post("/projects/", json=PROJECT_PAYLOAD, headers=auth_headers)
    pid = create_resp.json()["id"]
    resp = client.delete(f"/projects/{pid}", headers=auth_headers)
    assert resp.status_code == 200
    # Verificar que ya no existe
    get_resp = client.get(f"/projects/{pid}")
    assert get_resp.status_code == 404
