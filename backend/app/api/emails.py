from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.services.email_service import EmailService
from pydantic import BaseModel
from typing import Optional

router = APIRouter()

class EmailGenerateRequest(BaseModel):
    lead_name: str
    company: str
    purpose: str
    tone: Optional[str] = "professional"

class SubjectGenerateRequest(BaseModel):
    purpose: str
    company: Optional[str] = ""

class EmailSendRequest(BaseModel):
    campaign_id: int
    lead_ids: list[int]

@router.post("/generate")
async def generate_email(request: EmailGenerateRequest):
    email_service = EmailService()
    content = await email_service.generate_email_content(
        lead_name=request.lead_name,
        company=request.company,
        purpose=request.purpose,
        tone=request.tone
    )
    return {"content": content}

@router.post("/generate-subject")
async def generate_subject(request: SubjectGenerateRequest):
    email_service = EmailService()
    subject = await email_service.generate_subject_line(
        purpose=request.purpose,
        company=request.company
    )
    return {"subject": subject}

@router.post("/send")
async def send_emails(request: EmailSendRequest, db: Session = Depends(get_db)):
    email_service = EmailService()
    try:
        result = await email_service.send_campaign_emails(
            campaign_id=request.campaign_id,
            lead_ids=request.lead_ids,
            db=db
        )
        return result
    finally:
        # Close SMTP connection after sending
        await email_service.close_connection()
