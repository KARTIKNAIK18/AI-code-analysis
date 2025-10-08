import ast
import re
from typing import List, Dict
from ..models.schemas import Issue

class PythonAnalyzer:
    def analyze(self, code: str) -> List[Issue]:
        """Analyze Python code for common issues."""
        issues = []
        lines = code.split('\n')
        
        # Check for syntax errors and basic validation
        syntax_issues = self._check_syntax_errors(code)
        if syntax_issues:
            issues.extend(syntax_issues)
            return issues  # Return early if syntax errors found
        
        # Always add some baseline issues for any code
        self._add_baseline_issues(code, lines, issues)
        
        # Advanced Python analysis
        self._check_code_structure(code, issues)
        self._check_security_issues(code, issues)
        self._check_performance_issues(code, issues)
        
        # Check each line for issues
        for i, line in enumerate(lines, 1):
            line_stripped = line.strip()
            
            # Skip empty lines and comments
            if not line_stripped or line_stripped.startswith('#'):
                continue
            
            # Comprehensive line-by-line checks
            self._check_naming_convention(line, i, issues)
            self._check_line_length(line, i, issues)
            self._check_imports(line, i, issues)
            self._check_comparisons(line, i, issues)
            self._check_code_complexity(line, i, issues)
            self._check_best_practices(line, i, issues)
            self._check_python_specifics(line, i, issues)
        
        return issues
    
    def _check_naming_convention(self, line: str, line_num: int, issues: List[Issue]):
        """Check Python naming conventions."""
        # Check for camelCase variables (should be snake_case)
        camel_case_pattern = r'\b[a-z]+[A-Z][a-zA-Z]*\b'
        if re.search(camel_case_pattern, line) and 'def ' in line:
            issues.append(Issue(
                line=line_num,
                message="Use snake_case for function names",
                severity="convention",
                explanation="Python PEP 8 recommends snake_case for function and variable names."
            ))
    
    def _check_line_length(self, line: str, line_num: int, issues: List[Issue]):
        """Check line length."""
        if len(line) > 88:  # PEP 8 recommends 79, but 88 is more practical
            issues.append(Issue(
                line=line_num,
                message="Line too long (>88 characters)",
                severity="convention",
                explanation="Long lines are harder to read. Consider breaking the line."
            ))
    
    def _check_imports(self, line: str, line_num: int, issues: List[Issue]):
        """Check import statements."""
        if line.strip().startswith('from') and '*' in line:
            issues.append(Issue(
                line=line_num,
                message="Avoid wildcard imports",
                severity="warning",
                explanation="Wildcard imports can pollute the namespace and make code less readable."
            ))
    
    def _check_comparisons(self, line: str, line_num: int, issues: List[Issue]):
        """Check for comparison issues."""
        # Check for == None (should be 'is None')
        if '== None' in line or '!= None' in line:
            issues.append(Issue(
                line=line_num,
                message="Use 'is None' instead of '== None'",
                severity="warning",
                explanation="Use 'is' for singleton comparisons like None, True, False."
            ))
    
    def _add_baseline_issues(self, code: str, lines: List[str], issues: List[Issue]):
        """Add baseline issues that always exist for any code."""
        # Code documentation
        if '"""' not in code and "'''" not in code:
            issues.append(Issue(
                line=1,
                message="Missing docstrings - consider adding documentation",
                severity="convention",
                explanation="Docstrings improve code maintainability and help other developers understand your code."
            ))
        
        # Error handling
        if 'try:' not in code and 'except' not in code:
            issues.append(Issue(
                line=1,
                message="Consider adding error handling with try-except blocks",
                severity="warning",
                explanation="Proper error handling makes your code more robust and user-friendly."
            ))
        
        # Type hints (Python 3.5+)
        if 'def ' in code and '->' not in code and ':' not in code:
            issues.append(Issue(
                line=1,
                message="Consider adding type hints for better code clarity",
                severity="convention",
                explanation="Type hints improve code readability and help catch bugs early."
            ))
        
        # Code organization
        non_empty_lines = [line for line in lines if line.strip() and not line.strip().startswith('#')]
        if len(non_empty_lines) > 15:
            issues.append(Issue(
                line=1,
                message="Consider breaking large code blocks into smaller functions",
                severity="convention",
                explanation="Smaller functions are easier to test, debug, and maintain."
            ))
    
    def _check_code_complexity(self, line: str, line_num: int, issues: List[Issue]):
        """Check for code complexity issues."""
        # Nested loops or conditions
        if line.count('    ') > 12:  # More than 3 levels of indentation
            issues.append(Issue(
                line=line_num,
                message="High nesting level - consider refactoring",
                severity="warning",
                explanation="Deep nesting makes code harder to read and maintain."
            ))
        
        # Long expressions
        if len(line.strip()) > 120:
            issues.append(Issue(
                line=line_num,
                message="Consider breaking long expressions into multiple lines",
                severity="convention",
                explanation="Shorter lines improve readability."
            ))
    
    def _check_best_practices(self, line: str, line_num: int, issues: List[Issue]):
        """Check for Python best practices."""
        # List comprehensions vs loops
        if 'for ' in line and 'append(' in line:
            issues.append(Issue(
                line=line_num,
                message="Consider using list comprehension instead of loop with append",
                severity="convention",
                explanation="List comprehensions are more Pythonic and often more efficient."
            ))
        
        # String formatting
        if '"' in line and '%' in line and 'format' not in line and 'f"' not in line:
            issues.append(Issue(
                line=line_num,
                message="Consider using f-strings or .format() instead of % formatting",
                severity="convention",
                explanation="Modern string formatting is more readable and flexible."
            ))
        
        # Global variables
        if line.strip().startswith('global '):
            issues.append(Issue(
                line=line_num,
                message="Avoid global variables when possible",
                severity="warning",
                explanation="Global variables can make code harder to test and debug."
            ))
    
    def _check_syntax_errors(self, code: str) -> List[Issue]:
        """Check for Python syntax errors."""
        issues = []
        try:
            ast.parse(code)
        except SyntaxError as e:
            issues.append(Issue(
                line=e.lineno or 1,
                message=f"Syntax Error: {e.msg}",
                severity="error",
                explanation="This is a syntax error that prevents the code from running."
            ))
        except Exception as e:
            issues.append(Issue(
                line=1,
                message=f"Code parsing error: {str(e)}",
                severity="error",
                explanation="There's an issue with the code structure that prevents analysis."
            ))
        return issues
    
    def _check_code_structure(self, code: str, issues: List[Issue]):
        """Check Python code structure and organization."""
        lines = code.split('\n')
        
        # Check for proper function/class organization
        functions = [i for i, line in enumerate(lines, 1) if line.strip().startswith('def ')]
        classes = [i for i, line in enumerate(lines, 1) if line.strip().startswith('class ')]
        
        if len(functions) > 5 and not classes:
            issues.append(Issue(
                line=1,
                message="Consider organizing functions into classes",
                severity="convention",
                explanation="When you have many functions, organizing them into classes improves code structure."
            ))
    
    def _check_security_issues(self, code: str, issues: List[Issue]):
        """Check for Python security issues."""
        if 'exec(' in code or 'eval(' in code:
            issues.append(Issue(
                line=1,
                message="Avoid exec() and eval() - security risk",
                severity="error",
                explanation="exec() and eval() can execute arbitrary code and pose security risks."
            ))
        
        if 'pickle.loads(' in code:
            issues.append(Issue(
                line=1,
                message="pickle.loads() can be unsafe with untrusted data",
                severity="warning",
                explanation="Deserializing untrusted pickle data can lead to code execution."
            ))
    
    def _check_performance_issues(self, code: str, issues: List[Issue]):
        """Check for Python performance issues."""
        if 'for ' in code and '+=' in code and 'str' in code:
            issues.append(Issue(
                line=1,
                message="String concatenation in loops is inefficient",
                severity="warning",
                explanation="Use join() or f-strings instead of += for string concatenation in loops."
            ))
    
    def _check_python_specifics(self, line: str, line_num: int, issues: List[Issue]):
        """Check Python-specific issues."""
        # Check for mutable default arguments
        if 'def ' in line and ('=[]' in line or '={}' in line):
            issues.append(Issue(
                line=line_num,
                message="Avoid mutable default arguments",
                severity="warning",
                explanation="Mutable default arguments can cause unexpected behavior."
            ))
        
        # Check for proper exception handling
        if 'except:' in line and 'except Exception:' not in line:
            issues.append(Issue(
                line=line_num,
                message="Avoid bare except clauses",
                severity="warning",
                explanation="Bare except clauses can hide bugs. Be specific about exceptions."
            ))

