/**
 * Task API service – all HTTP calls to the backend in one place.
 * Uses the Vite dev proxy so no absolute URL is needed.
 */
const BASE = '/tasks';

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

export async function fetchTasks(filter) {
  const params = filter !== 'all' ? `?completed=${filter === 'completed'}` : '';
  const res = await fetch(`${BASE}${params}`);
  return handleResponse(res);
}

export async function createTask(title) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });
  return handleResponse(res);
}

export async function updateTask(id, updates) {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
  return handleResponse(res);
}

export async function deleteTask(id) {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' });
  return handleResponse(res);
}
