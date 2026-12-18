import axios from 'axios'

// All the Axios setup lives here so pages only call small helper functions.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  timeout: 8000,
})

export const getDoctors = () => api.get('/doctors').then((res) => res.data)
export const getDoctor = (id) => api.get(`/doctors/${id}`).then((res) => res.data)

export const getAppointments = () => api.get('/appointments').then((res) => res.data)
export const getAppointment = (id) => api.get(`/appointments/${id}`).then((res) => res.data)
export const createAppointment = (data) => api.post('/appointments', data).then((res) => res.data)
export const updateAppointment = (id, data) => api.put(`/appointments/${id}`, data).then((res) => res.data)
export const deleteAppointment = (id) => api.delete(`/appointments/${id}`)

// Turns an Axios error into a message a normal person can read
export const errorMessage = (err) =>
  err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED'
    ? 'Cannot reach the server. Is json-server running on port 3001?'
    : err.response?.status === 404
      ? 'We could not find what you asked for.'
      : 'Something went wrong. Please try again.'
