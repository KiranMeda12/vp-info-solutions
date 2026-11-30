from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import uvicorn

from backend.models import DepartmentalEnquiry, CareerApplication, ConsultationBooking
from backend.database import (
    init_db,
    save_enquiry,
    get_all_enquiries,
    save_career_application,
    save_consultation
)

app = FastAPI(
    title="Vinoda Prabhakar Info Solutions - Corporate API",
    description="Backend API for VINODA PRABHAKAR INFO SOLUTIONS PVT. LTD. powering inquiries, departmental bookings, and career submissions.",
    version="1.0.0"
)

# Enable CORS for Next.js frontend (default port 3000) and other origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    init_db()

@app.get("/")
def root():
    return {
        "company": "VINODA PRABHAKAR INFO SOLUTIONS PVT. LTD.",
        "status": "Operational",
        "timestamp": datetime.now().isoformat(),
        "documentation": "/docs"
    }

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "VP Info Solutions Backend API"}

@app.post("/api/enquiry", status_code=status.HTTP_201_CREATED)
def submit_departmental_enquiry(enquiry: DepartmentalEnquiry):
    try:
        enquiry_id = save_enquiry(
            service=enquiry.service,
            full_name=enquiry.fullName,
            contact_info=enquiry.contactInfo,
            requirement=enquiry.requirement
        )
        return {
            "success": True,
            "message": "Your corporate enquiry has been received successfully.",
            "enquiryId": enquiry_id,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to record enquiry: {str(e)}"
        )

@app.get("/api/enquiries")
def list_enquiries():
    return {
        "success": True,
        "enquiries": get_all_enquiries()
    }

@app.post("/api/careers/apply", status_code=status.HTTP_201_CREATED)
def submit_career_application(application: CareerApplication):
    try:
        app_id = save_career_application(
            position=application.position,
            full_name=application.fullName,
            email=str(application.email),
            phone=application.phone,
            qualifications=application.qualifications,
            experience_years=application.experienceYears or "0",
            cover_note=application.coverNote or ""
        )
        return {
            "success": True,
            "message": "Your application has been received by HR Desk.",
            "applicationId": app_id,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to record application: {str(e)}"
        )

@app.post("/api/consultations/book", status_code=status.HTTP_201_CREATED)
def book_consultation(booking: ConsultationBooking):
    try:
        booking_id = save_consultation(
            full_name=booking.fullName,
            phone=booking.phone,
            email=booking.email or "",
            service_division=booking.serviceDivision,
            preferred_date=booking.preferredDate or "",
            notes=booking.notes or ""
        )
        return {
            "success": True,
            "message": "Consultation appointment request logged.",
            "bookingId": booking_id,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to record consultation booking: {str(e)}"
        )

if __name__ == "__main__":
    uvicorn.run("backend.main:app", host="0.0.0.0", port=8000, reload=True)
