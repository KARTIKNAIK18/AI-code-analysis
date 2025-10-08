import React, { useState } from 'react'
import { Bug, ChevronDown, ChevronUp } from 'lucide-react'

const DebugPanel = ({ analysisData, error, isLoading }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const debugInfo = {
    timestamp: new Date().toISOString(),
    isLoading,
    error,
    hasData: !!analysisData,
    dataKeys: analysisData ? Object.keys(analysisData) : [],
    suggestionsCount: analysisData?.suggestions?.length || 0,
    issuesCount: analysisData?.issues?.length || 0,
    qualityScore: analysisData?.quality_score,
    rawData: analysisData ? JSON.stringify(analysisData, null, 2) : null
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: 'var(--sonar-gray-900)',
      color: 'var(--sonar-gray-100)',
      borderRadius: 'var(--radius)',
      boxShadow: 'var(--shadow-lg)',
      zIndex: 1000,
      maxWidth: isExpanded ? '400px' : '200px',
      transition: 'all 0.3s ease'
    }}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          width: '100%',
          padding: 'var(--space-3)',
          background: 'transparent',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '14px',
          fontWeight: '500'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Bug size={16} />
          Debug Info
        </div>
        {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {isExpanded && (
        <div style={{
          padding: '0 var(--space-3) var(--space-3)',
          borderTop: '1px solid var(--sonar-gray-700)',
          fontSize: '12px',
          fontFamily: 'var(--font-mono)'
        }}>
          <div style={{ marginBottom: 'var(--space-2)' }}>
            <strong>Status:</strong> {isLoading ? '🔄 Loading' : error ? '❌ Error' : debugInfo.hasData ? '✅ Data' : '⏳ Ready'}
          </div>
          
          {error && (
            <div style={{ marginBottom: 'var(--space-2)', color: '#ff6b6b' }}>
              <strong>Error:</strong> {error}
            </div>
          )}
          
          {debugInfo.hasData && (
            <>
              <div style={{ marginBottom: 'var(--space-2)' }}>
                <strong>Data Keys:</strong> {debugInfo.dataKeys.join(', ')}
              </div>
              <div style={{ marginBottom: 'var(--space-2)' }}>
                <strong>Suggestions:</strong> {debugInfo.suggestionsCount}
              </div>
              <div style={{ marginBottom: 'var(--space-2)' }}>
                <strong>Issues:</strong> {debugInfo.issuesCount}
              </div>
              <div style={{ marginBottom: 'var(--space-2)' }}>
                <strong>Quality:</strong> {debugInfo.qualityScore}%
              </div>
            </>
          )}
          
          <div style={{ marginBottom: 'var(--space-2)' }}>
            <strong>Time:</strong> {new Date().toLocaleTimeString()}
          </div>
          
          {debugInfo.rawData && (
            <details style={{ marginTop: 'var(--space-2)' }}>
              <summary style={{ cursor: 'pointer', marginBottom: 'var(--space-2)' }}>
                Raw Data
              </summary>
              <pre style={{
                background: 'var(--sonar-gray-800)',
                padding: 'var(--space-2)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'auto',
                maxHeight: '200px',
                fontSize: '10px'
              }}>
                {debugInfo.rawData}
              </pre>
            </details>
          )}
        </div>
      )}
    </div>
  )
}

export default DebugPanel