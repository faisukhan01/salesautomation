# 🚀 Quick Start - Sales Automation Platform

## ✅ Frontend is RUNNING!
Your frontend is already live at: **http://localhost:5173**

## 🔧 Start Backend Manually

Open a new terminal and run:

```bash
cd backend
venv\Scripts\activate
pip install -r requirements.txt
python init_db.py
uvicorn app.main:app --reload
```

Backend will run at: **http://localhost:8000**

## 📱 Access the Platform

1. **Frontend**: http://localhost:5173
2. **Backend API**: http://localhost:8000
3. **API Docs**: http://localhost:8000/docs

## 🎯 First Steps

1. Open http://localhost:5173 in your browser
2. Click "Register" or use the login page
3. Create your first account
4. Start adding leads and creating campaigns!

## 🎨 Features Available

- ✨ Beautiful modern UI with gradient design
- 📊 Dashboard with analytics
- 👥 Lead management
- 📧 Email campaign builder
- 🤖 AI email generation (add OpenAI key in backend/.env)
- 📈 Performance tracking

## ⚙️ Configuration (Optional)

Edit `backend/.env` to add:
- `OPENAI_API_KEY` - For AI email generation
- `SMTP_USER` and `SMTP_PASSWORD` - For sending real emails

## 🐛 Troubleshooting

If backend doesn't start:
1. Make sure Python 3.9+ is installed
2. Check if port 8000 is available
3. Look for error messages in terminal

## 📝 Note

The platform uses SQLite database (no Docker needed!) stored in `backend/salesautomation.db`
