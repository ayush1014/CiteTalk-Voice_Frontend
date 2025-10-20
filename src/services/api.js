import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const chatAPI = {
  sendMessage: async (query, sessionId) => {
    const response = await api.post('/chat', { query, session_id: sessionId })
    return response.data
  },
  
  getHistory: async (sessionId, limit = 50) => {
    const response = await api.get(`/history/${sessionId}`, { params: { limit } })
    return response.data
  },
}

// Simli API for real-time avatar
export const videoAPI = {
  createSimliSession: async (roomName = null, instructions = null) => {
    const response = await api.post('/simli/session', {
      room_name: roomName,
      instructions: instructions
    })
    return response.data
  },
  
  simliSpeak: async (sessionId, text) => {
    const response = await api.post('/simli/speak', {
      session_id: sessionId,
      text: text
    })
    return response.data
  },
  
  stopSimliSession: async (sessionId) => {
    const response = await api.post('/simli/stop', {
      session_id: sessionId
    })
    return response.data
  },
}

export const documentAPI = {
  ingest: async (texts, metadatas = []) => {
    const response = await api.post('/ingest', { texts, metadatas })
    return response.data
  },
}

export const sessionAPI = {
  createNew: async () => {
    const response = await api.post('/session/new')
    return response.data
  },
}

export default api
