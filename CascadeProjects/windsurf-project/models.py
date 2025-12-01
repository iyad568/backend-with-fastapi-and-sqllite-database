from sqlalchemy import Column, Integer, String, DateTime, Boolean, Float, ForeignKey, Enum
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime
import enum

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    role = Column(String)  # Admin, Member, Co-Leader, Leader
    points = Column(Integer, default=0)
    last_active = Column(DateTime, default=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)

class Team(Base):
    __tablename__ = "teams"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    leader_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class Report(Base):
    __tablename__ = "reports"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    submitted_by = Column(String)
    status = Column(String)  # Submitted, Pending, Late
    submission_date = Column(DateTime)
    report_pdf = Column(String, nullable=True)
    actions = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Content(Base):
    __tablename__ = "content"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    content_type = Column(String)  # Video, Document, etc.
    submitted_by = Column(String)
    status = Column(String)  # Submitted, Late, Pending
    submission_date = Column(DateTime)
    report_pdf = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Event(Base):
    __tablename__ = "events"
    
    id = Column(Integer, primary_key=True, index=True)
    event_name = Column(String, index=True)
    event_type = Column(String)  # Workshop, Challenge
    date = Column(DateTime)
    location = Column(String)
    attendees = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

class TeamProgress(Base):
    __tablename__ = "team_progress"
    
    id = Column(Integer, primary_key=True, index=True)
    team_id = Column(Integer, ForeignKey("teams.id"))
    week = Column(Integer)
    progress_percentage = Column(Float)
    submissions_count = Column(Integer)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
