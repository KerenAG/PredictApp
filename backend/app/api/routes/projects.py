"""
Controlador de proyectos.
Expone el CRUD completo y endpoints de dashboard/predictivo.
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.schemas.project import ProjectCreate, ProjectUpdate, ProjectOut
from app.services.project_service import (
    get_all_projects, get_project_by_id, create_project,
    update_project, delete_project, get_dashboard_stats, get_predictive_analysis
)
from app.services.auth_service import get_current_user
from app.models.user import User

router = APIRouter(prefix="/projects", tags=["Proyectos"])

@router.get("/", response_model=List[ProjectOut])
def list_projects(db: Session = Depends(get_db)):
    """Lista todos los proyectos."""
    return get_all_projects(db)

@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):
    """Estadísticas generales para el dashboard."""
    return get_dashboard_stats(db)

@router.get("/predictive")
def predictive(db: Session = Depends(get_db)):
    """Análisis predictivo de todos los proyectos."""
    return get_predictive_analysis(db)

@router.get("/{project_id}", response_model=ProjectOut)
def get_project(project_id: int, db: Session = Depends(get_db)):
    """Obtiene un proyecto por ID."""
    return get_project_by_id(project_id, db)

@router.post("/", response_model=ProjectOut, status_code=201)
def create(
    data: ProjectCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Crea un nuevo proyecto (requiere autenticación)."""
    return create_project(data, current_user.id, db)

@router.put("/{project_id}", response_model=ProjectOut)
def update(
    project_id: int,
    data: ProjectUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Actualiza un proyecto existente (requiere autenticación)."""
    return update_project(project_id, data, db)

@router.delete("/{project_id}")
def delete(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Elimina un proyecto (requiere autenticación)."""
    return delete_project(project_id, db)
