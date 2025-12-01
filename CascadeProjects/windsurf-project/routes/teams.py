from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Team, TeamProgress
from schemas import TeamCreate, TeamUpdate, TeamResponse, TeamProgressResponse
from typing import List

router = APIRouter()

@router.get("/", response_model=List[TeamResponse])
def get_teams(db: Session = Depends(get_db)):
    """Get all teams"""
    teams = db.query(Team).all()
    return teams

@router.post("/", response_model=TeamResponse)
def create_team(team: TeamCreate, db: Session = Depends(get_db)):
    """Create a new team"""
    db_team = Team(**team.model_dump())
    db.add(db_team)
    db.commit()
    db.refresh(db_team)
    return db_team

@router.get("/{team_id}", response_model=TeamResponse)
def get_team(team_id: int, db: Session = Depends(get_db)):
    """Get team by ID"""
    team = db.query(Team).filter(Team.id == team_id).first()
    if not team:
        raise HTTPException(status_code=404, detail="Team not found")
    return team

@router.put("/{team_id}", response_model=TeamResponse)
def update_team(team_id: int, team: TeamUpdate, db: Session = Depends(get_db)):
    """Update team"""
    db_team = db.query(Team).filter(Team.id == team_id).first()
    if not db_team:
        raise HTTPException(status_code=404, detail="Team not found")
    
    update_data = team.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_team, key, value)
    
    db.add(db_team)
    db.commit()
    db.refresh(db_team)
    return db_team

@router.delete("/{team_id}")
def delete_team(team_id: int, db: Session = Depends(get_db)):
    """Delete team"""
    db_team = db.query(Team).filter(Team.id == team_id).first()
    if not db_team:
        raise HTTPException(status_code=404, detail="Team not found")
    
    db.delete(db_team)
    db.commit()
    return {"message": "Team deleted successfully"}

@router.get("/{team_id}/progress", response_model=List[TeamProgressResponse])
def get_team_progress(team_id: int, db: Session = Depends(get_db)):
    """Get team progress by week"""
    progress = db.query(TeamProgress).filter(TeamProgress.team_id == team_id).all()
    if not progress:
        raise HTTPException(status_code=404, detail="No progress data found for this team")
    return progress

@router.post("/{team_id}/progress", response_model=TeamProgressResponse)
def create_team_progress(team_id: int, progress_data: dict, db: Session = Depends(get_db)):
    """Create team progress record"""
    db_progress = TeamProgress(team_id=team_id, **progress_data)
    db.add(db_progress)
    db.commit()
    db.refresh(db_progress)
    return db_progress
