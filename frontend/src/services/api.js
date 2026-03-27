import axios from 'axios'
import { getToken } from './auth'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8081/api'

const api = axios.create({ baseURL })

api.interceptors.request.use(config => {
  const t = getToken()
  if (t && config.headers) config.headers.Authorization = `Bearer ${t}`
  return config
})

export default api
