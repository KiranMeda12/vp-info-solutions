from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class DepartmentalEnquiry(BaseModel):
    service: str = Field(..., description="Selected service division")
    fullName: str = Field(..., min_length=2, description="Full name or company name")
    contactInfo: str = Field(..., min_length=5, description="Phone number or email address")
    requirement: str = Field(..., min_length=5, description="Brief requirement details")
    createdAt: Optional[datetime] = None

class CareerApplication(BaseModel):
    position: str = Field(..., description="Applied position title")
    fullName: str = Field(..., min_length=2)
    email: str = Field(..., min_length=5)
    phone: str
    qualifications: str
    experienceYears: Optional[str] = "0"
    coverNote: Optional[str] = None
    createdAt: Optional[datetime] = None

class ConsultationBooking(BaseModel):
    fullName: str
    phone: str
    email: Optional[str] = None
    serviceDivision: str
    preferredDate: Optional[str] = None
    notes: Optional[str] = None
    createdAt: Optional[datetime] = None
