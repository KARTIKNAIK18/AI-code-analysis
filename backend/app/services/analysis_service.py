import time
import logging
from typing import List
from ..models.schemas import AnalysisRequest, AnalysisResponse, Issue, AISuggestion
from ..analyzers.base_analyzer import PythonAnalyzer, JavaScriptAnalyzer, JavaAnalyzer, CppAnalyzer
from .ai_service import CodeT5Service

logger = logging.getLogger(__name__)

class AnalysisService:
    def __init__(self):
        self.analyzers = {
            "python": PythonAnalyzer(),
            "javascript": JavaScriptAnalyzer(), 
            "java": JavaAnalyzer(),
            "cpp": CppAnalyzer()
        }
        self.ai_service = CodeT5Service()
    
    async def analyze_code(self, request: AnalysisRequest) -> AnalysisResponse:
        """Perform comprehensive code analysis."""
        start_time = time.time()
        
        try:
            # Get analyzer for the language
            analyzer = self.analyzers.get(request.language)
            if not analyzer:
                raise ValueError(f"Unsupported language: {request.language}")
            
            # Validate language matches code content
            language_validation_issues = self._validate_language_match(request.code, request.language)
            
            # Run static analysis
            issues = analyzer.analyze(request.code)
            
            # Add language validation issues
            issues.extend(language_validation_issues)
            
            # Add AI explanations to issues
            if self.ai_service.is_available():
                for issue in issues:
                    if not issue.explanation:
                        issue.explanation = self.ai_service.generate_explanation(
                            request.code, issue.message
                        )
            
            # Calculate metrics
            lines_of_code = len([line for line in request.code.split('\n') if line.strip()])
            issues_count = len(issues)
            quality_score = self._calculate_quality_score(issues, lines_of_code)
            
            # Generate AI suggestions if requested
            suggestions = []
            if request.get_suggestions:
                try:
                    suggestion_dicts = self.ai_service.generate_suggestions(
                        request.code, request.language, issues
                    )
                    
                    for suggestion_dict in suggestion_dicts:
                        suggestions.append(AISuggestion(
                            title=suggestion_dict.get("title", "Code Improvement"),
                            description=suggestion_dict.get("description", "Consider improving this code"),
                            improved_code=suggestion_dict.get("code")
                        ))
                    
                    # Ensure we always have at least 3 suggestions
                    if len(suggestions) < 3:
                        fallback_suggestions = self._get_fallback_suggestions(request.language, issues)
                        suggestions.extend(fallback_suggestions[:3-len(suggestions)])
                    
                    # Add code summary
                    if self.ai_service.is_available():
                        summary = self.ai_service.generate_summary(
                            request.code, request.language
                        )
                    else:
                        summary = f"This {request.language} code contains {len(issues)} issues and could benefit from optimization."
                    
                    suggestions.append(AISuggestion(
                        title="Analysis Summary",
                        description=summary,
                        improved_code=None
                    ))
                        
                except Exception as e:
                    logger.warning(f"AI suggestions failed: {e}")
                    # Add comprehensive fallback suggestions
                    suggestions = self._get_fallback_suggestions(request.language, issues)
            
            analysis_time = time.time() - start_time
            
            return AnalysisResponse(
                language=request.language,
                lines_of_code=lines_of_code,
                issues_count=issues_count,
                quality_score=quality_score,
                issues=issues,
                suggestions=suggestions,
                analysis_time=analysis_time
            )
            
        except Exception as e:
            logger.error(f"Analysis failed: {e}")
            raise
    
    def _calculate_quality_score(self, issues: List[Issue], lines_of_code: int) -> int:
        """Calculate code quality score (0-100)."""
        if lines_of_code == 0:
            return 50  # Default score for empty code
        
        base_score = 85  # Start with 85 instead of 100
        
        # More aggressive penalties for different issue types
        error_penalty = len([i for i in issues if i.severity == "error"]) * 25
        warning_penalty = len([i for i in issues if i.severity == "warning"]) * 15
        convention_penalty = len([i for i in issues if i.severity == "convention"]) * 8
        
        # Penalty for code density (issues per line) - more severe
        density_penalty = (len(issues) / lines_of_code) * 40
        
        # Additional penalty for too many issues
        if len(issues) > 10:
            excessive_issues_penalty = (len(issues) - 10) * 3
        else:
            excessive_issues_penalty = 0
        
        # Calculate final score
        total_penalty = error_penalty + warning_penalty + convention_penalty + density_penalty + excessive_issues_penalty
        final_score = max(15, base_score - total_penalty)  # Minimum score of 15
        
        return int(final_score)
    
    def _get_fallback_suggestions(self, language: str, issues: List[Issue]) -> List:
        """Generate fallback suggestions when AI is not available."""
        suggestions = []
        
        # General suggestions based on language
        if language == "python":
            suggestions.extend([
                AISuggestion(
                    title="Python Best Practices",
                    description="Follow PEP 8 style guide, use meaningful variable names, and add docstrings to functions.",
                    improved_code="# Example:\ndef calculate_total(items: list) -> float:\n    \"\"\"Calculate total price of items.\"\"\"\n    return sum(item.price for item in items)"
                ),
                AISuggestion(
                    title="Error Handling",
                    description="Add try-except blocks to handle potential errors gracefully.",
                    improved_code="try:\n    result = risky_operation()\nexcept ValueError as e:\n    print(f'Error: {e}')\n    result = default_value"
                )
            ])
        elif language == "javascript":
            suggestions.extend([
                AISuggestion(
                    title="Modern JavaScript",
                    description="Use const/let instead of var, arrow functions, and template literals.",
                    improved_code="// Modern approach:\nconst greet = (name) => `Hello, ${name}!`;"
                ),
                AISuggestion(
                    title="Error Handling",
                    description="Use async/await with try-catch for better error handling.",
                    improved_code="async function fetchData() {\n  try {\n    const data = await api.getData();\n    return data;\n  } catch (error) {\n    console.error('Failed to fetch:', error);\n  }\n}"
                )
            ])
        
        # Suggestions based on issues found
        if len(issues) > 5:
            suggestions.append(AISuggestion(
                title="Code Refactoring",
                description=f"Found {len(issues)} issues. Consider breaking code into smaller, more focused functions.",
                improved_code=None
            ))
        
        if not issues:
            suggestions.append(AISuggestion(
                title="Code Enhancement",
                description="While no major issues were found, consider adding comments, type hints, and error handling.",
                improved_code=None
            ))
        
        return suggestions
    
    def _validate_language_match(self, code: str, selected_language: str) -> List[Issue]:
        """Validate that the selected language matches the code content."""
        issues = []
        code_lower = code.lower()
        
        # Language-specific keywords and patterns
        language_indicators = {
            "python": ["def ", "import ", "from ", "__init__", "print(", "if __name__"],
            "javascript": ["function ", "var ", "let ", "const ", "console.log", "=>", "document."],
            "java": ["public class", "private ", "public static void main", "System.out", "import java"],
            "cpp": ["#include", "int main", "std::", "cout", "cin", "using namespace"]
        }
        
        # Check if code matches selected language
        selected_indicators = language_indicators.get(selected_language, [])
        matches_selected = any(indicator.lower() in code_lower for indicator in selected_indicators)
        
        # Check if code matches other languages
        other_language_matches = []
        for lang, indicators in language_indicators.items():
            if lang != selected_language:
                if any(indicator.lower() in code_lower for indicator in indicators):
                    other_language_matches.append(lang)
        
        # If code doesn't match selected language but matches others
        if not matches_selected and other_language_matches:
            issues.append(Issue(
                line=1,
                message=f"Code appears to be {', '.join(other_language_matches)} but {selected_language} was selected",
                severity="error",
                explanation=f"The code contains syntax typical of {', '.join(other_language_matches)}. Please select the correct language for accurate analysis."
            ))
        
        return issues