import React from 'react'
import { Code, AlertTriangle, BarChart3, Target } from 'lucide-react'

const MetricsGrid = ({ metrics }) => {
  if (!metrics) {
    return (
      <div className="text-center py-4 text-gray-500">
        No metrics available
      </div>
    )
  }

  const metricItems = [
    {
      key: 'lines_of_code',
      label: 'Lines of Code',
      value: metrics.lines_of_code || 0,
      icon: Code,
      color: 'text-blue-600'
    },
    {
      key: 'complexity',
      label: 'Complexity',
      value: metrics.complexity || 0,
      icon: BarChart3,
      color: 'text-purple-600'
    },
    {
      key: 'issues_found',
      label: 'Issues Found',
      value: metrics.issues_found || 0,
      icon: AlertTriangle,
      color: 'text-red-600'
    },
    {
      key: 'code_quality_score',
      label: 'Quality Score',
      value: Math.round(metrics.code_quality_score || 0),
      icon: Target,
      color: 'text-green-600'
    }
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {metricItems.map((metric) => {
        const IconComponent = metric.icon
        return (
          <div key={metric.key} className="bg-gray-50 p-4 rounded-lg text-center">
            <div className="flex justify-center mb-2">
              <IconComponent className={`h-6 w-6 ${metric.color}`} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {metric.value}
            </div>
            <div className="text-xs text-gray-600">
              {metric.label}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default MetricsGrid