"""Pydantic schemas for request validation and response serialization."""

from datetime import date, datetime
from typing import Optional, List, Any
from pydantic import BaseModel, EmailStr, Field, field_validator


# ── Employee Schemas ──────────────────────────────────────────────────────────

class EmployeeCreate(BaseModel):
    employee_id: str = Field(..., min_length=1, max_length=50, examples=["E123"])
    full_name: str = Field(..., min_length=1, max_length=255, examples=["John Doe"])
    email: EmailStr = Field(..., examples=["john@example.com"])
    department: str = Field(..., min_length=1, max_length=100, examples=["Engineering"])

    @field_validator("employee_id", "full_name", "department")
    @classmethod
    def strip_whitespace(cls, v: str) -> str:
        return v.strip()


class EmployeeResponse(BaseModel):
    id: int
    employee_id: str
    full_name: str
    email: str
    department: str
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


# ── Attendance Schemas ────────────────────────────────────────────────────────

class AttendanceCreate(BaseModel):
    employee_id: str = Field(..., min_length=1, max_length=50)
    attendance_date: date
    status: str = Field(..., pattern="^(Present|Absent)$")


class AttendanceResponse(BaseModel):
    id: int
    employee_id: str
    attendance_date: date
    status: str
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class AttendanceSummary(BaseModel):
    employee_id: str
    present_days: int
    records: List[AttendanceResponse]


# ── Generic API Response Wrappers ─────────────────────────────────────────────

class SuccessResponse(BaseModel):
    ok: bool = True
    data: Any = None


class ErrorDetail(BaseModel):
    code: int
    message: str


class ErrorResponse(BaseModel):
    ok: bool = False
    error: ErrorDetail
