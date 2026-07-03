import os

class Settings:
    PROJECT_NAME: str = "PredictApp API"
    VERSION: str = "1.0.0"
    DESCRIPTION: str = "API para gestión de proyectos con análisis predictivo"

    SECRET_KEY: str = os.getenv("SECRET_KEY", "supersecretkey_predictapp_2026")
    ALGORITHM: str = os.getenv("ALGORITHM", "HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))

    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./predictapp.db")

settings = Settings()
