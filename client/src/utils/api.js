async function request(path, options = {}) {
  let res;
  try {
    res = await fetch(`/api${path}`, {
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Cannot reach the server. Check your connection.');
  }
  const data = await res.json().catch(() => ({}));

  // a logged-in admin whose session ended: tell the admin area to sign out
  if (res.status === 401 && !path.startsWith('/auth/')) {
    window.dispatchEvent(new Event('grolane:unauthorized'));
  }
  if (!res.ok) {
    const err = new Error(data.message || 'Request failed');
    err.status = res.status;
    throw err;
  }
  return data;
}

const qs = (params = {}) => {
  const p = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => { if (v !== '' && v != null) p.set(k, v); });
  const s = p.toString();
  return s ? `?${s}` : '';
};

export const api = {
  // public
  createEnquiry: (body) => request('/enquiries', { method: 'POST', body: JSON.stringify(body) }),
  trackEnquiry: (body) => request('/enquiries/track', { method: 'POST', body: JSON.stringify(body) }),
  getProjects: () => request('/projects'),

  // admin
  login: (email, password) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request('/auth/me'),
  stats: () => request('/enquiries/stats'),
  listEnquiries: (params) => request(`/enquiries${qs(params)}`),
  updateEnquiry: (id, body) => request(`/enquiries/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  addQuotation: (id, body) => request(`/enquiries/${id}/quotations`, { method: 'POST', body: JSON.stringify(body) }),
  updateQuotation: (id, qid, body) => request(`/enquiries/${id}/quotations/${qid}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteQuotation: (id, qid) => request(`/enquiries/${id}/quotations/${qid}`, { method: 'DELETE' }),
  exportCsvUrl: (params) => `/api/enquiries/export/csv${qs(params)}`,

  
};







// async function request(path, options = {}) {
//   const res = await fetch(`/api${path}`, {
//     credentials: 'include',
//     headers: { 'Content-Type': 'application/json' },
//     ...options,
//   });
//   const data = await res.json().catch(() => ({}));
//   if (!res.ok) throw new Error(data.message || 'Request failed');
//   return data;
// }

// export const api = {
//   createEnquiry: (body) => request('/enquiries', { method: 'POST', body: JSON.stringify(body) }),
//   trackEnquiry: (body) => request('/enquiries/track', { method: 'POST', body: JSON.stringify(body) }),
//   getProjects: () => request('/projects'),
// };
