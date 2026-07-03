"""
Controlador de autenticación.
Solo maneja HTTP: recibe requests, llama al servicio, retorna respuestas.
"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.user import UserRegister, UserLogin, UserOut, TokenOut
from app.services.auth_service import register_user, login_user, get_current_user
from app.models.user import User

router = APIRouter(prefix="/auth", tags=["Autenticación"])

@router.post("/register", response_model=UserOut, status_code=201)
def register(data: UserRegister, db: Session = Depends(get_db)):
    """Registra un nuevo usuario en el sistema."""
    return register_user(data, db)

@router.post("/login", response_model=TokenOut)
def login(data: UserLogin, db: Session = Depends(get_db)):
    """Autentica un usuario y retorna un token JWT."""
    return login_user(data, db)

@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)):
    """Retorna los datos del usuario autenticado (requiere token)."""
    return current_user

@router.get("/status")
def auth_status():
    """Health check del módulo de autenticación."""
    return {"status": "ok", "message": "Auth module activo"}
