import os
from dotenv import load_dotenv

# Load env variables from a .env file if it exists
load_dotenv()

class Settings:
    PROJECT_NAME: str = "TaskX API"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "super-secret-key-change-this-in-production-1234567890")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "1440"))  # 24 hours
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./taskx.db")

settings = Settings()
