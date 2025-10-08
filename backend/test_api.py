#!/usr/bin/env python3
"""
Test script to verify backend API is working correctly
"""
import requests
import json
import time

BASE_URL = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"Health Check: {response.status_code}")
        print(f"Response: {response.json()}")
        return response.status_code == 200
    except Exception as e:
        print(f"Health check failed: {e}")
        return False

def test_analysis():
    """Test analysis endpoint with different code samples"""
    
    test_cases = [
        {
            "name": "Python Code with Issues",
            "language": "python",
            "code": """def calculate_average(numbers):
    total = 0
    for i in range(len(numbers)):
        total += numbers[i]
    return total / len(numbers)

data = [1, 2, 3, 4, 5]
avg = calculate_average(data)
print("Average:", avg)
""",
            "get_suggestions": True
        },
        {
            "name": "JavaScript Code",
            "language": "javascript", 
            "code": """function calculateAverage(numbers) {
    var total = 0;
    for (var i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total / numbers.length;
}

var data = [1, 2, 3, 4, 5];
var avg = calculateAverage(data);
console.log("Average: " + avg);
""",
            "get_suggestions": True
        }
    ]
    
    for i, test_case in enumerate(test_cases, 1):
        print(f"\n--- Test {i}: {test_case['name']} ---")
        
        try:
            # Add timestamp to prevent caching
            params = {"_t": int(time.time() * 1000)}
            
            response = requests.post(
                f"{BASE_URL}/analyze",
                json=test_case,
                params=params,
                timeout=30
            )
            
            print(f"Status: {response.status_code}")
            
            if response.status_code == 200:
                result = response.json()
                print(f"Language: {result['language']}")
                print(f"Lines of Code: {result['lines_of_code']}")
                print(f"Issues Count: {result['issues_count']}")
                print(f"Quality Score: {result['quality_score']}%")
                print(f"Suggestions: {len(result.get('suggestions', []))}")
                print(f"Analysis Time: {result['analysis_time']:.2f}s")
                
                # Print suggestions
                if result.get('suggestions'):
                    print("\nSuggestions:")
                    for j, suggestion in enumerate(result['suggestions'][:3], 1):
                        print(f"  {j}. {suggestion['title']}: {suggestion['description']}")
                
                # Print first few issues
                if result.get('issues'):
                    print(f"\nFirst 3 Issues:")
                    for j, issue in enumerate(result['issues'][:3], 1):
                        print(f"  {j}. {issue.get('message', 'No message')} (Line: {issue.get('line', 'N/A')})")
            else:
                print(f"Error: {response.text}")
                
        except Exception as e:
            print(f"Test failed: {e}")

if __name__ == "__main__":
    print("🧪 Testing AI Code Analysis Backend")
    print("=" * 50)
    
    # Test health first
    if test_health():
        print("\n✅ Health check passed")
        test_analysis()
    else:
        print("\n❌ Health check failed - make sure backend is running")
        print("Start backend with: python -m uvicorn app.main:app --reload")