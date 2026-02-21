from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.core.database import get_db
from app.models.lead import Lead, LeadStatus
from app.models.campaign import Campaign
from app.models.email_log import EmailLog

router = APIRouter()

@router.get("/dashboard")
def get_dashboard_stats(db: Session = Depends(get_db)):
    total_leads = db.query(Lead).count()
    total_campaigns = db.query(Campaign).count()
    total_emails_sent = db.query(EmailLog).count()
    
    leads_by_status = db.query(
        Lead.status, func.count(Lead.id)
    ).group_by(Lead.status).all()
    
    email_open_rate = 0
    if total_emails_sent > 0:
        opened_emails = db.query(EmailLog).filter(EmailLog.opened_at.isnot(None)).count()
        email_open_rate = (opened_emails / total_emails_sent) * 100
    
    return {
        "total_leads": total_leads,
        "total_campaigns": total_campaigns,
        "total_emails_sent": total_emails_sent,
        "email_open_rate": round(email_open_rate, 2),
        "leads_by_status": {status.value: count for status, count in leads_by_status}
    }