class JavaScriptAnalyzer:
    def analyze(self, code: str) -> List[Issue]:
        """Analyze JavaScript code for common issues."""
        issues = []
        lines = code.split('\n')
        
        # Check for syntax errors first
        syntax_issues = self._check_js_syntax(code)
        if syntax_issues:
            issues.extend(syntax_issues)
        
        # Add baseline issues
        self._add_baseline_issues(code, issues)
        
        for i, line in enumerate(lines, 1):
            line_stripped = line.strip()
            
            if not line_stripped or line_stripped.startswith('//'):
                continue
            
            # Check for var usage (should use let/const)
            if re.search(r'\bvar\s+', line):
                issues.append(Issue(
                    line=i,
                    message="Use 'let' or 'const' instead of 'var'",
                    severity="warning",
                    explanation="'let' and 'const' have block scope and prevent hoisting issues."
                ))
            
            # Check for == instead of ===
            if '==' in line and '===' not in line and '!=' in line and '!==' not in line:
                issues.append(Issue(
                    line=i,
                    message="Use strict equality (===) instead of loose equality (==)",
                    severity="warning",
                    explanation="Strict equality avoids type coercion and prevents unexpected behavior."
                ))
            
            # Check for missing semicolons
            if (line_stripped.endswith(')') or line_stripped.endswith('}')) and not line_stripped.endswith(';') and not line_stripped.endswith('{'):
                if not any(keyword in line for keyword in ['if', 'for', 'while', 'function', 'class']):
                    issues.append(Issue(
                        line=i,
                        message="Missing semicolon",
                        severity="convention",
                        explanation="Always use semicolons to terminate statements."
                    ))
            
            # Comprehensive JavaScript checks
            self._check_modern_syntax(line, i, issues)
            self._check_best_practices(line, i, issues)
            self._check_js_security(line, i, issues)
            self._check_js_performance(line, i, issues)
            self._check_es6_features(line, i, issues)
        
        # Advanced JavaScript analysis
        self._check_js_code_structure(code, issues)
        self._check_async_patterns(code, issues)
        
        return issues
    
    def _add_baseline_issues(self, code: str, issues: List[Issue]):
        """Add baseline issues for JavaScript code."""
        if 'use strict' not in code:
            issues.append(Issue(
                line=1,
                message="Consider using 'use strict' mode",
                severity="convention",
                explanation="Strict mode helps catch common coding mistakes and unsafe actions."
            ))
        
        if 'console.log' in code:
            issues.append(Issue(
                line=1,
                message="Remove console.log statements before production",
                severity="warning",
                explanation="Console statements should be removed in production code."
            ))
    
    def _check_modern_syntax(self, line: str, line_num: int, issues: List[Issue]):
        """Check for modern JavaScript syntax opportunities."""
        if 'function(' in line and '=>' not in line:
            issues.append(Issue(
                line=line_num,
                message="Consider using arrow functions for cleaner syntax",
                severity="convention",
                explanation="Arrow functions provide cleaner syntax and lexical 'this' binding."
            ))
    
    def _check_best_practices(self, line: str, line_num: int, issues: List[Issue]):
        """Check JavaScript best practices."""
        if 'eval(' in line:
            issues.append(Issue(
                line=line_num,
                message="Avoid using eval() - security risk",
                severity="error",
                explanation="eval() can execute arbitrary code and poses security risks."
            ))
    
    def _check_js_security(self, line: str, line_num: int, issues: List[Issue]):
        """Check JavaScript security issues."""
        if 'innerHTML' in line:
            issues.append(Issue(
                line=line_num,
                message="innerHTML can lead to XSS attacks",
                severity="warning",
                explanation="Use textContent or sanitize HTML to prevent XSS attacks."
            ))
        
        if 'document.write(' in line:
            issues.append(Issue(
                line=line_num,
                message="document.write() is deprecated and unsafe",
                severity="warning",
                explanation="Use modern DOM manipulation methods instead."
            ))
    
    def _check_js_performance(self, line: str, line_num: int, issues: List[Issue]):
        """Check JavaScript performance issues."""
        if 'document.getElementById' in line and 'for ' in line:
            issues.append(Issue(
                line=line_num,
                message="Cache DOM queries outside loops",
                severity="convention",
                explanation="DOM queries in loops can be slow. Cache the element reference."
            ))
    
    def _check_es6_features(self, line: str, line_num: int, issues: List[Issue]):
        """Check for modern ES6+ feature opportunities."""
        if 'var ' in line:
            issues.append(Issue(
                line=line_num,
                message="Use const/let instead of var",
                severity="convention",
                explanation="const/let have block scope and prevent hoisting issues."
            ))
    
    def _check_js_code_structure(self, code: str, issues: List[Issue]):
        """Check JavaScript code structure."""
        if code.count('function') > 5 and 'class ' not in code:
            issues.append(Issue(
                line=1,
                message="Consider using classes for better organization",
                severity="convention",
                explanation="Classes provide better code organization for complex functionality."
            ))
    
    def _check_async_patterns(self, code: str, issues: List[Issue]):
        """Check async/await patterns."""
        if 'Promise(' in code and 'async' not in code:
            issues.append(Issue(
                line=1,
                message="Consider using async/await instead of Promise constructor",
                severity="convention",
                explanation="async/await syntax is cleaner and easier to read."
            ))
    
    def _check_js_syntax(self, code: str) -> List[Issue]:
        """Check for basic JavaScript syntax issues."""
        issues = []
        lines = code.split('\n')
        
        # Check for basic syntax patterns
        brace_count = code.count('{') - code.count('}')
        if brace_count != 0:
            issues.append(Issue(
                line=len(lines),
                message="Mismatched curly braces - missing opening or closing brace",
                severity="error",
                explanation="JavaScript requires matching opening and closing braces."
            ))
        
        paren_count = code.count('(') - code.count(')')
        if paren_count != 0:
            issues.append(Issue(
                line=len(lines),
                message="Mismatched parentheses - missing opening or closing parenthesis",
                severity="error",
                explanation="JavaScript requires matching opening and closing parentheses."
            ))
        
        # Check for unterminated strings
        for i, line in enumerate(lines, 1):
            line_stripped = line.strip()
            if line_stripped and not line_stripped.startswith('//'):
                # Simple check for unterminated strings
                single_quotes = line_stripped.count("'") - line_stripped.count("\\'")
                double_quotes = line_stripped.count('"') - line_stripped.count('\\"')
                
                if single_quotes % 2 != 0 or double_quotes % 2 != 0:
                    issues.append(Issue(
                        line=i,
                        message="Possible unterminated string literal",
                        severity="error",
                        explanation="String literals must be properly closed with matching quotes."
                    ))
        
        return issues

