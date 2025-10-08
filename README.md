# 🤖 AI Code Analysis Platform

> **Intelligent code review with Salesforce/CodeT5-small AI model**

A modern code analysis platform that combines static analysis with AI-powered suggestions for comprehensive code review and educational feedback.

## ✨ Features

- 🔍 **Multi-language Support**: Python, JavaScript, Java, C++
- 🤖 **AI-Powered Suggestions**: Using Salesforce/CodeT5-small model
- 📊 **Quality Metrics**: Lines of code, issue count, quality score
- 🎯 **Smart Issue Detection**: Syntax errors, conventions, best practices
- ⚡ **Fast Analysis**: Optimized for speed with ~60MB model
- 🌐 **Modern UI**: React frontend with Tailwind CSS

## 🚀 Quick Start

### Backend (FastAPI + CodeT5)

```bash
cd backend
pip install -r requirements.txt
python start.py
```

The API will be available at `http://localhost:8000`

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:3000`

## 📦 Architecture

```
codethon/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── main.py         # FastAPI application
│   │   ├── models/         # Pydantic schemas
│   │   ├── services/       # Business logic
│   │   └── analyzers/      # Code analyzers
│   ├── requirements.txt    # Python dependencies
│   └── start.py           # Startup script
│
└── frontend/               # React frontend
    ├── src/
    │   ├── components/     # React components
    │   ├── services/       # API clients
    │   └── hooks/          # Custom hooks
    ├── package.json        # Node dependencies
    └── vite.config.js      # Vite configuration
```

## 🛡️ API Endpoints

- `GET /` - Welcome message
- `POST /analyze` - Analyze code with AI suggestions
- `GET /health` - Health check with model status
- `GET /languages` - Supported programming languages
- `GET /docs` - Interactive API documentation

## 🤖 AI Model Details

**Salesforce/CodeT5-small**
- 📊 Type: Seq2Seq transformer
- 💾 Size: ~60 MB
- ⚡ Speed: Very fast on CPU
- 💡 Purpose: Code explanations, suggestions, summaries

## 🔧 Development

### Backend Development
```bash
cd backend
pip install -r requirements.txt
python -m app.main  # Development server with auto-reload
```

### Frontend Development
```bash
cd frontend
npm run dev  # Development server with hot reload
```

## 📝 Example Usage

### Python Code Analysis
```python
# POST /analyze
{
  "language": "python",
  "code": "def hello():\n    print('Hello World')",
  "get_suggestions": true
}
```

### Response
```json
{
  "language": "python",
  "lines_of_code": 2,
  "issues_count": 0,
  "quality_score": 95,
  "issues": [],
  "suggestions": [
    {
      "title": "Code Summary",
      "description": "Simple function that prints a greeting message"
    }
  ],
  "analysis_time": 0.45
}
```

## 🎨 Tech Stack

**Backend:**
- FastAPI - Modern Python web framework
- CodeT5-small - AI model for code analysis
- Pydantic - Data validation
- Uvicorn - ASGI server

**Frontend:**
- React 18 - UI library
- Vite - Build tool
- Tailwind CSS - Styling
- Lucide React - Icons
- Axios - HTTP client

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

Made with ❤️ for better code quality