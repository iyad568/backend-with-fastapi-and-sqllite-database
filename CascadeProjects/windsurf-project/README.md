# Starly by ITC - FastAPI Backend

A comprehensive team management and reporting platform API built with FastAPI.

## Features

- **Reports Management** - Create, track, and manage team reports
- **Content Management** - Manage content submissions and reviews
- **Users Management** - User roles and permissions
- **Teams Management** - Team creation and progress tracking
- **Events Management** - Workshop and challenge event management

## Project Structure

```
.
├── main.py                 # Main FastAPI application
├── models.py              # SQLAlchemy database models
├── schemas.py             # Pydantic request/response schemas
├── database.py            # Database configuration
├── requirements.txt       # Python dependencies
├── routes/
│   ├── __init__.py
│   ├── reports.py        # Reports endpoints
│   ├── content.py        # Content endpoints
│   ├── users.py          # Users endpoints
│   ├── teams.py          # Teams endpoints
│   └── events.py         # Events endpoints
└── README.md
```

## Installation

1. **Clone or navigate to the project directory**

2. **Create a virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

## Running the Application

```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Interactive API Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Reports
- `GET /api/reports` - Get all reports
- `POST /api/reports` - Create report
- `GET /api/reports/{id}` - Get report by ID
- `PUT /api/reports/{id}` - Update report
- `DELETE /api/reports/{id}` - Delete report

### Content
- `GET /api/content` - Get all content
- `POST /api/content` - Create content
- `GET /api/content/{id}` - Get content by ID
- `PUT /api/content/{id}` - Update content
- `DELETE /api/content/{id}` - Delete content

### Users
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Teams
- `GET /api/teams` - Get all teams
- `POST /api/teams` - Create team
- `GET /api/teams/{id}` - Get team by ID
- `PUT /api/teams/{id}` - Update team
- `DELETE /api/teams/{id}` - Delete team
- `GET /api/teams/{id}/progress` - Get team progress
- `POST /api/teams/{id}/progress` - Create progress record

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create event
- `GET /api/events/{id}` - Get event by ID
- `PUT /api/events/{id}` - Update event
- `DELETE /api/events/{id}` - Delete event

## Database

The application uses SQLite by default. To use PostgreSQL or MySQL, update the `SQLALCHEMY_DATABASE_URL` in `database.py`:

**PostgreSQL:**
```python
SQLALCHEMY_DATABASE_URL = "postgresql://user:password@localhost/starly_db"
```

**MySQL:**
```python
SQLALCHEMY_DATABASE_URL = "mysql+pymysql://user:password@localhost/starly_db"
```

## Environment Variables

Create a `.env` file for configuration:
```
DATABASE_URL=sqlite:///./starly.db
DEBUG=True
```

## Development

To run with auto-reload:
```bash
uvicorn main:app --reload
```

## Notes

- All timestamps are in UTC
- CORS is enabled for all origins (configure as needed for production)
- Database tables are created automatically on first run
