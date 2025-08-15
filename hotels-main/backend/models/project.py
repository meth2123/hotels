from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime
import uuid

class Client(BaseModel):
    name: str
    position: str
    company: str

class Results(BaseModel):
    reservation_increase: Optional[float] = None  # % d'augmentation
    traffic_increase: Optional[float] = None
    conversion_rate: Optional[float] = None

class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    type: str  # 'luxury', 'business', 'resort', 'boutique'
    location: str
    image: str  # URL de l'image principale
    images: List[str] = []  # Galerie d'images
    description: str
    full_description: Optional[str] = None
    features: List[str] = []
    technologies: List[str] = []
    budget: str  # 'luxury', 'premium', 'standard'
    price: Optional[float] = None  # Prix en FCFA
    year: str
    url: Optional[str] = None
    status: str = "completed"  # 'completed', 'in-progress', 'planned'
    client: Optional[Client] = None
    results: Optional[Results] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    is_visible: bool = True

class ProjectCreate(BaseModel):
    name: str
    type: str
    location: str
    image: str
    images: List[str] = []
    description: str
    full_description: Optional[str] = None
    features: List[str] = []
    technologies: List[str] = []
    budget: str
    price: Optional[float] = None
    year: str
    url: Optional[str] = None
    status: str = "completed"
    client: Optional[Client] = None
    results: Optional[Results] = None
    is_visible: bool = True

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    type: Optional[str] = None
    location: Optional[str] = None
    image: Optional[str] = None
    images: Optional[List[str]] = None
    description: Optional[str] = None
    full_description: Optional[str] = None
    features: Optional[List[str]] = None
    technologies: Optional[List[str]] = None
    budget: Optional[str] = None
    price: Optional[float] = None
    year: Optional[str] = None
    url: Optional[str] = None
    status: Optional[str] = None
    client: Optional[Client] = None
    results: Optional[Results] = None
    is_visible: Optional[bool] = None

class ProjectResponse(BaseModel):
    id: str
    name: str
    type: str
    location: str
    image: str
    images: List[str]
    description: str
    full_description: Optional[str]
    features: List[str]
    technologies: List[str]
    budget: str
    price: Optional[float]
    year: str
    url: Optional[str]
    status: str
    client: Optional[Client]
    results: Optional[Results]
    created_at: datetime
    updated_at: datetime
    is_visible: bool