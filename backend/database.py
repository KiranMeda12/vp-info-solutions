import sqlite3
import os
from datetime import datetime
from typing import List, Dict, Any

DB_PATH = os.path.join(os.path.dirname(__file__), "vp_corporate.db")

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Enquiries table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS enquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        service TEXT NOT NULL,
        full_name TEXT NOT NULL,
        contact_info TEXT NOT NULL,
        requirement TEXT NOT NULL,
        status TEXT DEFAULT 'New',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)
    
    # Career applications table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS career_applications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        position TEXT NOT NULL,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        qualifications TEXT NOT NULL,
        experience_years TEXT,
        cover_note TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)
    
    # Consultation requests table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS consultations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT,
        service_division TEXT NOT NULL,
        preferred_date TEXT,
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)
    
    conn.commit()
    conn.close()

def save_enquiry(service: str, full_name: str, contact_info: str, requirement: str) -> int:
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO enquiries (service, full_name, contact_info, requirement) VALUES (?, ?, ?, ?)",
        (service, full_name, contact_info, requirement)
    )
    enquiry_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return enquiry_id

def get_all_enquiries() -> List[Dict[str, Any]]:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM enquiries ORDER BY id DESC")
    rows = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return rows

def save_career_application(position: str, full_name: str, email: str, phone: str, qualifications: str, experience_years: str, cover_note: str) -> int:
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO career_applications (position, full_name, email, phone, qualifications, experience_years, cover_note) VALUES (?, ?, ?, ?, ?, ?, ?)",
        (position, full_name, email, phone, qualifications, experience_years, cover_note)
    )
    app_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return app_id

def save_consultation(full_name: str, phone: str, email: str, service_division: str, preferred_date: str, notes: str) -> int:
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO consultations (full_name, phone, email, service_division, preferred_date, notes) VALUES (?, ?, ?, ?, ?, ?)",
        (full_name, phone, email, service_division, preferred_date, notes)
    )
    booking_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return booking_id
