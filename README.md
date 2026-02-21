# Sales Automation Platform

A modern, AI-powered sales and email automation platform built with React and Python.

## Features

- 📧 Automated Email Campaigns
- 🤖 AI-Powered Email Generation
- 📊 Analytics Dashboard
- 👥 Lead Management
- 🎯 Email Sequences
- 📈 Performance Tracking

## Tech Stack

**Frontend:** React, TypeScript, Vite, TailwindCSS
**Backend:** Python, FastAPI, PostgreSQL, Celery, Redis
**AI:** OpenAI API, LangChain

## Quick Start

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create `.env` files in both frontend and backend directories (see `.env.example` files).

## Default Access

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
