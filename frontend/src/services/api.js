import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control': 'no-cache',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  }
)

export const codeAnalysisApi = {
  // Health check
  checkHealth: async () => {
    try {
      const response = await api.get('/health')
      return response.data
    } catch (error) {
      throw new Error('API health check failed')
    }
  },

  // Analyze code - Updated for new backend structure
  analyzeCode: async (analysisRequest) => {
    try {
      // Transform request to match new backend schema
      const payload = {
        language: analysisRequest.language,
        code: analysisRequest.code,
        get_suggestions: analysisRequest.include_suggestions !== false
      }
      
      console.log('Sending analysis request:', payload)
      
      // Add timestamp to prevent caching
      const response = await api.post('/analyze', payload, {
        params: { 
          _t: new Date().getTime() 
        }
      })
      
      // Transform response to match frontend expectations
      const data = response.data
      console.log('Received analysis response:', data)
      
      return {
        language: data.language,
        lines_of_code: data.lines_of_code,
        issues_count: data.issues_count,
        quality_score: data.quality_score,
        analysis_time: data.analysis_time,
        metrics: {
          lines_of_code: data.lines_of_code,
          issues_count: data.issues_count,
          quality_score: data.quality_score,
          analysis_time: data.analysis_time
        },
        issues: data.issues || [],
        suggestions: data.suggestions || [], // Changed from ai_suggestions to suggestions
        ai_suggestions: data.suggestions || [] // Keep for backwards compatibility
      }
    } catch (error) {
      if (error.response?.data?.detail) {
        throw new Error(error.response.data.detail)
      } else if (error.response?.status === 422) {
        throw new Error('Invalid request format')
      } else if (error.code === 'ECONNREFUSED') {
        throw new Error('Cannot connect to analysis server. Please ensure the backend is running.')
      } else {
        throw new Error('Analysis failed. Please try again.')
      }
    }
  },

  // Get supported languages
  getLanguages: async () => {
    try {
      const response = await api.get('/languages')
      return response.data
    } catch (error) {
      throw new Error('Failed to get supported languages')
    }
  }
}

export default api