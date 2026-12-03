async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  createEnquiry: (body) => request('/enquiries', { method: 'POST', body: JSON.stringify(body) }),
  trackEnquiry: (body) => request('/enquiries/track', { method: 'POST', body: JSON.stringify(body) }),
  getProjects: () => request('/projects'),
};
