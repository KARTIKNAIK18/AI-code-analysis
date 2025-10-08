import React, { useState } from 'react'
import { Play, FileText, Settings, Loader2 } from 'lucide-react'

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

function main() {
    var data = [1, 2, 3, 4, 5];
    var avg = calculateAverage(data);
    console.log("Average: " + avg);
}

main();`,
  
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

double calculateAverage(std::vector<int> numbers) {
    int total = 0;
    for (int i = 0; i < numbers.size(); i++) {
        total += numbers[i];
    }
    return (double) total / numbers.size();
}

int main() {
    std::vector<int> data = {1, 2, 3, 4, 5};
    double avg = calculateAverage(data);
    std::cout << "Average: " << avg << std::endl;
    return 0;
}`
}

const CodeInput = ({ onAnalyze, isLoading, error }) => {
  const [formData, setFormData] = useState({
    language: '',
    code: '',
    useExternalTools: false,
    includeSuggestions: true
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.language || !formData.code.trim()) {
      return
    }
    onAnalyze({
      language: formData.language,
      code: formData.code,
      use_external_tools: formData.useExternalTools,
      include_suggestions: formData.includeSuggestions
    })
  }

  const loadDemoCode = () => {
    if (formData.language && DEMO_CODE[formData.language]) {
      setFormData(prev => ({
        ...prev,
        code: DEMO_CODE[formData.language]
      }))
    }
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="sonar-card">
      <div className="card-header">
        <h2 className="card-title">
          <FileText size={20} />
          Code Analysis
        </h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">
            Programming Language
          </label>
          <select
            value={formData.language}
            onChange={(e) => handleInputChange('language', e.target.value)}
            className="form-select"
            required
          >
            <option value="">Select a language...</option>
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>
        </div>

        <div className="analysis-options">
          <div className="options-header">
            <Settings size={16} />
            <span>Analysis Options</span>
          </div>
          <div className="checkbox-list">
            <div className="checkbox-item">
              <input
                type="checkbox"
                id="external-tools"
                checked={formData.useExternalTools}
                onChange={(e) => handleInputChange('useExternalTools', e.target.checked)}
              />
              <label htmlFor="external-tools">Use External Tools</label>
            </div>
            <div className="checkbox-item">
              <input
                type="checkbox"
                id="ai-suggestions"
                checked={formData.includeSuggestions}
                onChange={(e) => handleInputChange('includeSuggestions', e.target.checked)}
              />
              <label htmlFor="ai-suggestions">AI Suggestions</label>
            </div>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">
            Source Code
          </label>
          <textarea
            value={formData.code}
            onChange={(e) => handleInputChange('code', e.target.value)}
            placeholder="Paste your code here for analysis..."
            className="form-textarea"
            required
          />
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="button-group">
          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary flex-1"
          >
            {isLoading ? (
              <div className="loading-spinner" />
            ) : (
              <Play size={16} />
            )}
            <span>{isLoading ? 'Analyzing...' : 'Analyze Code'}</span>
          </button>
          
          <button
            type="button"
            onClick={loadDemoCode}
            className="btn btn-secondary"
            disabled={!formData.language}
          >
            <FileText size={16} />
            <span>Demo</span>
          </button>
        </div>
      </form>
    </div>
  )
}

export default CodeInput