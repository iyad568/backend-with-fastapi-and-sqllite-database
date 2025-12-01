from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Content
from schemas import ContentCreate, ContentUpdate, ContentResponse
from typing import List

router = APIRouter()

@router.get("/", response_model=List[ContentResponse])
def get_content(db: Session = Depends(get_db)):
    """Get all content"""
    content = db.query(Content).all()
    return content

@router.post("/", response_model=ContentResponse)
def create_content(content: ContentCreate, db: Session = Depends(get_db)):
    """Create new content"""
    db_content = Content(**content.model_dump())
    db.add(db_content)
    db.commit()
    db.refresh(db_content)
    return db_content

@router.get("/{content_id}", response_model=ContentResponse)
def get_content_by_id(content_id: int, db: Session = Depends(get_db)):
    """Get content by ID"""
    content = db.query(Content).filter(Content.id == content_id).first()
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    return content

@router.put("/{content_id}", response_model=ContentResponse)
def update_content(content_id: int, content: ContentUpdate, db: Session = Depends(get_db)):
    """Update content"""
    db_content = db.query(Content).filter(Content.id == content_id).first()
    if not db_content:
        raise HTTPException(status_code=404, detail="Content not found")
    
    update_data = content.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_content, key, value)
    
    db.add(db_content)
    db.commit()
    db.refresh(db_content)
    return db_content

@router.delete("/{content_id}")
def delete_content(content_id: int, db: Session = Depends(get_db)):
    """Delete content"""
    db_content = db.query(Content).filter(Content.id == content_id).first()
    if not db_content:
        raise HTTPException(status_code=404, detail="Content not found")
    
    db.delete(db_content)
    db.commit()
    return {"message": "Content deleted successfully"}
