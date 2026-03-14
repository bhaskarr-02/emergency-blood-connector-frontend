import api from './api'

export const requestService = {
  getOpen: () => api.get('/requests/open').then(r => r.data),
  search: (params) => api.get('/requests/search', { params }).then(r => r.data),
  create: (data) => api.post('/requests', data).then(r => r.data),
  getById: (id) => api.get(`/requests/${id}`).then(r => r.data),
  getMy: () => api.get('/requests/my').then(r => r.data),
  updateStatus: (id, status) => api.patch(`/requests/${id}/status`, { status }).then(r => r.data),
  getAll: () => api.get('/requests').then(r => r.data),
  delete: (id) => api.delete(`/requests/${id}`).then(r => r.data),
}
