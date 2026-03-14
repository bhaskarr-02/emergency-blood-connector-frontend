import api from './api'

export const donorService = {
  search: (params) => api.get('/donors/search', { params }).then(r => r.data),
  register: (data) => api.post('/donors/register', data).then(r => r.data),
  getMe: () => api.get('/donors/me').then(r => r.data),
  getById: (id) => api.get(`/donors/${id}`).then(r => r.data),
  update: (id, data) => api.put(`/donors/${id}`, data).then(r => r.data),
  getAll: () => api.get('/donors').then(r => r.data),
  delete: (id) => api.delete(`/donors/${id}`).then(r => r.data),
}
