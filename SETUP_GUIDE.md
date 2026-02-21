# Sales Automation Platform - Setup Guide

## Prerequisites

- Python 3.9+
- Node.js 18+
- PostgreSQL 15+
- Redis 7+

## Quick Start (Development)

### 1. Start Database Services

```bash
docker-compose up -d
```

This starts PostgreSQL and Redis in Docker containers.

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env and add your API keys

# Initialize database
python init_db.py

# Start backend server
uvicorn app.main:app --reload
```

Backend will run at: http://localhost:8000
API Docs: http://localhost:8000/docs

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run at: http://localhost:5173

## Configuration

### Backend (.env)

```env
DATABASE_URL=postgresql://salesautomation:devpassword123@localhost:5432/salesautomation
REDIS_URL=redis://localhost:6379/0
SECRET_KEY=your-secret-key-here
OPENAI_API_KEY=your-openai-key-here

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
```

### Email Setup (Gmail)

1. Enable 2-factor authentication
2. Generate App Password: https://myaccount.google.com/apppasswords
3. Use App Password in SMTP_PASSWORD

## Features

- Lead Management (CRUD)
- Email Campaign Builder
- AI-Powered Email Generation
- Analytics Dashboard
- Email Tracking
- Automated Sequences

## API Endpoints

- POST /api/auth/register - Register user
- POST /api/auth/login - Login
- GET /api/leads - Get all leads
- POST /api/leads - Create lead
- GET /api/campaigns - Get campaigns
- POST /api/campaigns - Create campaign
- POST /api/emails/generate - AI generate email
- POST /api/emails/send - Send campaign emails
- GET /api/analytics/dashboard - Dashboard stats

## Default Login

Create your first user via API or register through the UI.

## Production Deployment

1. Set strong SECRET_KEY
2. Use production database
3. Configure CORS_ORIGINS
4. Set up SSL/TLS
5. Use environment variables
6. Enable rate limiting
7. Set up monitoring

## Troubleshooting

- Database connection issues: Check PostgreSQL is running
- Email sending fails: Verify SMTP credentials
- AI generation fails: Check OPENAI_API_KEY

## Support

For issues, check the logs:
- Backend: Terminal running uvicorn
- Frontend: Browser console
