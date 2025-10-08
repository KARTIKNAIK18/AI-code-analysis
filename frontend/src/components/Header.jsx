import React from 'react'
import { Brain, Code, Sparkles } from 'lucide-react'

const Header = ({ onClearResults, hasResults }) => {
  return (
    <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Code size={32} className="text-indigo-600" />
                <Brain size={16} className="absolute -top-1 -right-1 text-indigo-500" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                SonarCode AI
              </h1>
              <p className="text-sm text-gray-600">Intelligent code analysis with modern insights</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-3 py-1.5 rounded-full text-sm font-medium">
              <Sparkles size={14} />
              <span>AI-Powered</span>
            </div>
            
            {hasResults && (
              <button 
                onClick={onClearResults}
                className="btn btn-secondary text-sm"
                title="Clear analysis results"
              >
                Clear Results
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header