class JavaAnalyzer:
    def analyze(self, code: str) -> List[Issue]:
        """Analyze Java code for common issues."""
        issues = []
        lines = code.split('\n')
        
        # Check for basic Java syntax requirements
        syntax_issues = self._check_java_syntax(code)
        if syntax_issues:
            issues.extend(syntax_issues)
        
        for i, line in enumerate(lines, 1):
            line_stripped = line.strip()
            
            if not line_stripped or line_stripped.startswith('//'):
                continue
            
            # Check for proper class naming
            if line_stripped.startswith('public class '):
                class_name = line_stripped.split()[2]
                if not class_name[0].isupper():
                    issues.append(Issue(
                        line=i,
                        message="Class names should start with uppercase",
                        severity="convention",
                        explanation="Java convention requires class names to be PascalCase."
                    ))
            
            # Check for magic numbers
            if re.search(r'\b\d{2,}\b', line) and 'String' not in line:
                issues.append(Issue(
                    line=i,
                    message="Consider using named constants instead of magic numbers",
                    severity="convention",
                    explanation="Magic numbers make code less readable and maintainable."
                ))
            
            # Additional Java checks
            self._check_java_oop(line, i, issues)
            self._check_java_exceptions(line, i, issues)
            self._check_java_generics(line, i, issues)
        
        # Advanced Java analysis
        self._check_java_structure(code, issues)
        self._check_java_patterns(code, issues)
        
        return issues
    
    def _check_java_oop(self, line: str, line_num: int, issues: List[Issue]):
        """Check Java OOP principles."""
        if 'public ' in line and 'class ' not in line and 'static ' not in line:
            if not any(keyword in line for keyword in ['private', 'protected']):
                issues.append(Issue(
                    line=line_num,
                    message="Consider using private fields with public getters/setters",
                    severity="convention",
                    explanation="Encapsulation is a key OOP principle for data hiding."
                ))
    
    def _check_java_exceptions(self, line: str, line_num: int, issues: List[Issue]):
        """Check Java exception handling."""
        if 'catch (Exception e)' in line:
            issues.append(Issue(
                line=line_num,
                message="Catch specific exceptions instead of generic Exception",
                severity="warning",
                explanation="Specific exception handling provides better error management."
            ))
    
    def _check_java_generics(self, line: str, line_num: int, issues: List[Issue]):
        """Check Java generics usage."""
        if 'ArrayList' in line and '<' not in line:
            issues.append(Issue(
                line=line_num,
                message="Use generics for type safety",
                severity="warning",
                explanation="Generics provide compile-time type checking and eliminate casting."
            ))
    
    def _check_java_structure(self, code: str, issues: List[Issue]):
        """Check Java code structure."""
        if 'public static void main' in code and code.count('class ') > 1:
            issues.append(Issue(
                line=1,
                message="Consider separate classes in different files",
                severity="convention",
                explanation="Each public class should be in its own file for better organization."
            ))
    
    def _check_java_patterns(self, code: str, issues: List[Issue]):
        """Check Java design patterns and best practices."""
        if 'System.out.print' in code and code.count('\n') > 10:
            issues.append(Issue(
                line=1,
                message="Consider using a logging framework instead of System.out",
                severity="convention",
                explanation="Logging frameworks provide better control and formatting."
            ))
    
    def _check_java_syntax(self, code: str) -> List[Issue]:
        """Check for basic Java syntax issues."""
        issues = []
        lines = code.split('\n')
        
        # Check for class declaration
        has_class = any('class ' in line for line in lines)
        if not has_class and len([line for line in lines if line.strip()]) > 3:
            issues.append(Issue(
                line=1,
                message="Java code should be contained within a class",
                severity="error",
                explanation="Java requires all code to be within a class structure."
            ))
        
        # Check for matching braces
        brace_count = code.count('{') - code.count('}')
        if brace_count != 0:
            issues.append(Issue(
                line=len(lines),
                message="Mismatched curly braces in Java code",
                severity="error",
                explanation="Java requires matching opening and closing braces for blocks."
            ))
        
        # Check for semicolons in statements
        for i, line in enumerate(lines, 1):
            line_stripped = line.strip()
            if (line_stripped and 
                not line_stripped.startswith('//') and 
                not line_stripped.startswith('/*') and
                not line_stripped.endswith('{') and
                not line_stripped.endswith('}') and
                not line_stripped.startswith('import') and
                not line_stripped.startswith('package') and
                not any(keyword in line_stripped for keyword in ['class ', 'if ', 'for ', 'while ', 'try ', 'catch ']) and
                '=' in line_stripped and
                not line_stripped.endswith(';')):
                
                issues.append(Issue(
                    line=i,
                    message="Missing semicolon at end of statement",
                    severity="error",
                    explanation="Java statements must end with a semicolon."
                ))
        
        return issues

