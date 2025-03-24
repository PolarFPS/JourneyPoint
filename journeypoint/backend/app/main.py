import os
import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.auth import router as auth_router
from app.api.routes.forum import router as forum_router
from app.models.user import Base
from app.models.forum import Base as ForumBase
from app.api.dependencies import engine

app = FastAPI()

# enable CORS for frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://www.journeypoint.ddnsfree.com", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
Base.metadata.create_all(bind=engine)
ForumBase.metadata.create_all(bind=engine)

# Include authentication routes
app.include_router(auth_router, prefix="/auth")
app.include_router(forum_router, prefix="/api")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))
