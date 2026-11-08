from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.entity_models import Entity


router = APIRouter(
    prefix="/relationships",
    tags=["Relationships"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


class RelationshipCreate(BaseModel):
    source_entity_id: int
    target_entity_id: int
    relationship_type: str
    description: str | None = None


@router.post("/")
def create_relationship(
    relationship: RelationshipCreate,
    db: Session = Depends(get_db),
):
    source = (
        db.query(Entity)
        .filter(Entity.id == relationship.source_entity_id)
        .first()
    )

    target = (
        db.query(Entity)
        .filter(Entity.id == relationship.target_entity_id)
        .first()
    )

    if not source:
        raise HTTPException(
            status_code=404,
            detail="Source entity not found",
        )

    if not target:
        raise HTTPException(
            status_code=404,
            detail="Target entity not found",
        )

    return {
        "message": "Relationship validated successfully",
        "source_entity_id": relationship.source_entity_id,
        "target_entity_id": relationship.target_entity_id,
        "relationship_type": relationship.relationship_type,
        "description": relationship.description,
    }


@router.get("/")
def get_relationships():
    return {
        "message": "Relationships API is ready",
        "relationships": [],
    }