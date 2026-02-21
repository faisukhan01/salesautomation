import subprocess
import sys
import os

def main():
    print("🚀 Starting Sales Automation Backend...")
    
    # Install dependencies
    print("\n📦 Installing dependencies...")
    subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"], check=True)
    
    # Initialize database
    print("\n🗄️  Initializing database...")
    subprocess.run([sys.executable, "init_db.py"], check=True)
    
    # Start server
    print("\n✅ Starting server on http://localhost:8001")
    print("📚 API Docs available at http://localhost:8001/docs\n")
    subprocess.run([sys.executable, "-m", "uvicorn", "app.main:app", "--reload", "--host", "0.0.0.0", "--port", "8001"])

if __name__ == "__main__":
    main()
