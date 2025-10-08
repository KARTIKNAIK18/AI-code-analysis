from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import logging
import uvicorn
import uuid
import time

from .models.schemas import AnalysisRequest, AnalysisResponse, HealthResponse
from .services.analysis_service import AnalysisService

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Create FastAPI app
app = FastAPI(
    title="🤖 AI Code Analysis Platform",
    description="Intelligent code review with CodeT5-small AI model",
    version="2.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:3001", "http://127.0.0.1:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
analysis_service = AnalysisService()

@app.get("/")
async def root():
    """Welcome endpoint."""
    return {
        "message": " AI Code Analysis Platform",
        "model": "Salesforce/CodeT5-small",
        "docs": "/docs",
        "health": "/health"
    }

@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_code(request: AnalysisRequest):
    """
    🔍 Analyze code with AI-powered insights
    
    - **language**: Programming language (python, javascript, java, cpp)
    - **code**: Source code to analyze
    - **get_suggestions**: Get AI suggestions (default: True)
    """
    try:
        # Generate unique request ID for tracking
        request_id = str(uuid.uuid4())[:8]
        start_time = time.time()
        
        logger.info(f"🔍 [{request_id}] Starting analysis for {request.language} code ({len(request.code)} chars)")
        
        if len(request.code.strip()) == 0:
            raise HTTPException(status_code=400, detail="Code cannot be empty")
        
        if len(request.code) > 10000:  # 10KB limit
            raise HTTPException(status_code=400, detail="Code too large (max 10KB)")
        
        result = await analysis_service.analyze_code(request)
        
        processing_time = time.time() - start_time
        logger.info(f"✅ [{request_id}] Analysis completed in {processing_time:.2f}s: {result.lines_of_code} lines, {result.issues_count} issues, {result.quality_score}% quality, {len(result.suggestions)} suggestions")
        
        return result
        
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"❌ Analysis failed: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """🏥 Health check endpoint."""
    return HealthResponse(
        status="healthy",
        ai_model="Salesforce/CodeT5-small",
        model_loaded=analysis_service.ai_service.is_available()
    )

@app.get("/languages")
async def get_supported_languages():
    """📝 Get supported programming languages."""
    return {
        "languages": ["python", "javascript", "java", "cpp"],
        "count": 4
    }

if __name__ == "__main__":
    logger.info("Starting AI Code Analysis Platform...")
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )