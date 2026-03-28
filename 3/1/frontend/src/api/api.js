import axios from 'axios'

const BASE_URL = '/api/recipes/'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const recipeApi = {
  /** GET /api/recipes/?type=...&search=... */
  getAll: (params = {}) => api.get('', { params }).then((r) => r.data),

  /** GET /api/recipes/:id/ */
  getOne: (id) => api.get(`${id}/`).then((r) => r.data),

  /** POST /api/recipes/ */
  create: (data) => api.post('', data).then((r) => r.data),

  /** PUT /api/recipes/:id/ */
  update: (id, data) => api.put(`${id}/`, data).then((r) => r.data),

  /** DELETE /api/recipes/:id/ */
  remove: (id) => api.delete(`${id}/`).then((r) => r.data),

  /** GET /api/recipes/types/ */
  getTypes: () => api.get('types/').then((r) => r.data),

  /** GET /api/recipes/stats/ */
  getStats: () => api.get('stats/').then((r) => r.data),
}
