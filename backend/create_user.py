from app.core.database import SessionLocal
from app.models.user import User
import bcrypt

def create_default_user():
    db = SessionLocal()
    try:
        # Check if user already exists
        existing_user = db.query(User).filter(User.email == "admin@example.com").first()
        if existing_user:
            print("User already exists!")
            return
        
        # Create new user with bcrypt
        password = "password123"
        hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        
        user = User(
            email="admin@example.com",
            full_name="Admin User",
            hashed_password=hashed.decode('utf-8')
        )
        db.add(user)
        db.commit()
        print("✅ Default user created successfully!")
        print("📧 Email: admin@example.com")
        print("🔑 Password: password123")
    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    create_default_user()
