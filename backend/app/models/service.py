from sqlalchemy import Column, Integer, String, Text, Boolean, Float
from app.database import Base

class Service(Base):
    __tablename__ = "services"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(100), nullable=False)
    slug = Column(String(100), unique=True)
    description = Column(Text)
    category = Column(String(50))
    is_featured = Column(Boolean, default=False)
    starting_price = Column(Float)
    is_active = Column(Boolean, default=True)