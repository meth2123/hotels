from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
import uuid

class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    position: str
    company: str
    avatar: Optional[str] = None
    rating: int = Field(ge=1, le=5)
    text: str
    project_id: Optional[str] = None  # Référence au projet
    is_visible: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class TestimonialCreate(BaseModel):
    name: str
    position: str
    company: str
    avatar: Optional[str] = None
    rating: int = Field(ge=1, le=5)
    text: str
    project_id: Optional[str] = None
    is_visible: bool = True

class TestimonialUpdate(BaseModel):
    name: Optional[str] = None
    position: Optional[str] = None
    company: Optional[str] = None
    avatar: Optional[str] = None
    rating: Optional[int] = Field(None, ge=1, le=5)
    text: Optional[str] = None
    project_id: Optional[str] = None
    is_visible: Optional[bool] = None

class TestimonialResponse(BaseModel):
    id: str
    name: str
    position: str
    company: str
    avatar: Optional[str]
    rating: int
    text: str
    project_id: Optional[str]
    is_visible: bool
    created_at: datetime
    updated_at: datetime