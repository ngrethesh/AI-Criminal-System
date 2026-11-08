from fastapi import FastAPI

from app.api.cases import router as cases_router
from app.api.entities import router as entities_router
from app.api.relationships import router as relationships_router
from app.database import test_database_connection


app = FastAPI(
    title="AI Criminal Network Analysis System",
    description="AI-powered investigative network analysis platform",
    version="1.0.0",
)


# API Routers
app.include_router(cases_router)
app.include_router(entities_router)
app.include_router(relationships_router)


@app.get("/")
def root():
    return {
        "message": "AI Criminal Network Analysis System API",
        "status": "running",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "backend",
    }


@app.get("/health/database")
def database_health_check():
    return {
        "database": "connected",
        "status": "healthy",
        "connection_test": test_database_connection(),
    }