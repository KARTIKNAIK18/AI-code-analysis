import React from 'react'
import { BarChart, Code, Clock, AlertTriangle } from 'lucide-react'

const MetricsGrid = ({ metrics }) => {
  if (!metrics) {
    return (
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: 'var(--space-4)'
      }}>
        {['Lines of Code', 'Issues Found', 'Quality Score', 'Analysis Time'].map((label, i) => (
          <div key={i} style={{
            background: 'var(--sonar-gray-100)',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-sm)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--sonar-gray-400)', marginBottom: '4px' }}>--</div>
            <div style={{ fontSize: '13px', color: 'var(--sonar-gray-600)' }}>{label}</div>
          </div>
        ))}
      </div>
    )
  }

  const metricItems = [
    {
      icon: Code,
      label: 'Lines of Code',
      value: metrics.lines_of_code || 0,
      color: 'var(--sonar-blue-600)'
    },
    {
      icon: AlertTriangle,
      label: 'Issues Found',
      value: metrics.issues_count || 0,
      color: metrics.issues_count > 0 ? 'var(--sonar-error)' : 'var(--sonar-success)'
    },
    {
      icon: BarChart,
      label: 'Quality Score',
      value: `${metrics.quality_score || metrics.metrics?.quality_score || 0}%`,
      color: (metrics.quality_score || metrics.metrics?.quality_score) >= 80 ? 'var(--sonar-success)' : 
             (metrics.quality_score || metrics.metrics?.quality_score) >= 60 ? 'var(--sonar-warning)' : 'var(--sonar-error)'
    },
    {
      icon: Clock,
      label: 'Analysis Time',
      value: `${(metrics.analysis_time || 0).toFixed(2)}s`,
      color: 'var(--sonar-blue-600)'
    }
  ]

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: 'var(--space-4)'
    }}>
      {metricItems.map((metric, index) => {
        const IconComponent = metric.icon
        return (
          <div key={index} style={{
            background: 'var(--sonar-bg-main)',
            border: '1px solid var(--sonar-gray-200)',
            padding: 'var(--space-4)',
            borderRadius: 'var(--radius-sm)',
            textAlign: 'center',
            transition: 'box-shadow 0.15s ease'
          }} className="metrics-card">
            <div style={{ 
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '8px'
            }}>
              <IconComponent size={18} color={metric.color} />
            </div>
            <div style={{ 
              fontSize: '20px', 
              fontWeight: 'bold',
              color: metric.color,
              marginBottom: '4px'
            }}>
              {metric.value}
            </div>
            <div style={{ 
              fontSize: '13px',
              color: 'var(--sonar-gray-600)'
            }}>
              {metric.label}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MetricsGrid