from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum

class LanguageEnum(str, Enum):
    PYTHON = "python"
    JAVASCRIPT = "javascript"
    JAVA = "java"
    CPP = "cpp"

class AnalysisRequest(BaseModel):
    language: LanguageEnum
    code: str = Field(..., min_length=1, description="Source code to analyze")
    get_suggestions: bool = Field(default=True, description="Get AI suggestions")

class Issue(BaseModel):
    line: Optional[int] = None
    message: str
    severity: str = "warning"
    explanation: Optional[str] = None

class AISuggestion(BaseModel):
    title: str
    description: str
    improved_code: Optional[str] = None

class AnalysisResponse(BaseModel):
    language: str
    lines_of_code: int
    issues_count: int
    quality_score: int
    issues: List[Issue]
    suggestions: List[AISuggestion]
    analysis_time: float

class HealthResponse(BaseModel):
    model_config = {"protected_namespaces": ()}
    
    status: str
    ai_model: str
    model_loaded: bool