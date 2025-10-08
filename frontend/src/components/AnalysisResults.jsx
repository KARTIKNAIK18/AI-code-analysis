import React from 'react'
import { BarChart3, Brain, CheckCircle, Loader2 } from 'lucide-react'
import QualityScore from './QualityScore'
import AISuggestions from './AISuggestions'
import MetricsGrid from './MetricsDisplay'
import IssuesList from './IssuesList'
import ChartsVisualization from './ChartsVisualization'

const AnalysisResults = ({ data, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="sonar-card">
        <div className="card-header">
          <h2 className="card-title">
            <BarChart3 size={20} />
            Analysis Results
          </h2>
        </div>
        
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <div className="loading-spinner" style={{ width: '32px', height: '32px', margin: '0 auto 16px' }} />
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: 'var(--sonar-gray-900)' }}>
            Analyzing Your Code
          </h3>
          <p style={{ color: 'var(--sonar-gray-600)' }}>
            Running comprehensive analysis with AI suggestions...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    // Check if it's a language validation error
    const isLanguageError = error.includes('appears to be') || error.includes('language') || error.includes('selected')
    
    return (
      <div className="sonar-card">
        <div className="card-header">
          <h2 className="card-title">
            <BarChart3 size={20} />
            Analysis Results
          </h2>
        </div>
        
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <div style={{
            width: '48px',
            height: '48px',
            margin: '0 auto 16px',
            borderRadius: '50%',
            background: isLanguageError ? 'var(--sonar-warning)' : 'var(--sonar-error)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '24px'
          }}>
            ⚠
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: isLanguageError ? 'var(--sonar-warning)' : 'var(--sonar-error)' }}>
            {isLanguageError ? 'Language Mismatch Detected' : 'Analysis Failed'}
          </h3>
          <p style={{ color: 'var(--sonar-gray-600)', marginBottom: '16px' }}>
            {error}
          </p>
          <p style={{ color: 'var(--sonar-gray-500)', fontSize: '13px' }}>
            {isLanguageError 
              ? 'Please select the correct programming language from the dropdown above'
              : 'Please check your code syntax and try again'
            }
          </p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="sonar-card">
        <div className="card-header">
          <h2 className="card-title">
            <BarChart3 size={20} />
            Analysis Results
          </h2>
        </div>
        
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <Brain size={48} color="var(--sonar-gray-400)" style={{ margin: '0 auto 16px', display: 'block' }} />
          <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px', color: 'var(--sonar-gray-900)' }}>
            Ready for AI-Powered Analysis
          </h3>
          <p style={{ color: 'var(--sonar-gray-600)' }}>
            Submit your code to get comprehensive feedback with intelligent suggestions
          </p>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <div className="sonar-card">
        <div className="card-header">
          <h2 className="card-title">
            <BarChart3 size={20} />
            Analysis Results
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <QualityScore score={data.quality_score || 0} />
          
          {data.suggestions && data.suggestions.length > 0 && (
            <AISuggestions suggestions={data.suggestions} />
          )}
          
          <ChartsVisualization analysisData={data} />
          
          <MetricsGrid metrics={data} />
          
          <IssuesList issues={data.issues || []} />
        </div>
      </div>
    </div>
  )
}

export default AnalysisResults