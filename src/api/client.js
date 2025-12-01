const API_BASE_URL =
  import.meta.env.VITE_API_URL?.replace(/\/$/, "") || "http://localhost:4000";

const buildHeaders = (token, extraHeaders) => {
  const headers = {
    "Content-Type": "application/json",
    ...extraHeaders,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

const handleResponse = async (response) => {
  const text = await response.text();
  let payload = null;
  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      payload = text;
    }
  }

  if (!response.ok) {
    const message =
      typeof payload === "string"
        ? payload
        : payload?.message || `Request failed (${response.status})`;
    throw new Error(message);
  }

  return payload;
};

export const apiClient = {
  get: (path, { token, headers } = {}) =>
    fetch(`${API_BASE_URL}${path}`, {
      method: "GET",
      headers: buildHeaders(token, headers),
      credentials: "include",
    }).then(handleResponse),

  post: (path, data, { token, headers } = {}) =>
    fetch(`${API_BASE_URL}${path}`, {
      method: "POST",
      headers: buildHeaders(token, headers),
      body: JSON.stringify(data),
      credentials: "include",
    }).then(handleResponse),

  put: (path, data, { token, headers } = {}) =>
    fetch(`${API_BASE_URL}${path}`, {
      method: "PUT",
      headers: buildHeaders(token, headers),
      body: JSON.stringify(data),
      credentials: "include",
    }).then(handleResponse),

  delete: (path, { token, headers } = {}) =>
    fetch(`${API_BASE_URL}${path}`, {
      method: "DELETE",
      headers: buildHeaders(token, headers),
      credentials: "include",
    }).then(handleResponse),
};

export const api = {
  listEvents: () => apiClient.get("/api/events"),
  getEvent: (id) => apiClient.get(`/api/events/${id}`),
  registerForEvent: (id, payload) =>
    apiClient.post(`/api/events/${id}/register`, payload),
  adminLogin: (payload) => apiClient.post("/api/admin/login", payload),
  createEvent: (payload, token) =>
    apiClient.post("/api/admin/events", payload, { token }),
  updateEvent: (id, payload, token) =>
    apiClient.put(`/api/admin/events/${id}`, payload, { token }),
  deleteEvent: (id, token) =>
    apiClient.delete(`/api/admin/events/${id}`, { token }),
  getRegistrations: (id, token) =>
    apiClient.get(`/api/admin/events/${id}/registrations`, { token }),
};


