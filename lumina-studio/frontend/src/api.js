// Petite couche d'abstraction autour de fetch pour parler à l'API locale.
const BASE_URL = "/api";

function authHeaders() {
  const token = localStorage.getItem("lumina_admin_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function handle(res) {
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || "Une erreur est survenue.");
  }
  return data;
}

export const api = {
  get: (path) => fetch(`${BASE_URL}${path}`, { headers: { ...authHeaders() } }).then(handle),

  post: (path, body, withAuth = false) =>
    fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(withAuth ? authHeaders() : {})
      },
      body: JSON.stringify(body)
    }).then(handle),

  put: (path, body) =>
    fetch(`${BASE_URL}${path}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(body)
    }).then(handle),

  patch: (path, body) =>
    fetch(`${BASE_URL}${path}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify(body)
    }).then(handle),

  del: (path) =>
    fetch(`${BASE_URL}${path}`, { method: "DELETE", headers: { ...authHeaders() } }).then(handle),

  upload: (file) => {
    const formData = new FormData();
    formData.append("image", file);
    return fetch(`${BASE_URL}/upload`, {
      method: "POST",
      headers: { ...authHeaders() },
      body: formData
    }).then(handle);
  }
};

export default api;
