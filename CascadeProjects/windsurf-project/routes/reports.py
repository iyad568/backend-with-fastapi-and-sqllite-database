from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form
from sqlalchemy.orm import Session
from database import get_db
from models import Report
from schemas import ReportCreate, ReportUpdate, ReportResponse
from typing import List, Optional
import os
import shutil
from datetime import datetime

router = APIRouter()

@router.get("/", response_model=List[ReportResponse])
def get_reports(db: Session = Depends(get_db)):
    """Get all reports"""
    reports = db.query(Report).all()
    return reports
@router.post("/", response_model=ReportResponse)
async def create_report(
    title: str = Form(...),
    submitted_by: str = Form(...),
    status: str = Form(...),
    submission_date: str = Form(...),
    actions: Optional[str] = Form(None),
    report_pdf: UploadFile = File(None),
    db: Session = Depends(get_db)
):
    upload_dir = "uploads/reports"
    os.makedirs(upload_dir, exist_ok=True)

    pdf_path = None

    # -------------------------
    # Handle PDF Upload
    # -------------------------
    if report_pdf:
        if report_pdf.content_type != "application/pdf":
            raise HTTPException(status_code=400, detail="Uploaded file must be a PDF")

        filename = os.path.basename(report_pdf.filename)
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_")
        filename = timestamp + filename

        pdf_path = os.path.join(upload_dir, filename)

        with open(pdf_path, "wb") as buffer:
            shutil.copyfileobj(report_pdf.file, buffer)

    # -------------------------
    # Parse submission date
    # -------------------------
    try:
        submission_datetime = datetime.fromisoformat(submission_date)
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Invalid submission_date format. Use ISO format (YYYY-MM-DD or YYYY-MM-DD HH:MM:SS)"
        )

    # -------------------------
    # Save to DB
    # -------------------------
    db_report = Report(
        title=title,
        submitted_by=submitted_by,
        status=status,
        submission_date=submission_datetime,
        report_pdf=pdf_path,
        actions=actions
    )

    db.add(db_report)
    db.commit()
    db.refresh(db_report)

    return db_report

@router.get("/{report_id}", response_model=ReportResponse)
def get_report(report_id: int, db: Session = Depends(get_db)):
    """Get report by ID"""
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    return report

@router.put("/{report_id}", response_model=ReportResponse)
def update_report(report_id: int, report: ReportUpdate, db: Session = Depends(get_db)):
    """Update a report"""
    db_report = db.query(Report).filter(Report.id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    update_data = report.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_report, key, value)
    
    db.add(db_report)
    db.commit()
    db.refresh(db_report)
    return db_report

@router.delete("/{report_id}")
def delete_report(report_id: int, db: Session = Depends(get_db)):
    """Delete a report"""
    db_report = db.query(Report).filter(Report.id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    # Delete PDF file if it exists
    if db_report.report_pdf and os.path.exists(db_report.report_pdf):
        os.remove(db_report.report_pdf)
    
    db.delete(db_report)
    db.commit()
    return {"message": "Report deleted successfully"}

@router.get("/{report_id}/download")
def download_report_pdf(report_id: int, db: Session = Depends(get_db)):
    """Download report PDF"""
    from fastapi.responses import FileResponse
    
    db_report = db.query(Report).filter(Report.id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    if not db_report.report_pdf or not os.path.exists(db_report.report_pdf):
        raise HTTPException(status_code=404, detail="PDF file not found")
    
    return FileResponse(
        path=db_report.report_pdf,
        filename=os.path.basename(db_report.report_pdf),
        media_type="application/pdf"
    )
