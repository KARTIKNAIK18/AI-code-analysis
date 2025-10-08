# 🤖 AI Code Analysis Platform

> **Smarter code reviews powered by AI**
> Lightweight, fast, and intelligent — built with the Salesforce CodeT5-small model.

A next-gen code analysis tool that merges **static analysis** with **AI-assisted insights**, helping developers write cleaner, more efficient, and maintainable code.

---

## ✨ Highlights

* 🔍 **Supports Multiple Languages** – Python, JavaScript, Java, and C++
* 🤖 **AI-Generated Feedback** – Uses CodeT5-small for intelligent code suggestions
* 📊 **Code Quality Dashboard** – View lines of code, issues, and quality score
* 🧠 **Smart Detection** – Spots syntax errors, poor practices, and performance risks
* ⚡ **Lightweight Model (~60 MB)** – Runs smoothly even on CPU

---

## 🚀 Getting Started

### 🧩 Backend Setup (FastAPI)

```bash
cd backend
pip install -r requirements.txt
python start.py
```

API runs at **[http://localhost:8000](http://localhost:8000)**

### 💻 Frontend Setup (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Web app runs at **[http://localhost:3000](http://localhost:3000)**

---

## 🧱 Project Structure

```
codethon/
├── backend/
│   ├── app/
│   │   ├── main.py          # FastAPI entry point
│   │   ├── analyzers/       # Core code analyzers
│   │   ├── models/          # Pydantic schemas
│   │   └── services/        # Business logic
│   ├── requirements.txt
│   └── start.py
│
└── frontend/
    ├── src/
    │   ├── components/      # UI components
    │   ├── services/        # API handlers
    │   └── hooks/           # Custom React hooks
    ├── package.json
    └── vite.config.js
```

---

## 🧠 AI Model Info

**Model:** `Salesforce/CodeT5-small`

* Type: Sequence-to-Sequence Transformer
* Size: ~60 MB
* Optimized for CPU inference
* Ideal for: Code summarization, bug hints, and improvement suggestions

---

## 🛡️ API Overview

| Method | Endpoint     | Description                      |
| :----- | :----------- | :------------------------------- |
| GET    | `/`          | Welcome message                  |
| POST   | `/analyze`   | Analyze code and get AI feedback |
| GET    | `/languages` | Supported languages              |
| GET    | `/health`    | API & model status               |
| GET    | `/docs`      | Interactive Swagger docs         |

---

## 🧪 Example Request

**POST** `/analyze`

```json
{
  "language": "python",
  "code": "def greet():\n    print('Hello, World!')",
  "get_suggestions": true
}
```

**Response**

```json
{
  "language": "python",
  "lines_of_code": 2,
  "issues_count": 0,
  "quality_score": 96,
  "issues": [],
  "suggestions": [
    {
      "title": "Code Summary",
      "description": "A simple function that prints a greeting."
    }
  ],
  "analysis_time": 0.42
}
```

---

## 🧩 Tech Stack

**Backend:** FastAPI · CodeT5-small · Uvicorn · Pydantic
**Frontend:** React 18 · Vite · Tailwind CSS · Axios · Lucide Icons

---

## 🧠 Development Mode

### Backend (Auto-reload)

```bash
cd backend
python -m app.main
```

### Frontend (Hot reload)

```bash
cd frontend
npm run dev
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make and test your changes
4. Open a pull request

---

## 📄 License

Licensed under the **MIT License**.
Feel free to use, modify, and share.



