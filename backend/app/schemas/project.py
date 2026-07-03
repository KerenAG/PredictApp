from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ProjectCreate(BaseModel):
    name: str
    description: Optional[str] = ""
    manager: str
    progress: Optional[float] = 0.0
    status: Optional[str] = "Planificación"
    risk: Optional[str] = "Bajo"

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    manager: Optional[str] = None
    progress: Optional[float] = None
    status: Optional[str] = None
    risk: Optional[str] = None

class ProjectOut(BaseModel):
    id: int
    name: str
    description: str
    manager: str
    progress: float
    status: str
    risk: str
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}
