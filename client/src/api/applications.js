const BASE = '/api/applications';

async function request(url, options) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (response.status === 204) return null;
  const body = await response.json().catch(() => null);
  if (!response.ok || body === null) {
    const error = new Error(body?.message || 'Cannot reach the server');
    error.fields = body?.errors;
    throw error;
  }
  return body;
}

export const listApplications = (filters, signal) =>
  request(`${BASE}?${new URLSearchParams(filters)}`, { signal });
export const getStats = (signal) => request(`${BASE}/stats`, { signal });
export const createApplication = (data) =>
  request(BASE, { method: 'POST', body: JSON.stringify(data) });
export const updateApplication = (id, data) =>
  request(`${BASE}/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteApplication = (id) => request(`${BASE}/${id}`, { method: 'DELETE' });
