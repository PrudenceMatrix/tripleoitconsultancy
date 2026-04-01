from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routes.auth import router as auth_router
from app.routes.leads import router as leads_router
from app.routes.projects import router as projects_router
from app.routes.services import router as services_router
from app.models import user, lead, project, service

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="TripleO IT Consultancy API",
    description="Backend API for TripleO IT Consultancy Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://tripleoconsultancy.vercel.app",
        "https://tripleoitconsultancy.vercel.app",
        "https://triple0businessporfolio.vercel.app",
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(leads_router)
app.include_router(projects_router)
app.include_router(services_router)

@app.get("/")
def root():
    return {"message": "TripleO IT Consultancy API is live", "status": "healthy"}

@app.get("/health")
def health():
    return {"status": "ok"}