from sqlalchemy import Column, Integer, String, ForeignKey, Date
from sqlalchemy.orm import relationship, declarative_base
from sqlalchemy.dialects.postgresql import ARRAY, JSONB
from sqlalchemy.ext.mutable import MutableList
from sqlalchemy.sql import func

Base = declarative_base()


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    dob = Column(Date, nullable=False)
    country_of_origin = Column(String, nullable=False)

    followers = Column(MutableList.as_mutable(ARRAY(String)), default=[])
    following = Column(MutableList.as_mutable(ARRAY(String)), default=[])
    bio = Column(String, nullable=True)
    profile_picture = Column(String, nullable=True)

    profile = relationship("UserProfile", uselist=False, back_populates="user", cascade="all, delete")


class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, ForeignKey("users.username", ondelete="CASCADE"), unique=True, nullable=False)
    following = Column(Integer, default=0)
    followers = Column(Integer, default=0)
    bio = Column(String, nullable=True)
    profile_picture = Column(String, nullable=True)

    user = relationship("User", back_populates="profile")


