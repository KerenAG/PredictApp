"""
Servicio de proyectos.
Toda la lógica CRUD de proyectos vive aquí.
"""
from sqlalchemy.orm import Session
from fastapi import HTTPException
from app.models.project import Project
from app.schemas.project import ProjectCreate, ProjectUpdate

def get_all_projects(db: Session) -> list[Project]:
    return db.query(Project).order_by(Project.created_at.desc()).all()

def get_project_by_id(project_id: int, db: Session) -> Project:
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Proyecto no encontrado")
    return project

def create_project(data: ProjectCreate, owner_id: int, db: Session) -> Project:
    project = Project(**data.model_dump(), owner_id=owner_id)
    db.add(project)
    db.commit()
    db.refresh(project)
    return project

def update_project(project_id: int, data: ProjectUpdate, db: Session) -> Project:
    project = get_project_by_id(project_id, db)
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project

def delete_project(project_id: int, db: Session) -> dict:
    project = get_project_by_id(project_id, db)
    db.delete(project)
    db.commit()
    return {"message": f"Proyecto '{project.name}' eliminado"}

def get_dashboard_stats(db: Session) -> dict:
    """Calcula métricas para el dashboard."""
    projects = db.query(Project).all()
    total = len(projects)
    active = sum(1 for p in projects if p.status == "En desarrollo")
    risks = sum(1 for p in projects if p.risk == "Alto")
    avg_progress = round(sum(p.progress for p in projects) / total, 1) if total else 0
    return {
        "total_projects": total,
        "active_projects": active,
        "risks_detected": risks,
        "average_progress": avg_progress,
    }

def get_predictive_analysis(db: Session) -> list[dict]:
    """Genera análisis predictivo simple basado en progreso y estado."""
    projects = db.query(Project).all()
    results = []
    for p in projects:
        if p.risk == "Alto":
            probability = 75 + (100 - p.progress) * 0.2
            rec = "Requiere atención inmediata"
        elif p.risk == "Medio":
            probability = 40 + (100 - p.progress) * 0.1
            rec = "Seguimiento recomendado"
        else:
            probability = max(5, (100 - p.progress) * 0.1)
            rec = "Evolución estable"
        results.append({
            "project": p.name,
            "progress": p.progress,
            "risk": p.risk,
            "delay_probability": round(min(probability, 99), 1),
            "recommendation": rec,
        })
    return results
