function getAuthHeader() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function isNetworkError(err) {
  return err?.message === 'Failed to fetch' || err?.name === 'TypeError' || err?.code === 'ECONNREFUSED';
}

export async function api(path, options = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(),
        ...options.headers,
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
  } catch (err) {
    if (isNetworkError(err)) {
      throw new Error('Cannot connect to server. Make sure the backend is running (e.g. npm run dev in the backend folder).');
    }
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export function getSlots() {
  return api('/slots');
}

export function addSlots(slots) {
  return api('/slots', { method: 'POST', body: slots });
}

export function deleteSlot(id) {
  return api(`/slots/${id}`, { method: 'DELETE' });
}
