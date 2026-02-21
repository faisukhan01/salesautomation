import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from app.core.config import settings
from app.models.campaign import Campaign
from app.models.lead import Lead
from app.models.email_log import EmailLog
from sqlalchemy.orm import Session
import logging
from typing import Optional

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self._smtp_client: Optional[aiosmtplib.SMTP] = None
    async def generate_email_content(self, lead_name: str, company: str, purpose: str, tone: str = "professional") -> str:
        """Generate comprehensive AI-powered email content"""
        try:
            from openai import OpenAI
            client = OpenAI(api_key=settings.OPENAI_API_KEY)
            
            prompt = f"""You are an expert sales copywriter. Generate a compelling, professional sales email with the following details:

Lead Name: {lead_name}
Company: {company}
Purpose: {purpose}
Tone: {tone}

Requirements:
- Write a complete, well-structured email (300-500 words)
- Include a strong opening that captures attention
- Clearly explain the value proposition
- Address potential pain points
- Include specific benefits and features
- Add a clear call-to-action
- Use persuasive but authentic language
- Make it personalized and engaging
- Include proper email formatting with paragraphs
- End with a professional signature placeholder

Generate ONLY the email body content, no subject line."""
            
            response = client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You are an expert sales copywriter who creates compelling, conversion-focused email content."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=1500,
                temperature=0.7
            )
            return response.choices[0].message.content
        except Exception as e:
            logger.error(f"AI generation failed: {str(e)}")
            return f"""Hi {lead_name},

I hope this email finds you well. I'm reaching out from our team because I believe we can help {company} achieve significant growth.

We specialize in {purpose} and have helped numerous companies like yours streamline their operations and increase efficiency by up to 40%.

Here's what we can offer:
• Customized solutions tailored to your specific needs
• Proven track record with industry-leading companies
• Dedicated support team available 24/7
• Seamless integration with your existing systems

I'd love to schedule a brief 15-minute call to discuss how we can help {company} reach its goals.

Are you available for a quick chat this week?

Best regards,
[Your Name]"""
    
    async def generate_subject_line(self, purpose: str, company: str = "") -> str:
        """Generate compelling email subject line"""
        try:
            from openai import OpenAI
            client = OpenAI(api_key=settings.OPENAI_API_KEY)
            
            prompt = f"""Generate 1 compelling email subject line for a sales email about: {purpose}
Company: {company if company else "potential client"}

Requirements:
- Keep it under 60 characters
- Make it attention-grabbing
- Create curiosity or urgency
- Be professional and authentic
- No clickbait

Return ONLY the subject line, nothing else."""
            
            response = client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[{"role": "user", "content": prompt}],
                max_tokens=50,
                temperature=0.8
            )
            return response.choices[0].message.content.strip().strip('"')
        except Exception as e:
            logger.error(f"Subject generation failed: {str(e)}")
            return f"Quick question about {purpose}"
    
    async def get_smtp_connection(self):
        """Get or create persistent SMTP connection"""
        if self._smtp_client is None or not self._smtp_client.is_connected:
            try:
                password = settings.SMTP_PASSWORD.replace(' ', '')
                self._smtp_client = aiosmtplib.SMTP(
                    hostname=settings.SMTP_HOST,
                    port=settings.SMTP_PORT,
                    timeout=60
                )
                await self._smtp_client.connect()
                await self._smtp_client.starttls()
                await self._smtp_client.login(settings.SMTP_USER, password)
                logger.info("✓ SMTP connection established")
            except Exception as e:
                logger.error(f"✗ SMTP connection failed: {str(e)}")
                self._smtp_client = None
                raise e
        return self._smtp_client
    
    async def send_email(self, to_email: str, subject: str, content: str):
        """Send email using persistent SMTP connection - sends immediately"""
        try:
            logger.info(f"Starting to send email to {to_email}")
            
            # Get persistent SMTP connection
            smtp = await self.get_smtp_connection()
            
            # Create message
            message = MIMEMultipart("alternative")
            message["From"] = settings.SMTP_USER
            message["To"] = to_email
            message["Subject"] = subject
            
            # Add HTML content with better formatting
            html_content = f"""
            <html>
                <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                    {content.replace(chr(10), '<br>')}
                </body>
            </html>
            """
            html_part = MIMEText(html_content, "html")
            message.attach(html_part)
            
            # Send email using persistent connection
            await smtp.send_message(message)
            logger.info(f"✓ Email sent successfully to {to_email}")
            return True
        except Exception as e:
            logger.error(f"✗ Failed to send email to {to_email}: {str(e)}")
            # Reset connection on error
            self._smtp_client = None
            raise e
    
    async def close_connection(self):
        """Close SMTP connection"""
        if self._smtp_client and self._smtp_client.is_connected:
            await self._smtp_client.quit()
            self._smtp_client = None
            logger.info("SMTP connection closed")
    
    async def send_campaign_emails(self, campaign_id: int, lead_ids: list, db: Session):
        """Send campaign emails immediately to all selected leads"""
        logger.info(f"Starting campaign email send: Campaign {campaign_id}, {len(lead_ids)} leads")
        
        campaign = db.query(Campaign).filter(Campaign.id == campaign_id).first()
        if not campaign:
            logger.error(f"Campaign {campaign_id} not found")
            return {"error": "Campaign not found"}
        
        sent_count = 0
        failed_count = 0
        errors = []
        
        # Send emails immediately one by one
        for lead_id in lead_ids:
            lead = db.query(Lead).filter(Lead.id == lead_id).first()
            if lead:
                try:
                    logger.info(f"Sending email to {lead.email} (Lead ID: {lead_id})")
                    
                    # Send email immediately
                    await self.send_email(lead.email, campaign.subject, campaign.content)
                    
                    # Log success
                    email_log = EmailLog(
                        campaign_id=campaign_id,
                        lead_id=lead_id,
                        subject=campaign.subject,
                        content=campaign.content,
                        status="sent"
                    )
                    db.add(email_log)
                    db.flush()  # Flush immediately to database
                    sent_count += 1
                    logger.info(f"✓ Email sent successfully to {lead.email}")
                    
                except Exception as e:
                    error_msg = str(e)
                    logger.error(f"✗ Failed to send email to {lead.email}: {error_msg}")
                    
                    # Log failure
                    email_log = EmailLog(
                        campaign_id=campaign_id,
                        lead_id=lead_id,
                        subject=campaign.subject,
                        content=campaign.content,
                        status="failed",
                        error_message=error_msg
                    )
                    db.add(email_log)
                    db.flush()  # Flush immediately to database
                    failed_count += 1
                    errors.append(f"{lead.email}: {error_msg}")
            else:
                logger.warning(f"Lead {lead_id} not found")
        
        # Update campaign stats
        campaign.sent_count += sent_count
        db.commit()
        
        logger.info(f"Campaign send complete: {sent_count} sent, {failed_count} failed")
        
        return {
            "sent": sent_count, 
            "failed": failed_count,
            "total": len(lead_ids),
            "errors": errors if errors else None
        }
