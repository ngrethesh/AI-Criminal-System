from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.entity_models import Entity
from app.schemas import EntityCreate, EntityResponse


router = APIRouter(
    prefix="/entities",
    tags=["Entities"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=EntityResponse, status_code=201)
def create_entity(entity: EntityCreate, db: Session = Depends(get_db)):
    new_entity = Entity(
        case_id=entity.case_id,
        entity_type=entity.entity_type,
        name=entity.name,
        value=entity.value,
        description=entity.description,
    )

    db.add(new_entity)
    db.commit()
    db.refresh(new_entity)

    return new_entity


@router.get("/", response_model=list[EntityResponse])
def get_entities(db: Session = Depends(get_db)):
    return db.query(Entity).order_by(Entity.id.desc()).all()


@router.get("/{entity_id}", response_model=EntityResponse)
def get_entity(entity_id: int, db: Session = Depends(get_db)):
    entity = db.query(Entity).filter(Entity.id == entity_id).first()

    if not entity:
        raise HTTPException(
            status_code=404,
            detail="Entity not found",
        )

    return entity