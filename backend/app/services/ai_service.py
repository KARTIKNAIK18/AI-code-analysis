import logging
import time
from typing import List
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
import torch

logger = logging.getLogger(__name__)

class CodeT5Service:
    def __init__(self):
        self.model = None
        self.tokenizer = None
        self.model_name = "Salesforce/CodeT5-small"
        self._load_model()
    
    def _load_model(self):
        """Load the CodeT5-small model for code analysis."""
        try:
            logger.info(f"Loading CodeT5 model: {self.model_name}")
            self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
            self.model = AutoModelForSeq2SeqLM.from_pretrained(self.model_name)
            logger.info("✅ CodeT5 model loaded successfully!")
        except Exception as e:
            logger.error(f"❌ Failed to load CodeT5 model: {e}")
            self.model = None
            self.tokenizer = None
    
    def is_available(self) -> bool:
        """Check if the AI model is available."""
        return self.model is not None and self.tokenizer is not None
    
    def generate_explanation(self, code: str, issue_message: str) -> str:
        """Generate explanation for a code issue."""
        if not self.is_available():
            return "AI explanation unavailable - model not loaded"
        
        try:
            # Create prompt for explanation
            prompt = f"Explain this code issue: {issue_message}\nCode: {code[:200]}..."
            
            # Tokenize and generate
            inputs = self.tokenizer(prompt, return_tensors="pt", max_length=512, truncation=True)
            
            with torch.no_grad():
                outputs = self.model.generate(
                    inputs.input_ids,
                    max_length=150,
                    num_beams=4,
                    temperature=0.7,
                    early_stopping=True
                )
            
            explanation = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
            return explanation.strip()
            
        except Exception as e:
            logger.error(f"Explanation generation failed: {e}")
            return f"This is a {issue_message.lower()} that should be addressed for better code quality."
    
    def generate_suggestions(self, code: str, language: str, issues: List) -> List[dict]:
        """Generate multiple code improvement suggestions."""
        suggestions = []
        
        # Always provide rule-based suggestions
        rule_based_suggestions = self._get_rule_based_suggestions(code, language, issues)
        suggestions.extend(rule_based_suggestions)
        
        # Add AI-powered suggestions if available
        if self.is_available():
            try:
                ai_suggestion = self._generate_ai_suggestion(code, language)
                if ai_suggestion:
                    suggestions.append(ai_suggestion)
            except Exception as e:
                logger.error(f"AI suggestion generation failed: {e}")
        
        # Ensure we always have at least some suggestions
        if len(suggestions) == 0:
            suggestions.append({
                "title": "Code Review Needed",
                "description": f"This {language} code should be reviewed for potential improvements in readability, performance, and maintainability.",
                "code": None
            })
        
        return suggestions
    
    def _generate_ai_suggestion(self, code: str, language: str) -> dict:
        """Generate AI-powered suggestion."""
        try:
            # Better prompt for code improvement
            prompt = f"refactor {language}: {code[:200]}"
            
            inputs = self.tokenizer(prompt, return_tensors="pt", max_length=256, truncation=True)
            
            with torch.no_grad():
                outputs = self.model.generate(
                    inputs.input_ids,
                    max_length=150,
                    num_beams=3,
                    temperature=0.7,
                    do_sample=True,
                    early_stopping=True
                )
            
            suggestion = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
            
            # Clean up the suggestion
            if suggestion and suggestion != prompt and len(suggestion) > len(prompt) + 10:
                return {
                    "title": "AI Code Refactoring",
                    "description": "CodeT5-generated improvement suggestion",
                    "code": suggestion.replace(prompt, "").strip()
                }
            
        except Exception as e:
            logger.error(f"AI suggestion failed: {e}")
        
        return None
    
    def _get_rule_based_suggestions(self, code: str, language: str, issues: List) -> List[dict]:
        """Generate rule-based suggestions based on code analysis."""
        suggestions = []
        
        # Language-specific suggestions
        if language == "python":
            suggestions.extend(self._python_suggestions(code, issues))
        elif language == "javascript":
            suggestions.extend(self._javascript_suggestions(code, issues))
        elif language == "java":
            suggestions.extend(self._java_suggestions(code, issues))
        elif language == "cpp":
            suggestions.extend(self._cpp_suggestions(code, issues))
        
        # General suggestions based on code characteristics
        lines = code.split('\n')
        non_empty_lines = [line for line in lines if line.strip()]
        
        # Code length suggestions
        if len(non_empty_lines) > 50:
            suggestions.append({
                "title": "Code Organization",
                "description": "Consider breaking this large code block into smaller, more focused functions or classes.",
                "code": None
            })
        
        # Comment suggestions
        comment_lines = [line for line in lines if line.strip().startswith('#') or line.strip().startswith('//')]
        if len(comment_lines) < len(non_empty_lines) * 0.1:  # Less than 10% comments
            suggestions.append({
                "title": "Add More Comments",
                "description": "Consider adding more comments to explain complex logic and improve code readability.",
                "code": "# Explain what this function does\n# Describe complex algorithms\n# Document edge cases"
            })
        
        # General suggestions based on issues
        if len(issues) > 3:
            suggestions.append({
                "title": "Code Quality Improvement",
                "description": f"Found {len(issues)} issues. Priority: fix errors first, then warnings, then conventions.",
                "code": None
            })
        elif len(issues) == 0:
            suggestions.append({
                "title": "Code Enhancement",
                "description": "Good job! No major issues found. Consider adding error handling, logging, and performance optimizations.",
                "code": None
            })
        
        return suggestions
    
    def _python_suggestions(self, code: str, issues: List) -> List[dict]:
        """Python-specific suggestions."""
        suggestions = []
        
        # Pythonic iteration
        if "for i in range(len(" in code:
            suggestions.append({
                "title": "Use Pythonic Iteration",
                "description": "Replace range(len()) with direct iteration or enumerate().",
                "code": "# Instead of: for i in range(len(items)):\n# Use: for item in items:\n# Or: for i, item in enumerate(items):"
            })
        
        # Function documentation
        if "def " in code and '"""' not in code:
            suggestions.append({
                "title": "Add Function Documentation",
                "description": "Add docstrings to document your functions.",
                "code": 'def my_function(param):\n    """Brief description of function.\n    \n    Args:\n        param: Description of parameter\n    \n    Returns:\n        Description of return value\n    """\n    pass'
            })
        
        # Type hints
        if "def " in code and "->" not in code:
            suggestions.append({
                "title": "Add Type Hints",
                "description": "Type hints improve code clarity and help catch bugs.",
                "code": "def calculate_total(items: List[dict]) -> float:\n    return sum(item['price'] for item in items)"
            })
        
        # Error handling
        if "def " in code and "try:" not in code:
            suggestions.append({
                "title": "Add Error Handling",
                "description": "Consider adding try-except blocks for robust error handling.",
                "code": "try:\n    result = risky_operation()\nexcept ValueError as e:\n    logger.error(f'Error: {e}')\n    result = default_value"
            })
        
        # List comprehensions
        if "append(" in code and "for " in code:
            suggestions.append({
                "title": "Use List Comprehensions",
                "description": "Replace loops with list comprehensions for cleaner code.",
                "code": "# Instead of:\n# result = []\n# for item in items:\n#     result.append(item.process())\n# Use:\nresult = [item.process() for item in items]"
            })
        
        # String formatting
        if '"' in code and '%' in code and 'f"' not in code:
            suggestions.append({
                "title": "Use F-Strings",
                "description": "F-strings are more readable and performant.",
                "code": 'name = "World"\n# Instead of: "Hello %s!" % name\n# Use: f"Hello {name}!"'
            })
        
        return suggestions
    
    def _javascript_suggestions(self, code: str, issues: List) -> List[dict]:
        """JavaScript-specific suggestions."""
        suggestions = []
        
        if "var " in code:
            suggestions.append({
                "title": "Use Modern Variable Declarations",
                "description": "Replace 'var' with 'const' or 'let' for better scoping.",
                "code": "// Use 'const' for constants and 'let' for variables\nconst PI = 3.14159;\nlet counter = 0;"
            })
        
        if "function " in code and "=>" not in code:
            suggestions.append({
                "title": "Consider Arrow Functions",
                "description": "Use arrow functions for cleaner syntax where appropriate.",
                "code": "// Arrow function syntax\nconst add = (a, b) => a + b;"
            })
        
        return suggestions
    
    def _java_suggestions(self, code: str, issues: List) -> List[dict]:
        """Java-specific suggestions."""
        suggestions = []
        
        if "public class" in code and "private" not in code:
            suggestions.append({
                "title": "Encapsulation",
                "description": "Consider making fields private and providing public getters/setters.",
                "code": None
            })
        
        return suggestions
    
    def _cpp_suggestions(self, code: str, issues: List) -> List[dict]:
        """C++ specific suggestions."""
        suggestions = []
        
        if "#include <iostream>" in code and "std::" not in code:
            suggestions.append({
                "title": "Avoid 'using namespace std'",
                "description": "Use std:: prefix instead of 'using namespace std' for better practice.",
                "code": "std::cout << \"Hello\" << std::endl;"
            })
        
        return suggestions
    
    def generate_summary(self, code: str, language: str) -> str:
        """Generate code summary."""
        if not self.is_available():
            return "AI summary unavailable"
        
        try:
            prompt = f"Summarize this {language} code:\n{code[:400]}"
            
            inputs = self.tokenizer(prompt, return_tensors="pt", max_length=512, truncation=True)
            
            with torch.no_grad():
                outputs = self.model.generate(
                    inputs.input_ids,
                    max_length=100,
                    num_beams=4,
                    temperature=0.5,
                    early_stopping=True
                )
            
            summary = self.tokenizer.decode(outputs[0], skip_special_tokens=True)
            return summary.strip()
            
        except Exception as e:
            logger.error(f"Summary generation failed: {e}")
            return f"This {language} code performs various operations and could benefit from review."