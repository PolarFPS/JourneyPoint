import os
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session

# DATABASE_URL = "sqlite:///./users.db"
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://jp_user:2ENcVHbXGRiLwXU74KxK59LrUm178mhG@dpg-cut3q07noe9s7396gfrg-a.oregon-postgres.render.com/jp_db")

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
