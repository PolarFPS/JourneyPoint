from pydantic import BaseModel, HttpUrl
from typing import Optional


class UserUpdate(BaseModel):
    bio: Optional[str] = None
    profile_picture: Optional[str] = None
    add_follower: Optional[str] = None
    add_following: Optional[str] = None
