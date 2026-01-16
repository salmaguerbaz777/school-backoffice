// ==========================
// main.js — API FUNCTIONS ONLY
// ==========================
const API_URL = "http://localhost:3000";

// GET data from endpoint
async function apiGet(endpoint) {
  const response = await fetch(`${API_URL}/${endpoint}`);
  return await response.json();
}

// POST new data
async function apiPost(endpoint, data) {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return await response.json();
}

// DELETE data
async function apiDelete(endpoint, id) {
  await fetch(`${API_URL}/${endpoint}/${id}`, { method: "DELETE" });
}
