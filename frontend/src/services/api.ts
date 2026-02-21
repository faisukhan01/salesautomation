import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8001/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const leadsAPI = {
  getAll: () => api.get('/leads'),
  getOne: (id: number) => api.get(`/leads/${id}`),
  create: (data: any) => api.post('/leads', data),
  update: (id: number, data: any) => api.put(`/leads/${id}`, data),
  delete: (id: number) => api.delete(`/leads/${id}`),
}

export const campaignsAPI = {
  getAll: () => api.get('/campaigns'),
  getOne: (id: number) => api.get(`/campaigns/${id}`),
  create: (data: any) => api.post('/campaigns', data),
  update: (id: number, data: any) => api.put(`/campaigns/${id}`, data),
  delete: (id: number) => api.delete(`/campaigns/${id}`),
}

export const emailsAPI = {
  generate: (data: any) => api.post('/emails/generate', data),
  generateSubject: (data: any) => api.post('/emails/generate-subject', data),
  send: (data: any) => api.post('/emails/send', data),
}

export const analyticsAPI = {
  getDashboard: () => api.get('/analytics/dashboard'),
}

export const authAPI = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { username: email, password }),
  register: (data: any) => api.post('/auth/register', data),
}

export default api