class CppAnalyzer:
    def analyze(self, code: str) -> List[Issue]:
        """Analyze C++ code for common issues."""
        issues = []
        lines = code.split('\n')
        
        # Check for basic C++ syntax requirements
        syntax_issues = self._check_cpp_syntax(code)
        if syntax_issues:
            issues.extend(syntax_issues)
        
        for i, line in enumerate(lines, 1):
            line_stripped = line.strip()
            
            if not line_stripped or line_stripped.startswith('//'):
                continue
            
            # Check for missing std:: namespace
            if any(func in line for func in ['cout', 'cin', 'endl']) and 'std::' not in line and 'using namespace std' not in code:
                issues.append(Issue(
                    line=i,
                    message="Use std:: prefix or 'using namespace std'",
                    severity="warning",
                    explanation="Standard library functions should be properly namespaced."
                ))
            
            # Check for C-style arrays
            if re.search(r'\w+\s*\[\s*\d+\s*\]', line):
                issues.append(Issue(
                    line=i,
                    message="Consider using std::array or std::vector instead of C-style arrays",
                    severity="convention",
                    explanation="Modern C++ containers are safer and more feature-rich."
                ))
            
            # Additional C++ checks
            self._check_cpp_memory(line, i, issues)
            self._check_cpp_modern(line, i, issues)
            self._check_cpp_safety(line, i, issues)
        
        # Advanced C++ analysis
        self._check_cpp_structure(code, issues)
        self._check_cpp_patterns(code, issues)
        
        return issues
    
    def _check_cpp_memory(self, line: str, line_num: int, issues: List[Issue]):
        """Check C++ memory management."""
        if 'new ' in line and 'delete' not in line:
            issues.append(Issue(
                line=line_num,
                message="Every 'new' should have a corresponding 'delete'",
                severity="warning",
                explanation="Memory leaks occur when allocated memory is not freed."
            ))
        
        if 'malloc(' in line:
            issues.append(Issue(
                line=line_num,
                message="Prefer 'new' over malloc() in C++",
                severity="convention",
                explanation="'new' calls constructors and is type-safe."
            ))
    
    def _check_cpp_modern(self, line: str, line_num: int, issues: List[Issue]):
        """Check for modern C++ features."""
        if 'NULL' in line:
            issues.append(Issue(
                line=line_num,
                message="Use nullptr instead of NULL in C++11+",
                severity="convention",
                explanation="nullptr is type-safe and more explicit than NULL."
            ))
        
        if 'auto ' not in line and ('std::vector<' in line or 'std::map<' in line):
            issues.append(Issue(
                line=line_num,
                message="Consider using 'auto' for complex types",
                severity="convention",
                explanation="'auto' reduces verbosity and prevents type mismatches."
            ))
    
    def _check_cpp_safety(self, line: str, line_num: int, issues: List[Issue]):
        """Check C++ safety issues."""
        if 'gets(' in line:
            issues.append(Issue(
                line=line_num,
                message="gets() is unsafe - use getline() instead",
                severity="error",
                explanation="gets() can cause buffer overflows."
            ))
        
        if 'strcpy(' in line:
            issues.append(Issue(
                line=line_num,
                message="strcpy() can be unsafe - consider using strncpy() or std::string",
                severity="warning",
                explanation="strcpy() doesn't check buffer bounds."
            ))
    
    def _check_cpp_structure(self, code: str, issues: List[Issue]):
        """Check C++ code structure."""
        if '#include' in code and code.count('#include') > 10:
            issues.append(Issue(
                line=1,
                message="Consider using forward declarations to reduce includes",
                severity="convention",
                explanation="Too many includes can slow compilation."
            ))
    
    def _check_cpp_patterns(self, code: str, issues: List[Issue]):
        """Check C++ patterns and best practices."""
        if 'class ' in code and 'virtual ~' not in code and 'virtual ' in code:
            issues.append(Issue(
                line=1,
                message="Classes with virtual functions should have virtual destructors",
                severity="warning",
                explanation="Virtual destructors ensure proper cleanup in inheritance."
            ))
    
    def _check_cpp_syntax(self, code: str) -> List[Issue]:
        """Check for basic C++ syntax issues."""
        issues = []
        lines = code.split('\n')
        
        # Check for required includes
        has_iostream = any('#include <iostream>' in line or '#include<iostream>' in line for line in lines)
        has_cout_cin = any('cout' in line or 'cin' in line for line in lines)
        
        if has_cout_cin and not has_iostream:
            issues.append(Issue(
                line=1,
                message="Missing #include <iostream> for cout/cin usage",
                severity="error",
                explanation="C++ requires #include <iostream> to use cout and cin."
            ))
        
        # Check for main function
        has_main = any('int main' in line for line in lines)
        if not has_main and len([line for line in lines if line.strip()]) > 3:
            issues.append(Issue(
                line=1,
                message="C++ programs should have a main() function",
                severity="error", 
                explanation="C++ programs require a main() function as the entry point."
            ))
        
        # Check for matching braces
        brace_count = code.count('{') - code.count('}')
        if brace_count != 0:
            issues.append(Issue(
                line=len(lines),
                message="Mismatched curly braces in C++ code",
                severity="error",
                explanation="C++ requires matching opening and closing braces for blocks."
            ))
        
        # Check for semicolons
        for i, line in enumerate(lines, 1):
            line_stripped = line.strip()
            if (line_stripped and 
                not line_stripped.startswith('//') and 
                not line_stripped.startswith('#') and
                not line_stripped.endswith('{') and
                not line_stripped.endswith('}') and
                not any(keyword in line_stripped for keyword in ['if ', 'for ', 'while ', 'class ', 'struct ']) and
                ('=' in line_stripped or 'cout' in line_stripped or 'cin' in line_stripped) and
                not line_stripped.endswith(';')):
                
                issues.append(Issue(
                    line=i,
                    message="Missing semicolon at end of statement",
                    severity="error",
                    explanation="C++ statements must end with a semicolon."
                ))
        
        return issues