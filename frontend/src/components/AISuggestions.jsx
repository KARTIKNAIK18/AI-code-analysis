import React from 'react'
import { Brain, Lightbulb } from 'lucide-react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism'

const AISuggestions = ({ suggestions }) => {
  if (!suggestions || suggestions.length === 0) {
    return null
  }

  return (
    <div style={{
      background: 'var(--sonar-blue-600)',
      color: 'white',
      padding: 'var(--space-6)',
      borderRadius: 'var(--radius)',
      boxShadow: 'var(--shadow-md)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-2)',
        marginBottom: 'var(--space-4)'
      }}>
        <Brain size={20} />
        <h3 style={{ fontSize: '16px', fontWeight: '600' }}>AI Suggestions</h3>
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {suggestions.map((suggestion, index) => (
          <div key={index} style={{
            background: 'rgba(255, 255, 255, 0.15)',
            borderRadius: 'var(--radius)',
            padding: 'var(--space-4)'
          }}>
            <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
              <Lightbulb size={18} style={{ marginTop: '4px', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <h4 style={{ 
                  fontWeight: '500', 
                  marginBottom: 'var(--space-2)' 
                }}>
                  {suggestion.title || 'Code Improvement'}
                </h4>
                <p style={{ 
                  fontSize: '13px', 
                  opacity: 0.9, 
                  marginBottom: 'var(--space-3)' 
                }}>
                  {suggestion.description || suggestion.suggestion || 'AI-generated suggestion'}
                </p>
                {(suggestion.code || suggestion.improved_code) && (
                  <div style={{
                    background: 'rgba(0, 0, 0, 0.25)',
                    borderRadius: 'var(--radius-sm)',
                    padding: 'var(--space-3)',
                    overflowX: 'auto'
                  }}>
                    <SyntaxHighlighter
                      language="python"
                      style={tomorrow}
                      customStyle={{
                        background: 'transparent',
                        padding: 0,
                        margin: 0,
                        fontSize: '13px',
                        fontFamily: 'var(--font-mono)'
                      }}
                    >
                      {suggestion.code || suggestion.improved_code}
                    </SyntaxHighlighter>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AISuggestions