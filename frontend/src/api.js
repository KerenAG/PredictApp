/**
 * Cliente HTTP centralizado para comunicarse con la API de PredictApp.
 * Todos los componentes importan desde aquí, no llaman a fetch directamente.
 */
const BASE_URL = "http://localhost:8000";

function getToken() {
  return localStorage.getItem("token");
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  const data = await res.json();
  if (!res.ok) throw { status: res.status, detail: data.detail || "Error desconocido" };
  return data;
}

export const authApi = {
  register: (body) => request("/auth/register", { method: "POST", body: JSON.stringify(body) }),
  login: (body) => request("/auth/login", { method: "POST", body: JSON.stringify(body) }),
  me: () => request("/auth/me"),
};

export const projectsApi = {
  list: () => request("/projects/"),
  get: (id) => request(`/projects/${id}`),
  create: (body) => request("/projects/", { method: "POST", body: JSON.stringify(body) }),
  update: (id, body) => request(`/projects/${id}`, { method: "PUT", body: JSON.stringify(body) }),
  delete: (id) => request(`/projects/${id}`, { method: "DELETE" }),
  dashboard: () => request("/projects/dashboard"),
  predictive: () => request("/projects/predictive"),
};
