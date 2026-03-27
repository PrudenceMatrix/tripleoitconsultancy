from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.service import Service
from pydantic import BaseModel
from typing import Optional

router = APIRouter(prefix="/services", tags=["Services"])

class ServiceCreate(BaseModel):
    title: str
    slug: str
    description: Optional[str] = None
    category: Optional[str] = None
    is_featured: bool = False
    starting_price: Optional[float] = None

class ServiceOut(BaseModel):
    id: int
    title: str
    slug: str
    description: Optional[str]
    category: Optional[str]
    is_featured: bool
    starting_price: Optional[float]
    is_active: bool

    class Config:
        from_attributes = True

# Public — anyone sees services
@router.get("/", response_model=list[ServiceOut])
def get_services(db: Session = Depends(get_db)):
    return db.query(Service).filter(Service.is_active == True).all()

@router.get("/{slug}", response_model=ServiceOut)
def get_service(slug: str, db: Session = Depends(get_db)):
    service = db.query(Service).filter(Service.slug == slug).first()
    if not service:
        raise HTTPException(status_code=404, detail="Service not found")
    return service

# Admin only
@router.post("/", response_model=ServiceOut)
def create_service(service: ServiceCreate, db: Session = Depends(get_db)):
    existing = db.query(Service).filter(Service.slug == service.slug).first()
    if existing:
        raise HTTPException(status_code=400, detail="Service slug already exists")
    new_service = Service(**service.model_dump())
    db.add(new_service)
    db.commit()
    db.refresh(new_service)
    return new_service