from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import Optional
from pydantic import EmailStr

# User Schemas
class UserBase(BaseModel):
    name: str
    email: EmailStr
    role: str

class UserCreate(UserBase):
    pass

class UserUpdate(BaseModel):
    name: Optional[str] = None
    role: Optional[str] = None
    points: Optional[int] = None

class UserResponse(UserBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    points: int
    last_active: datetime
    created_at: datetime

# Team Schemas
class TeamBase(BaseModel):
    name: str
    leader_id: int

class TeamCreate(TeamBase):
    pass

class TeamUpdate(BaseModel):
    name: Optional[str] = None
    leader_id: Optional[int] = None

class TeamResponse(TeamBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    created_at: datetime
    updated_at: datetime

# Report Schemas
class ReportBase(BaseModel):
    title: str
    submitted_by: str
    status: str
    submission_date: datetime

class ReportCreate(ReportBase):
    report_pdf: Optional[str] = None
    actions: Optional[str] = None

class ReportUpdate(BaseModel):
    title: Optional[str] = None
    status: Optional[str] = None
    actions: Optional[str] = None

class ReportResponse(ReportBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    report_pdf: Optional[str]
    actions: Optional[str]
    created_at: datetime

# Content Schemas
class ContentBase(BaseModel):
    title: str
    content_type: str
    submitted_by: str
    status: str
    submission_date: datetime

class ContentCreate(ContentBase):
    report_pdf: Optional[str] = None

class ContentUpdate(BaseModel):
    title: Optional[str] = None
    status: Optional[str] = None

class ContentResponse(ContentBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    report_pdf: Optional[str]
    created_at: datetime

# Event Schemas
class EventBase(BaseModel):
    event_name: str
    event_type: str
    date: datetime
    location: str

class EventCreate(EventBase):
    pass

class EventUpdate(BaseModel):
    event_name: Optional[str] = None
    date: Optional[datetime] = None
    location: Optional[str] = None
    attendees: Optional[int] = None

class EventResponse(EventBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    attendees: int
    created_at: datetime

# Team Progress Schemas
class TeamProgressBase(BaseModel):
    team_id: int
    week: int
    progress_percentage: float
    submissions_count: int

class TeamProgressCreate(TeamProgressBase):
    pass

class TeamProgressResponse(TeamProgressBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    updated_at: datetime
