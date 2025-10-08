#!/usr/bin/env python3
"""
🚀 Simple AI Code Analysis Platform Startup Script
For development without full dependencies
"""

import sys
import os
from pathlib import Path

# Add current directory to Python path
current_dir = Path(__file__).parent
sys.path.insert(0, str(current_dir))

def main():
    """Start the FastAPI server with simple configuration."""
    print("🤖 AI Code Analysis Platform")
    print("📦 Model: Salesforce/CodeT5-small")
    print("🌐 Starting development server...")
    
    try:
        # Try to import and run with uvicorn
        import uvicorn
        
        # Run with import string to enable reload
        uvicorn.run(
            "app.main:app",
            host="127.0.0.1",
            port=8000,
            reload=True,
            log_level="info",
            reload_dirs=[str(current_dir / "app")]
        )
        
    except ImportError as e:
        print(f"❌ Missing dependency: {e}")
        print("💡 Please install requirements: pip install -r requirements.txt")
        sys.exit(1)
    except KeyboardInterrupt:
        print("\n👋 Server stopped by user")
    except Exception as e:
        print(f"❌ Server failed to start: {e}")
        print("💡 Make sure all dependencies are installed")
        sys.exit(1)

if __name__ == "__main__":
    main()