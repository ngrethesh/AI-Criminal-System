from datetime import datetime

from pydantic import BaseModel


# =========================
# CASE SCHEMAS
# =========================

class CaseCreate(BaseModel):
    case_number: str
    title: str
    description: str | None = None
    status: str = "open"
    priority: str = "medium"


class CaseResponse(BaseModel):
    case_number: str
    title: str
    description: str | None = None
    status: str
    priority: str
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# =========================
# ENTITY SCHEMAS
# =========================

class EntityCreate(BaseModel):
    case_id: int
    entity_type: str
    name: str
    value: str | None = None
    description: str | None = None


class EntityResponse(BaseModel):
    id: int
    case_id: int
    entity_type: str
    name: str
    value: str | None = None
    description: str | None = None

    class Config:
        from_attributes = True