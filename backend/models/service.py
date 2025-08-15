from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

class Service(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    full_description: Optional[str] = None
    icon: str
    features: List[str] = []
    price: str
    duration: Optional[str] = None  # Durée du projet
    process: List[str] = []  # Étapes du processus
    technologies: List[str] = []
    is_active: bool = True
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ServiceCreate(BaseModel):
    title: str
    description: str
    full_description: Optional[str] = None
    icon: str
    features: List[str] = []
    price: str
    duration: Optional[str] = None
    process: List[str] = []
    technologies: List[str] = []
    is_active: bool = True
    order: int = 0

class ServiceUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    full_description: Optional[str] = None
    icon: Optional[str] = None
    features: Optional[List[str]] = None
    price: Optional[str] = None
    duration: Optional[str] = None
    process: Optional[List[str]] = None
    technologies: Optional[List[str]] = None
    is_active: Optional[bool] = None
    order: Optional[int] = None

class ServiceResponse(BaseModel):
    id: str
    title: str
    description: str
    full_description: Optional[str]
    icon: str
    features: List[str]
    price: str
    duration: Optional[str]
    process: List[str]
    technologies: List[str]
    is_active: bool
    order: int
    created_at: datetime
    updated_at: datetime