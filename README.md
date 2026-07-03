# PredictApp

## Sistema de Gestión de Proyectos con Análisis Predictivo

Proyecto Final de Carrera – Desarrollo de Software, ITLA.

## Descripción

PredictApp es una aplicación web desarrollada para la gestión de proyectos de software con un enfoque en análisis predictivo. El sistema permite administrar proyectos mediante una interfaz web moderna y una API REST desarrollada con FastAPI. Como parte de las fases posteriores del proyecto, se incorporará un modelo de inteligencia artificial capaz de predecir riesgos de retraso y apoyar la toma de decisiones durante el desarrollo.

## Tecnologías utilizadas

### Frontend

* React 19
* Vite
* Tailwind CSS
* React Router DOM
* JavaScript (ES6+)

### Backend

* Python 3.11+
* FastAPI
* SQLAlchemy
* Pydantic
* Uvicorn
* SQLite (desarrollo)
* JWT para autenticación

## Estructura del proyecto

```
PredictApp/
│
├── backend/
│   ├── app/
│   ├── tests/
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── docs/
│
├── README.md
└── .gitignore
```

## Funcionalidades implementadas

* Registro de usuarios.
* Inicio de sesión con JWT.
* Dashboard con métricas.
* Gestión de proyectos (CRUD).
* Análisis predictivo inicial.
* API REST documentada con Swagger.
* Rutas protegidas en frontend.
* Pruebas automatizadas con Pytest.

## Instalación

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

Backend disponible en:

```
http://127.0.0.1:8000
```

Documentación de la API:

```
http://127.0.0.1:8000/docs
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend disponible en:

```
http://localhost:5173
```

## Estado del proyecto

Actualmente el proyecto se encuentra en desarrollo. En esta primera etapa se implementó la arquitectura base del sistema, autenticación mediante JWT, gestión de proyectos, dashboard inicial, análisis predictivo básico y pruebas automatizadas.

## Equipo de desarrollo

* Keren Almonte Guilamo — Frontend, interfaz de usuario y documentación.
* Josue Samuel Campusano — Backend, API REST y análisis predictivo.

## Licencia

Proyecto desarrollado con fines académicos para el Instituto Tecnológico de Las Américas (ITLA).
