from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
from app.models.lead import LeadStatus

class LeadBase(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    company: Optional[str] = None
    phone: Optional[str] = None
    source: Optional[str] = None
    notes: Optional[str] = None

class LeadCreate(LeadBase):
    pass

class LeadUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    email: Optional[EmailStr] = None
    company: Optional[str] = None
    phone: Optional[str] = None
    status: Optional[LeadStatus] = None
    source: Optional[str] = None
    notes: Optional[str] = None
    score: Optional[int] = None

class LeadResponse(LeadBase):
    id: int
    status: LeadStatus
    score: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True
