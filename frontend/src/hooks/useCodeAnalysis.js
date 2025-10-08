import { useState, useCallback, useEffect } from 'react'
import { codeAnalysisApi } from '../services/api'

export const useCodeAnalysis = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [apiStatus, setApiStatus] = useState('checking')

  // Check API health
  const checkApiHealth = useCallback(async () => {
    try {
      await codeAnalysisApi.checkHealth()
      setApiStatus('online')
    } catch (error) {
      setApiStatus('offline')
    }
  }, [])

  // Analyze code
  const analyzeCode = useCallback(async (analysisRequest) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await codeAnalysisApi.analyzeCode(analysisRequest)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Get AI suggestions
  const getSuggestions = useCallback(async (suggestionRequest) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await codeAnalysisApi.getSuggestions(suggestionRequest)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Validate code
  const validateCode = useCallback(async (validationRequest) => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await codeAnalysisApi.validateCode(validationRequest)
      return result
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Check API health on mount and periodically
  useEffect(() => {
    checkApiHealth()
    
    const interval = setInterval(checkApiHealth, 30000) // Check every 30 seconds
    
    return () => clearInterval(interval)
  }, [checkApiHealth])

  return {
    isLoading,
    error,
    apiStatus,
    analyzeCode,
    getSuggestions,
    validateCode,
    checkApiHealth
  }
}