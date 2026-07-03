from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.sql import func
from app.core.database import Base

class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    description = Column(String(500), default="")
    manager = Column(String(100), nullable=False)
    progress = Column(Float, default=0.0)          # 0-100
    status = Column(String(50), default="Planificación")  # Planificación | En desarrollo | Completado
    risk = Column(String(20), default="Bajo")       # Bajo | Medio | Alto
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
