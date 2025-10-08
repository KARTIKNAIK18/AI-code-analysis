import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js'
import { Bar, Doughnut, Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
)

const ChartsVisualization = ({ analysisData }) => {
  if (!analysisData) return null

  // Issues by severity chart
  const getIssuesBySeverity = () => {
    const severityCount = { error: 0, warning: 0, info: 0, convention: 0 }
    
    analysisData.issues?.forEach(issue => {
      const severity = issue.severity || issue.type || 'warning'
      if (severityCount.hasOwnProperty(severity.toLowerCase())) {
        severityCount[severity.toLowerCase()]++
      } else {
        severityCount.warning++
      }
    })

    return {
      labels: ['Errors', 'Warnings', 'Info', 'Convention'],
      datasets: [{
        data: [severityCount.error, severityCount.warning, severityCount.info, severityCount.convention],
        backgroundColor: [
          'var(--sonar-error)',
          'var(--sonar-warning)', 
          'var(--sonar-info)',
          'var(--sonar-success)'
        ],
        borderColor: [
          'var(--sonar-error)',
          'var(--sonar-warning)',
          'var(--sonar-info)', 
          'var(--sonar-success)'
        ],
        borderWidth: 2
      }]
    }
  }

  // Issues by category chart
  const getIssuesByCategory = () => {
    const categoryCount = {}
    
    analysisData.issues?.forEach(issue => {
      const category = issue.category || issue.type || 'general'
      categoryCount[category] = (categoryCount[category] || 0) + 1
    })

    const categories = Object.keys(categoryCount).slice(0, 6) // Top 6 categories
    const counts = categories.map(cat => categoryCount[cat])

    return {
      labels: categories.map(cat => cat.charAt(0).toUpperCase() + cat.slice(1)),
      datasets: [{
        label: 'Issues by Category',
        data: counts,
        backgroundColor: 'rgba(0, 115, 230, 0.6)',
        borderColor: 'var(--sonar-blue-600)',
        borderWidth: 1
      }]
    }
  }

  // Quality trend (mock data for demonstration)
  const getQualityTrend = () => {
    const currentScore = analysisData.quality_score || 0
    
    // Generate mock historical data
    const mockData = []
    for (let i = 6; i >= 0; i--) {
      const variation = (Math.random() - 0.5) * 10
      mockData.push(Math.max(0, Math.min(100, currentScore + variation)))
    }
    mockData[mockData.length - 1] = currentScore // Current score

    return {
      labels: ['6 runs ago', '5 runs ago', '4 runs ago', '3 runs ago', '2 runs ago', '1 run ago', 'Current'],
      datasets: [{
        label: 'Quality Score',
        data: mockData,
        borderColor: 'var(--sonar-blue-600)',
        backgroundColor: 'rgba(0, 115, 230, 0.1)',
        tension: 0.4,
        fill: true
      }]
    }
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            family: 'var(--font-family)',
            size: 12
          }
        }
      },
      title: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'var(--sonar-gray-200)'
        },
        ticks: {
          font: {
            family: 'var(--font-family)',
            size: 11
          },
          color: 'var(--sonar-gray-600)'
        }
      },
      x: {
        grid: {
          color: 'var(--sonar-gray-200)'
        },
        ticks: {
          font: {
            family: 'var(--font-family)',
            size: 11
          },
          color: 'var(--sonar-gray-600)'
        }
      }
    }
  }

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          font: {
            family: 'var(--font-family)',
            size: 12
          },
          padding: 15
        }
      }
    }
  }

  return (
    <div className="sonar-card">
      <div className="card-header">
        <h2 className="card-title">
          📊 Code Analysis Insights
        </h2>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'var(--space-6)',
        marginBottom: 'var(--space-6)'
      }}>
        {/* Issues by Severity Doughnut Chart */}
        <div style={{
          background: 'var(--sonar-bg-main)',
          border: '1px solid var(--sonar-gray-200)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-4)'
        }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: '600',
            color: 'var(--sonar-gray-900)',
            marginBottom: 'var(--space-3)',
            textAlign: 'center'
          }}>
            Issues by Severity
          </h3>
          <div style={{ height: '200px' }}>
            <Doughnut data={getIssuesBySeverity()} options={doughnutOptions} />
          </div>
        </div>

        {/* Quality Trend Line Chart */}
        <div style={{
          background: 'var(--sonar-bg-main)',
          border: '1px solid var(--sonar-gray-200)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-4)'
        }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: '600',
            color: 'var(--sonar-gray-900)',
            marginBottom: 'var(--space-3)',
            textAlign: 'center'
          }}>
            Quality Score Trend
          </h3>
          <div style={{ height: '200px' }}>
            <Line data={getQualityTrend()} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* Issues by Category Bar Chart */}
      {analysisData.issues && analysisData.issues.length > 0 && (
        <div style={{
          background: 'var(--sonar-bg-main)',
          border: '1px solid var(--sonar-gray-200)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-4)'
        }}>
          <h3 style={{
            fontSize: '14px',
            fontWeight: '600',
            color: 'var(--sonar-gray-900)',
            marginBottom: 'var(--space-3)',
            textAlign: 'center'
          }}>
            Issues by Category
          </h3>
          <div style={{ height: '250px' }}>
            <Bar data={getIssuesByCategory()} options={chartOptions} />
          </div>
        </div>
      )}

      {/* Code Metrics Overview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
        gap: 'var(--space-4)',
        marginTop: 'var(--space-6)'
      }}>
        <div style={{
          background: 'var(--sonar-gray-50)',
          border: '1px solid var(--sonar-gray-200)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-3)',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: 'var(--sonar-blue-600)',
            marginBottom: '4px'
          }}>
            {analysisData.lines_of_code || 0}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--sonar-gray-600)' }}>
            Lines of Code
          </div>
        </div>

        <div style={{
          background: 'var(--sonar-gray-50)',
          border: '1px solid var(--sonar-gray-200)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-3)',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: analysisData.issues_count > 0 ? 'var(--sonar-error)' : 'var(--sonar-success)',
            marginBottom: '4px'
          }}>
            {analysisData.issues_count || 0}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--sonar-gray-600)' }}>
            Total Issues
          </div>
        </div>

        <div style={{
          background: 'var(--sonar-gray-50)',
          border: '1px solid var(--sonar-gray-200)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-3)',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: (analysisData.quality_score >= 80) ? 'var(--sonar-success)' : 
                   (analysisData.quality_score >= 60) ? 'var(--sonar-warning)' : 'var(--sonar-error)',
            marginBottom: '4px'
          }}>
            {Math.round(analysisData.quality_score || 0)}%
          </div>
          <div style={{ fontSize: '12px', color: 'var(--sonar-gray-600)' }}>
            Quality Score
          </div>
        </div>

        <div style={{
          background: 'var(--sonar-gray-50)',
          border: '1px solid var(--sonar-gray-200)',
          borderRadius: 'var(--radius)',
          padding: 'var(--space-3)',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '20px',
            fontWeight: 'bold',
            color: 'var(--sonar-blue-600)',
            marginBottom: '4px'
          }}>
            {(analysisData.analysis_time || 0).toFixed(2)}s
          </div>
          <div style={{ fontSize: '12px', color: 'var(--sonar-gray-600)' }}>
            Analysis Time
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChartsVisualization