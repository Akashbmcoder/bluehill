import { adminClient } from './client';

export const adminApi = {
  getDashboardOverview: () => adminClient.get('/dashboard/overview'),
  getHomeSettings: () => adminClient.get('/settings/home'),
  updateHomeSettings: (payload) => adminClient.put('/settings/home', payload),
  uploadImage: (formData) =>
    adminClient.post('/uploads/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }),
  list: (endpoint, params = {}) => adminClient.get(endpoint, { params }),
  create: (endpoint, payload) => adminClient.post(endpoint, payload),
  update: (endpoint, id, payload) => adminClient.put(`${endpoint}/${id}`, payload),
  remove: (endpoint, id) => adminClient.delete(`${endpoint}/${id}`)
};
