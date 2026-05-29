from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.database import engine, Base
from app.db import models
from app.routers import auth, tasks

# Automatically create tables for SQLite/PostgreSQL on start
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="TaskX API",
    description="API for TaskX, a task management application.",
    version="1.0.0",
)

# CORS middleware configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For dev purposes. Can change to specific origins in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/v1")
app.include_router(tasks.router, prefix="/api/v1")

@app.get("/")
def root():
    return {
        "message": "Welcome to the TaskX API!",
        "docs_url": "/docs"
    }