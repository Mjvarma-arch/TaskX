from fastapi import FastAPI

app = FastAPI(
    title="TaskX API",
    description="API for TaskX, a task management application.",
    version="1.0.0",

)

@app.get("/")
def root():
    return {
        "message": "Welcome to the TaskX API!"
    }