import React, { useState } from 'react'
import { ChevronDown, ChevronRight, AlertCircle, AlertTriangle, Info, CheckCircle } from 'lucide-react'

const IssuesList = ({ issues }) => {
  const [expandedCategories, setExpandedCategories] = useState({})
  const [expandedIssues, setExpandedIssues] = useState({})

  if (!issues || issues.length === 0) {
    return (
      <div style={{ 
        textAlign: 'center', 
        padding: 'var(--space-8) 0',
        background: 'var(--sonar-bg-main)',
        border: '1px solid var(--sonar-gray-200)',
        borderRadius: 'var(--radius)',
        padding: 'var(--space-6)'
      }}>
        <CheckCircle 
          size={40} 
          color="var(--sonar-success)" 
          style={{ margin: '0 auto var(--space-3)' }}
        />
        <h3 style={{ 
          fontSize: '16px', 
          fontWeight: '600', 
          color: 'var(--sonar-gray-900)', 
          marginBottom: 'var(--space-2)'
        }}>
          No Issues Found
        </h3>
        <p style={{ color: 'var(--sonar-gray-600)', fontSize: '14px' }}>
          Your code looks good! Consider the AI suggestions above for further improvements.
        </p>
      </div>
    )
  }

  // Group issues by category
  const groupedIssues = issues.reduce((groups, issue) => {
    const category = issue.category || issue.type || 'general'
    if (!groups[category]) {
      groups[category] = []
    }
    groups[category].push(issue)
    return groups
  }, {})

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }))
  }

  const toggleIssue = (issueIndex) => {
    setExpandedIssues(prev => ({
      ...prev,
      [issueIndex]: !prev[issueIndex]
    }))
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'error': AlertCircle,
      'warning': AlertTriangle,
      'convention': Info,
      'refactor': Info,
      'general': Info,
      'syntax': AlertCircle,
      'style': Info,
      'performance': AlertTriangle
    }
    return icons[category.toLowerCase()] || Info
  }

  const getSeverityIcon = (severity) => {
    const icons = {
      'error': AlertCircle,
      'warning': AlertTriangle,
      'convention': Info,
      'info': Info
    }
    return icons[severity?.toLowerCase()] || AlertTriangle
  }

  const getSeverityColor = (severity, issue = {}) => {
    // Check for critical syntax/language errors
    const isCriticalError = issue.message?.toLowerCase().includes('syntax error') || 
                           issue.message?.toLowerCase().includes('appears to be') ||
                           issue.message?.toLowerCase().includes('language') ||
                           issue.message?.toLowerCase().includes('mismatched')
    
    if (isCriticalError) {
      return { 
        bg: 'linear-gradient(90deg, rgba(217, 45, 32, 0.08) 0%, transparent 100%)', 
        text: 'var(--sonar-error)', 
        border: '#ffccc7',
        leftBorder: '4px solid var(--sonar-error)'
      }
    }
    
    // SonarQube-style colors
    const colors = {
      'error': { bg: '#fff2f0', text: 'var(--sonar-error)', border: '#ffccc7', leftBorder: '3px solid var(--sonar-error)' },
      'warning': { bg: '#fff7e6', text: 'var(--sonar-warning)', border: '#ffe7ba', leftBorder: '3px solid var(--sonar-warning)' },
      'convention': { bg: 'var(--sonar-blue-50)', text: 'var(--sonar-blue-700)', border: 'var(--sonar-blue-200)', leftBorder: '3px solid var(--sonar-blue-500)' },
      'info': { bg: 'var(--sonar-gray-50)', text: 'var(--sonar-gray-700)', border: 'var(--sonar-gray-300)', leftBorder: '3px solid var(--sonar-gray-500)' }
    }
    return colors[severity?.toLowerCase()] || colors.warning
  }

  const formatCategoryName = (category) => {
    return category.charAt(0).toUpperCase() + category.slice(1).replace(/[-_]/g, ' ')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <h3 style={{ 
        fontSize: '16px',
        fontWeight: '600',
        color: 'var(--sonar-gray-900)',
        marginBottom: 'var(--space-3)'
      }}>Issues Found</h3>
      
      {Object.entries(groupedIssues).map(([category, categoryIssues]) => {
        const CategoryIcon = getCategoryIcon(category)
        const isExpanded = expandedCategories[category]
        
        return (
          <div key={category} style={{ 
            border: '1px solid var(--sonar-gray-200)', 
            borderRadius: 'var(--radius-sm)',
            overflow: 'hidden'
          }}>
            <button
              onClick={() => toggleCategory(category)}
              style={{
                width: '100%',
                padding: 'var(--space-3) var(--space-4)',
                background: 'var(--sonar-gray-50)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                border: 'none',
                cursor: 'pointer',
                transition: 'background-color 0.15s ease',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                <CategoryIcon size={18} color="var(--sonar-gray-700)" />
                <span style={{ fontWeight: '500', color: 'var(--sonar-gray-900)' }}>
                  {formatCategoryName(category)}
                </span>
                <span style={{ 
                  background: 'var(--sonar-blue-600)',
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '500'
                }}>
                  {categoryIssues.length}
                </span>
              </div>
              {isExpanded ? (
                <ChevronDown size={16} color="var(--sonar-gray-600)" />
              ) : (
                <ChevronRight size={16} color="var(--sonar-gray-600)" />
              )}
            </button>
            
            {isExpanded && (
              <div style={{ 
                borderTop: '1px solid var(--sonar-gray-200)',
                background: 'var(--sonar-bg-main)'
              }}>
                {categoryIssues.map((issue, index) => {
                  const issueKey = `${category}-${index}`
                  const isIssueExpanded = expandedIssues[issueKey]
                  const SeverityIcon = getSeverityIcon(issue.severity || issue.type)
                  const severity = issue.severity || issue.type || 'warning'
                  const location = issue.line ? `Line ${issue.line}${issue.column ? `:${issue.column}` : ''}` : ''
                  const severityStyle = getSeverityColor(severity, issue)
                  
                  return (
                    <div key={issueKey} style={{
                      borderBottom: index < categoryIssues.length - 1 ? '1px solid var(--sonar-gray-200)' : 'none',
                      borderLeft: severityStyle.leftBorder,
                      background: severityStyle.bg,
                      borderRadius: '4px',
                      margin: '2px 0',
                      overflow: 'hidden'
                    }}>
                      <button
                        onClick={() => toggleIssue(issueKey)}
                        style={{
                          width: '100%',
                          padding: 'var(--space-3) var(--space-4)',
                          background: 'var(--sonar-bg-main)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          border: 'none',
                          cursor: 'pointer',
                          transition: 'background-color 0.15s ease',
                          textAlign: 'left'
                        }}
                      >
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: 'var(--space-3)',
                          flex: 1
                        }}>
                          <span style={{ 
                            padding: '2px 6px',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '12px',
                            fontWeight: '500',
                            background: severityStyle.bg,
                            color: severityStyle.text,
                            border: `1px solid ${severityStyle.border}`
                          }}>
                            {severity.toUpperCase()}
                          </span>
                          <span style={{ 
                            fontWeight: '500',
                            color: 'var(--sonar-gray-900)',
                            flex: 1
                          }}>
                            {issue.message || issue.description || 'No description'}
                          </span>
                          {location && (
                            <span style={{ 
                              fontSize: '12px',
                              color: 'var(--sonar-gray-600)',
                              fontFamily: 'var(--font-mono)'
                            }}>
                              {location}
                            </span>
                          )}
                        </div>
                        {isIssueExpanded ? (
                          <ChevronDown size={16} color="var(--sonar-gray-600)" />
                        ) : (
                          <ChevronRight size={16} color="var(--sonar-gray-600)" />
                        )}
                      </button>
                      
                      {isIssueExpanded && (issue.explanation || issue.suggestion || issue.example) && (
                        <div style={{
                          padding: '0 var(--space-4) var(--space-4)',
                          background: 'var(--sonar-gray-50)',
                          borderTop: '1px solid var(--sonar-gray-200)'
                        }}>
                          {issue.explanation && (
                            <div style={{ marginBottom: 'var(--space-3)', paddingTop: 'var(--space-3)' }}>
                              <p style={{ 
                                fontSize: '13px',
                                color: 'var(--sonar-gray-700)',
                                lineHeight: 1.5
                              }}>
                                {issue.explanation}
                              </p>
                            </div>
                          )}
                          {issue.suggestion && (
                            <div style={{ marginBottom: 'var(--space-3)' }}>
                              <p style={{ 
                                fontSize: '13px',
                                fontWeight: '500',
                                color: 'var(--sonar-gray-900)',
                                marginBottom: '4px'
                              }}>
                                Suggestion:
                              </p>
                              <p style={{ 
                                fontSize: '13px',
                                color: 'var(--sonar-gray-700)'
                              }}>
                                {issue.suggestion}
                              </p>
                            </div>
                          )}
                          {issue.example && (
                            <div>
                              <p style={{ 
                                fontSize: '13px',
                                fontWeight: '500',
                                color: 'var(--sonar-gray-900)',
                                marginBottom: '8px'
                              }}>
                                Example:
                              </p>
                              <pre style={{ 
                                background: 'var(--sonar-gray-900)',
                                color: 'var(--sonar-gray-100)',
                                padding: 'var(--space-3)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: '12px',
                                overflowX: 'auto',
                                fontFamily: 'var(--font-mono)'
                              }}>
                                {issue.example}
                              </pre>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default IssuesList