from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import reports, content, users, teams, events
import database  # This ensures tables are created on app startup

app = FastAPI(
    title="Starly by ITC API",
    description="Team management and reporting platform",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(reports.router, prefix="/api/reports", tags=["Reports"])
app.include_router(content.router, prefix="/api/content", tags=["Content"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(teams.router, prefix="/api/teams", tags=["Teams"])
app.include_router(events.router, prefix="/api/events", tags=["Events"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Starly by ITC API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
