import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Athlete endpoints
export const athleteAPI = {
  getAll: (page = 1, limit = 10) => 
    api.get('/athletes', { params: { page, limit } }),
  getById: (id) => 
    api.get(`/athletes/${id}`),
  create: (data) => 
    api.post('/athletes', data),
  update: (id, data) => 
    api.put(`/athletes/${id}`, data),
  delete: (id) => 
    api.delete(`/athletes/${id}`)
};

// Session endpoints
export const sessionAPI = {
  create: (data) => 
    api.post('/sessions', data),
  getAll: (page = 1, limit = 20) => 
    api.get('/sessions', { params: { page, limit } }),
  getByAthlete: (athleteId, page = 1, limit = 20) => 
    api.get(`/sessions/athlete/${athleteId}`, { params: { page, limit } }),
  update: (id, data) => 
    api.put(`/sessions/${id}`, data),
  delete: (id) => 
    api.delete(`/sessions/${id}`)
};

// Analytics endpoints
export const analyticsAPI = {
  getWeekly: (athleteId) => 
    api.get(`/analytics/athlete/${athleteId}/weekly`),
  getMonthly: (athleteId) => 
    api.get(`/analytics/athlete/${athleteId}/monthly`),
  getProgress: (athleteId) => 
    api.get(`/analytics/athlete/${athleteId}/progress`),
  getSystemOverview: () => 
    api.get('/analytics/system/overview')
};

// Recommendations endpoints
export const recommendationAPI = {
  getForAthlete: (athleteId) => 
    api.get(`/recommendations/${athleteId}`)
};

export default api;
