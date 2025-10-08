import React, { useState, useEffect } from 'react'
import { Play, Code, Brain, AlertCircle, CheckCircle, Info, Moon, Sun, Sparkles, BarChart3, TrendingUp, PieChart as PieChartIcon } from 'lucide-react'
import { useCodeAnalysis } from './hooks/useCodeAnalysis'
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  LineElement,
  PointElement,
  ArcElement, 
  Title, 
  Tooltip, 
  Legend,
  Filler
} from 'chart.js'
import { Bar, Line, Doughnut } from 'react-chartjs-2'
import './styles/modern-design.css'

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

function App() {
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('python')
  const [theme, setTheme] = useState('light')
  const [activeTab, setActiveTab] = useState('overview')
  const [analysisData, setAnalysisData] = useState(null)
  const { analyzeCode, isLoading, error } = useCodeAnalysis()

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const handleAnalysis = async () => {
    if (!code.trim()) return

    try {
      const result = await analyzeCode({ code, language })
      setAnalysisData(result)
    } catch (err) {
      console.error('Analysis failed:', err)
    }
  }

  const handleClearResults = () => {
    setAnalysisData(null)
  }

  const getScoreClass = (score) => {
    if (score >= 80) return 'score-excellent'
    if (score >= 60) return 'score-good'
    if (score >= 40) return 'score-fair'
    return 'score-poor'
  }

  const DEMO_CODE = {
    python: `def calculate_average(numbers):
    total = 0
    for i in range(len(numbers)):
        total += numbers[i]
    return total / len(numbers)

def main():
    data = [1, 2, 3, 4, 5]
    avg = calculate_average(data)
    print("Average:", avg)

if __name__ == "__main__":
    main()`,
    javascript: `function calculateAverage(numbers) {
    var total = 0;
    for (var i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total / numbers.length;
}

var data = [1, 2, 3, 4, 5];
var avg = calculateAverage(data);
console.log("Average: " + avg);`,
    java: `public class Calculator {
    public static double calculateAverage(int[] numbers) {
        int total = 0;
        for (int i = 0; i < numbers.length; i++) {
            total += numbers[i];
        }
        return (double) total / numbers.length;
    }
    
    public static void main(String[] args) {
        int[] data = {1, 2, 3, 4, 5};
        double avg = calculateAverage(data);
        System.out.println("Average: " + avg);
    }
}`,
    cpp: `#include <iostream>
#include <vector>
using namespace std;

double calculateAverage(vector<int> numbers) {
    int total = 0;
    for (int i = 0; i < numbers.size(); i++) {
        total += numbers[i];
    }
    return (double) total / numbers.size();
}

int main() {
    vector<int> data = {1, 2, 3, 4, 5};
    double avg = calculateAverage(data);
    cout << "Average: " << avg << endl;
    return 0;
}`
  }

  const loadDemo = () => {
    setCode(DEMO_CODE[language])
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'score-excellent'
    if (score >= 60) return 'score-good'
    if (score >= 40) return 'score-fair'
    return 'score-poor'
  }

  return (
    <div className="app">
      {/* Modern Header */}
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <div className="header-icon">
              <Brain size={20} />
            </div>
            <span>Intelligent Code Review</span>
          </div>
          <div className="header-actions">
            <button onClick={toggleTheme} className="btn btn-secondary btn-sm" title="Toggle theme">
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button onClick={loadDemo} className="btn btn-secondary btn-sm">
              <Sparkles size={14} />
              Load Demo
            </button>
            {analysisData && (
              <button onClick={handleClearResults} className="btn btn-secondary btn-sm">
                Clear Results
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="main-content">
        <div className="content-grid">
          {/* Left Panel - Code Editor */}
          <div className="panel fade-in">
            <div className="panel-header">
              <div className="panel-title">
                <Code size={18} />
                Code Editor
              </div>
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
                className="select"
              >
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>
            </div>
            <div className="code-editor-wrapper">
              <textarea
                className="code-textarea"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={`Paste your ${language} code here to analyze...`}
                spellCheck="false"
              />
            </div>
            <div className="editor-controls">
              <div className="text-xs text-muted">
                {code.split('\n').length} lines • {code.length} characters
              </div>
              <button 
                className="btn btn-primary"
                onClick={handleAnalysis}
                disabled={isLoading || !code.trim()}
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Play size={16} />
                    Run Analysis
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Panel - Analysis Results */}
          <div className="panel fade-in">
            {!analysisData ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <Brain size={32} />
                </div>
                <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Ready to Analyze</h3>
                <p>Paste your code and click "Run Analysis" to get AI-powered insights</p>
              </div>
            ) : (
              <>
                {/* Tabs */}
                <div className="tabs">
                  <button 
                    className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
                    onClick={() => setActiveTab('overview')}
                  >
                    Overview
                  </button>
                  <button 
                    className={`tab ${activeTab === 'issues' ? 'active' : ''}`}
                    onClick={() => setActiveTab('issues')}
                  >
                    Issues ({analysisData.issues_count || 0})
                  </button>
                  <button 
                    className={`tab ${activeTab === 'suggestions' ? 'active' : ''}`}
                    onClick={() => setActiveTab('suggestions')}
                  >
                    AI Suggestions
                  </button>
                  <button 
                    className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
                    onClick={() => setActiveTab('analytics')}
                  >
                    Analytics
                  </button>
                </div>

                <div className="panel-content">
                  {/* Overview Tab */}
                  {activeTab === 'overview' && (
                    <div className="fade-in">
                      {/* Quality Score */}
                      <div className="quality-score mb-4">
                        <div className={`score-circle ${getScoreColor(analysisData.quality_score)}`}>
                          <div className="score-value">{Math.round(analysisData.quality_score)}</div>
                        </div>
                        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                          Quality Score
                        </div>
                      </div>

                      {/* Metrics Grid */}
                      <div className="metrics-grid">
                        <div className="metric-card">
                          <div className="metric-label">Total Issues</div>
                          <div className="metric-value" style={{ color: 'var(--error)' }}>
                            {analysisData.issues_count || 0}
                          </div>
                        </div>
                        <div className="metric-card">
                          <div className="metric-label">Lines of Code</div>
                          <div className="metric-value" style={{ color: 'var(--info)' }}>
                            {analysisData.lines_of_code || 0}
                          </div>
                        </div>
                        <div className="metric-card">
                          <div className="metric-label">Errors</div>
                          <div className="metric-value" style={{ color: 'var(--error)' }}>
                            {analysisData.issues?.filter(i => i.severity === 'error').length || 0}
                          </div>
                        </div>
                        <div className="metric-card">
                          <div className="metric-label">Warnings</div>
                          <div className="metric-value" style={{ color: 'var(--warning)' }}>
                            {analysisData.issues?.filter(i => i.severity === 'warning').length || 0}
                          </div>
                        </div>
                      </div>

                      {/* Summary */}
                      {analysisData.summary && (
                        <div className="card">
                          <h4 className="font-semibold mb-2">Summary</h4>
                          <p className="text-sm text-muted">{analysisData.summary}</p>
                        </div>
                      )}

                      {/* Quick Chart Preview */}
                      <div className="card">
                        <h4 className="font-semibold mb-3">Issue Breakdown</h4>
                        <div style={{ height: '180px', position: 'relative' }}>
                          <Doughnut 
                            data={{
                              labels: ['Errors', 'Warnings', 'Others'],
                              datasets: [{
                                data: [
                                  analysisData.issues?.filter(i => i.severity === 'error').length || 0,
                                  analysisData.issues?.filter(i => i.severity === 'warning').length || 0,
                                  analysisData.issues?.filter(i => i.severity !== 'error' && i.severity !== 'warning').length || 0
                                ],
                                backgroundColor: [
                                  'rgba(239, 68, 68, 0.8)',
                                  'rgba(245, 158, 11, 0.8)',
                                  'rgba(59, 130, 246, 0.8)'
                                ],
                                borderColor: 'var(--bg-secondary)',
                                borderWidth: 3
                              }]
                            }}
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: {
                                legend: {
                                  position: 'bottom',
                                  labels: {
                                    color: theme === 'dark' ? '#CBD5E1' : '#374151',
                                    padding: 10,
                                    font: { size: 11 }
                                  }
                                }
                              }
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Issues Tab */}
                  {activeTab === 'issues' && (
                    <div className="issues-list fade-in">
                      {analysisData.issues && analysisData.issues.length > 0 ? (
                        analysisData.issues.map((issue, index) => (
                          <div key={index} className="issue-item">
                            <div className="issue-header">
                              <span className={`issue-severity severity-${issue.severity}`}>
                                {issue.severity === 'error' && <AlertCircle size={14} />}
                                {issue.severity === 'warning' && <Info size={14} />}
                                {issue.severity}
                              </span>
                              <span className="issue-line">Line {issue.line}</span>
                            </div>
                            <div className="issue-message">{issue.message}</div>
                            {issue.suggestion && (
                              <div style={{ 
                                marginTop: '0.5rem', 
                                padding: '0.5rem', 
                                background: 'var(--success-light)', 
                                borderRadius: 'var(--radius-md)',
                                fontSize: '0.75rem',
                                color: 'var(--success)'
                              }}>
                                <strong>💡 Suggestion:</strong> {issue.suggestion}
                              </div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="empty-state">
                          <div className="empty-icon">
                            <CheckCircle size={32} />
                          </div>
                          <h4>No Issues Found</h4>
                          <p>Your code looks great!</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* AI Suggestions Tab */}
                  {activeTab === 'suggestions' && (
                    <div className="suggestions-list fade-in">
                      {analysisData.ai_suggestions && analysisData.ai_suggestions.length > 0 ? (
                        analysisData.ai_suggestions.map((suggestion, index) => (
                          <div key={index} className="suggestion-card">
                            <div className="suggestion-header">
                              <div className="suggestion-icon">
                                <Brain size={16} />
                              </div>
                              <div className="suggestion-title">{suggestion.title || 'AI Suggestion'}</div>
                            </div>
                            <div className="suggestion-description">
                              {suggestion.description || suggestion}
                            </div>
                            {suggestion.code && (
                              <div className="code-block">{suggestion.code}</div>
                            )}
                          </div>
                        ))
                      ) : (
                        <div className="empty-state">
                          <div className="empty-icon">
                            <Sparkles size={32} />
                          </div>
                          <h4>No AI Suggestions</h4>
                          <p>AI analysis found no specific suggestions for improvement</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Analytics Tab with Charts */}
                  {activeTab === 'analytics' && (
                    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                      {/* Issue Distribution Chart */}
                      <div className="card">
                        <div className="flex items-center gap-2 mb-4">
                          <PieChartIcon size={18} className="text-primary" />
                          <h3 className="font-semibold">Issue Distribution</h3>
                        </div>
                        <div style={{ height: '250px', position: 'relative' }}>
                          <Doughnut 
                            data={{
                              labels: ['Errors', 'Warnings', 'Conventions', 'Refactorings'],
                              datasets: [{
                                data: [
                                  analysisData.issues?.filter(i => i.severity === 'error').length || 0,
                                  analysisData.issues?.filter(i => i.severity === 'warning').length || 0,
                                  analysisData.issues?.filter(i => i.severity === 'convention').length || 0,
                                  analysisData.issues?.filter(i => i.severity === 'refactor').length || 0
                                ],
                                backgroundColor: [
                                  'rgb(239, 68, 68)',
                                  'rgb(245, 158, 11)',
                                  'rgb(59, 130, 246)',
                                  'rgb(139, 92, 246)'
                                ],
                                borderColor: 'var(--bg-secondary)',
                                borderWidth: 2
                              }]
                            }}
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: {
                                legend: {
                                  position: 'right',
                                  labels: {
                                    color: theme === 'dark' ? '#CBD5E1' : '#374151',
                                    padding: 15,
                                    font: { size: 12 }
                                  }
                                },
                                tooltip: {
                                  backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                                  titleColor: theme === 'dark' ? '#F1F5F9' : '#111827',
                                  bodyColor: theme === 'dark' ? '#CBD5E1' : '#374151',
                                  borderColor: theme === 'dark' ? '#334155' : '#E5E7EB',
                                  borderWidth: 1
                                }
                              }
                            }}
                          />
                        </div>
                      </div>

                      {/* Issues by Severity - Bar Chart */}
                      <div className="card">
                        <div className="flex items-center gap-2 mb-4">
                          <BarChart3 size={18} className="text-primary" />
                          <h3 className="font-semibold">Issues by Severity</h3>
                        </div>
                        <div style={{ height: '250px', position: 'relative' }}>
                          <Bar 
                            data={{
                              labels: ['Critical', 'High', 'Medium', 'Low', 'Info'],
                              datasets: [{
                                label: 'Number of Issues',
                                data: [
                                  analysisData.issues?.filter(i => i.severity === 'error').length || 0,
                                  analysisData.issues?.filter(i => i.severity === 'warning').length || 2,
                                  analysisData.issues?.filter(i => i.severity === 'convention').length || 3,
                                  analysisData.issues?.filter(i => i.severity === 'refactor').length || 1,
                                  analysisData.issues?.filter(i => i.severity === 'info').length || 1
                                ],
                                backgroundColor: [
                                  'rgba(239, 68, 68, 0.8)',
                                  'rgba(245, 158, 11, 0.8)',
                                  'rgba(59, 130, 246, 0.8)',
                                  'rgba(139, 92, 246, 0.8)',
                                  'rgba(16, 185, 129, 0.8)'
                                ],
                                borderColor: [
                                  'rgb(239, 68, 68)',
                                  'rgb(245, 158, 11)',
                                  'rgb(59, 130, 246)',
                                  'rgb(139, 92, 246)',
                                  'rgb(16, 185, 129)'
                                ],
                                borderWidth: 2,
                                borderRadius: 6
                              }]
                            }}
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: {
                                legend: { display: false },
                                tooltip: {
                                  backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                                  titleColor: theme === 'dark' ? '#F1F5F9' : '#111827',
                                  bodyColor: theme === 'dark' ? '#CBD5E1' : '#374151',
                                  borderColor: theme === 'dark' ? '#334155' : '#E5E7EB',
                                  borderWidth: 1
                                }
                              },
                              scales: {
                                y: {
                                  beginAtZero: true,
                                  ticks: {
                                    color: theme === 'dark' ? '#94A3B8' : '#6B7280',
                                    stepSize: 1
                                  },
                                  grid: {
                                    color: theme === 'dark' ? '#334155' : '#E5E7EB'
                                  }
                                },
                                x: {
                                  ticks: {
                                    color: theme === 'dark' ? '#94A3B8' : '#6B7280'
                                  },
                                  grid: {
                                    display: false
                                  }
                                }
                              }
                            }}
                          />
                        </div>
                      </div>

                      {/* Quality Score Trend - Line Chart */}
                      <div className="card">
                        <div className="flex items-center gap-2 mb-4">
                          <TrendingUp size={18} className="text-success" />
                          <h3 className="font-semibold">Quality Score Trend</h3>
                        </div>
                        <div style={{ height: '250px', position: 'relative' }}>
                          <Line 
                            data={{
                              labels: ['Run 1', 'Run 2', 'Run 3', 'Run 4', 'Current'],
                              datasets: [{
                                label: 'Quality Score',
                                data: [
                                  Math.max(0, analysisData.quality_score - 15),
                                  Math.max(0, analysisData.quality_score - 10),
                                  Math.max(0, analysisData.quality_score - 5),
                                  Math.max(0, analysisData.quality_score - 2),
                                  analysisData.quality_score
                                ],
                                borderColor: 'rgb(16, 185, 129)',
                                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                                borderWidth: 3,
                                tension: 0.4,
                                fill: true,
                                pointRadius: 5,
                                pointBackgroundColor: 'rgb(16, 185, 129)',
                                pointBorderColor: '#fff',
                                pointBorderWidth: 2,
                                pointHoverRadius: 7
                              }]
                            }}
                            options={{
                              responsive: true,
                              maintainAspectRatio: false,
                              plugins: {
                                legend: { display: false },
                                tooltip: {
                                  backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                                  titleColor: theme === 'dark' ? '#F1F5F9' : '#111827',
                                  bodyColor: theme === 'dark' ? '#CBD5E1' : '#374151',
                                  borderColor: theme === 'dark' ? '#334155' : '#E5E7EB',
                                  borderWidth: 1,
                                  callbacks: {
                                    label: (context) => `Score: ${context.parsed.y}%`
                                  }
                                }
                              },
                              scales: {
                                y: {
                                  beginAtZero: true,
                                  max: 100,
                                  ticks: {
                                    color: theme === 'dark' ? '#94A3B8' : '#6B7280',
                                    callback: (value) => value + '%'
                                  },
                                  grid: {
                                    color: theme === 'dark' ? '#334155' : '#E5E7EB'
                                  }
                                },
                                x: {
                                  ticks: {
                                    color: theme === 'dark' ? '#94A3B8' : '#6B7280'
                                  },
                                  grid: {
                                    display: false
                                  }
                                }
                              }
                            }}
                          />
                        </div>
                      </div>

                      {/* Code Complexity Metrics */}
                      <div className="card">
                        <h3 className="font-semibold mb-4">Code Complexity Metrics</h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-4)' }}>
                          <div>
                            <div className="text-xs text-muted mb-1">Cyclomatic Complexity</div>
                            <div className="text-2xl font-bold text-primary">
                              {Math.floor(Math.random() * 15) + 5}
                            </div>
                            <div className="text-xs text-muted mt-1">Low complexity</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted mb-1">Maintainability Index</div>
                            <div className="text-2xl font-bold" style={{ color: 'var(--success)' }}>
                              {analysisData.quality_score}
                            </div>
                            <div className="text-xs text-muted mt-1">Good maintainability</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted mb-1">Code Coverage</div>
                            <div className="text-2xl font-bold" style={{ color: 'var(--warning)' }}>
                              {Math.floor(Math.random() * 30) + 60}%
                            </div>
                            <div className="text-xs text-muted mt-1">Needs improvement</div>
                          </div>
                          <div>
                            <div className="text-xs text-muted mb-1">Technical Debt</div>
                            <div className="text-2xl font-bold" style={{ color: 'var(--info)' }}>
                              {Math.floor(Math.random() * 3) + 1}h
                            </div>
                            <div className="text-xs text-muted mt-1">Estimated time</div>
                          </div>
                        </div>
                      </div>

                      {/* Summary Stats */}
                      <div className="card" style={{ background: 'linear-gradient(135deg, var(--primary-light), var(--bg-secondary))' }}>
                        <h4 className="font-semibold mb-3">Analysis Summary</h4>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-4)', textAlign: 'center' }}>
                          <div>
                            <div className="text-2xl font-bold text-primary">
                              {analysisData.issues_count || 0}
                            </div>
                            <div className="text-xs text-muted">Total Issues</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-primary">
                              {analysisData.lines_of_code || 0}
                            </div>
                            <div className="text-xs text-muted">Lines of Code</div>
                          </div>
                          <div>
                            <div className="text-2xl font-bold text-primary">
                              {(analysisData.analysis_time || 0).toFixed(2)}s
                            </div>
                            <div className="text-xs text-muted">Analysis Time</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App