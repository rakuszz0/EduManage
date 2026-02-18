const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080";

async function request(path, { method = "GET", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `HTTP ${res.status}`);
  }
  const ct = res.headers.get("content-type") || "";
  if (ct.includes("application/json")) {
    return res.json();
  }
  return res.text();
}

export const api = {
  auth: {
    login: (username, password) =>
      request("/api/auth/login", { method: "POST", body: { username, password } }),
    register: (payload) =>
      request("/api/auth/register", { method: "POST", body: payload }),
    me: (token) => request("/api/auth/me", { token }),
  },
  performance: {
    list: ({ teacher_id, year, month } = {}) => {
      const params = new URLSearchParams();
      if (teacher_id) params.append("teacher_id", teacher_id);
      if (year) params.append("year", year);
      if (month) params.append("month", month);
      const qs = params.toString();
      return request(`/api/performance/${qs ? "?" + qs : ""}`);
    },
  },
  payroll: {
    list: ({ teacher_id, year, month } = {}) => {
      const params = new URLSearchParams();
      if (teacher_id) params.append("teacher_id", teacher_id);
      if (year) params.append("year", year);
      if (month) params.append("month", month);
      const qs = params.toString();
      return request(`/api/payroll/${qs ? "?" + qs : ""}`);
    },
  },
};

export default api;
