from fastapi import FastAPI
from app.api.routes.auth import router as auth_router
from app.models.user import Base
from app.api.dependencies import engine

app = FastAPI()

# Create database tables
Base.metadata.create_all(bind=engine)

# Include authentication routes
app.include_router(auth_router, prefix="/auth")
