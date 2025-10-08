import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const QualityScore = ({ score }) => {
  const getScoreIcon = (score) => {
    if (score >= 80) return <TrendingUp size={24} />
    if (score >= 60) return <Minus size={24} />
    return <TrendingDown size={24} />
  }

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    if (score >= 40) return 'Fair'
    return 'Needs Improvement'
  }

  // SonarQube-style colors
  const getScoreColor = () => {
    if (score >= 80) return 'var(--sonar-success)'
    if (score >= 60) return 'var(--sonar-warning)'
    return 'var(--sonar-error)'
  }

  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br opacity-20">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse"></div>
      </div>
      
      <div 
        className="relative z-10 p-6 text-white"
        style={{
          background: `linear-gradient(135deg, ${getScoreColor()} 0%, ${getScoreColor()}dd 100%)`,
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-4xl font-bold mb-2 animate-pulse">
              {Math.round(score)}%
            </div>
            <div className="text-lg opacity-90 mb-1">
              Code Quality Score
            </div>
            <div className="text-sm opacity-80 font-medium">
              {getScoreLabel(score)}
            </div>
          </div>
          <div className="opacity-80 transform hover:scale-110 transition-transform duration-200">
            {getScoreIcon(score)}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4 bg-white/20 rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-white/80 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${score}%` }}
          ></div>
        </div>
      </div>
    </div>
  )
}

export default QualityScore