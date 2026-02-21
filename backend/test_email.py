"""
Quick test script to verify email sending works immediately
Run this to test: python test_email.py
"""
import asyncio
import sys
from app.services.email_service import EmailService

async def test_email_send():
    print("Testing immediate email send...")
    print("-" * 50)
    
    email_service = EmailService()
    
    # Test email - replace with your test email
    test_email = "faisalkhan00297@gmail.com"
    test_subject = "Test Email - Immediate Send"
    test_content = """
    <h2>Email Send Test</h2>
    <p>This is a test email to verify immediate sending.</p>
    <p>If you receive this, the email system is working correctly!</p>
    <p><strong>Sent at:</strong> {}</p>
    """.format(asyncio.get_event_loop().time())
    
    try:
        print(f"Sending test email to: {test_email}")
        await email_service.send_email(test_email, test_subject, test_content)
        print("✓ Email sent successfully!")
        print("Check your inbox - the email should arrive within seconds.")
        return True
    except Exception as e:
        print(f"✗ Failed to send email: {str(e)}")
        return False

if __name__ == "__main__":
    result = asyncio.run(test_email_send())
    sys.exit(0 if result else 1)
