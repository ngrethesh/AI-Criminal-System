from sqlalchemy import Column, Integer, String, Text, ForeignKey
from app.models import Base


class Entity(Base):
    __tablename__ = "entities"

    id = Column(Integer, primary_key=True, index=True)
    case_id = Column(Integer, ForeignKey("cases.id"), nullable=False, index=True)

    entity_type = Column(String(50), nullable=False, index=True)
    name = Column(String(255), nullable=False, index=True)
    value = Column(String(500), nullable=True)
    description = Column(Text, nullable=True)