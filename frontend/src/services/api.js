import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add Authorization header with token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Athletes endpoints
export const getAthletes = (page = 1, limit = 10) => 
  api.get('/athletes', { params: { page, limit } })

export const getAthleteById = (id) => 
  api.get(`/athletes/${id}`)

export const createAthlete = (data) => 
  api.post('/athletes', data)

export const updateAthlete = (id, data) => 
  api.put(`/athletes/${id}`, data)

export const deleteAthlete = (id) => 
  api.delete(`/athletes/${id}`)

// Sessions endpoints
export const getSessions = (athleteId, page = 1, limit = 10) => 
  api.get(`/sessions/athlete/${athleteId}`, { params: { page, limit } })

export const createSession = (data) => 
  api.post('/sessions', data)

export const updateSession = (id, data) => 
  api.put(`/sessions/${id}`, data)

export const deleteSession = (id) => 
  api.delete(`/sessions/${id}`)

// Analytics endpoints - FIXED to match backend routes
export const getWeeklyAnalytics = (athleteId) => 
  api.get(`/analytics/athlete/${athleteId}/weekly`)

export const getMonthlyAnalytics = (athleteId) => 
  api.get(`/analytics/athlete/${athleteId}/monthly`)

export const getProgressAnalytics = (athleteId) => 
  api.get(`/analytics/athlete/${athleteId}/progress`)

export const getSystemOverview = () => 
  api.get('/analytics/system/overview')

// Recommendations endpoints
export const getRecommendations = (athleteId) => 
  api.get(`/recommendations/${athleteId}`)

export default api
