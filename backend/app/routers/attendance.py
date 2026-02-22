"""Attendance tracking API endpoints."""

import logging
from datetime import date
from typing import Optional
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.database import get_db
from app.models import Employee, Attendance
from app.schemas import (
    AttendanceCreate,
    AttendanceResponse,
    AttendanceSummary,
    SuccessResponse,
)
from app.errors import NotFoundError, ConflictError

logger = logging.getLogger("hrms_lite")
router = APIRouter(prefix="/api", tags=["Attendance"])


@router.post(
    "/attendance", status_code=status.HTTP_201_CREATED, response_model=SuccessResponse
)
def mark_attendance(payload: AttendanceCreate, db: Session = Depends(get_db)):
    """Mark attendance for an employee on a given date."""
    # Verify employee exists
    employee = (
        db.query(Employee)
        .filter(Employee.employee_id == payload.employee_id)
        .first()
    )
    if not employee:
        raise NotFoundError(
            f"Employee '{payload.employee_id}' not found. Cannot mark attendance."
        )

    # Check for duplicate attendance
    existing = (
        db.query(Attendance)
        .filter(
            Attendance.employee_id == payload.employee_id,
            Attendance.attendance_date == payload.attendance_date,
        )
        .first()
    )
    if existing:
        raise ConflictError(
            f"Attendance for '{payload.employee_id}' on {payload.attendance_date} already recorded"
        )

    record = Attendance(**payload.model_dump())
    db.add(record)
    try:
        db.commit()
        db.refresh(record)
    except IntegrityError:
        db.rollback()
        raise ConflictError("Duplicate attendance record")

    logger.info(
        f"Marked attendance: {payload.employee_id} on {payload.attendance_date} = {payload.status}"
    )
    return SuccessResponse(data=AttendanceResponse.model_validate(record))


@router.get("/attendance/{employee_id}", response_model=SuccessResponse)
def get_attendance(
    employee_id: str,
    db: Session = Depends(get_db),
    from_date: Optional[date] = Query(None, alias="from"),
    to_date: Optional[date] = Query(None, alias="to"),
):
    """Get attendance records for an employee, optionally filtered by date range."""
    # Verify employee exists
    employee = (
        db.query(Employee)
        .filter(Employee.employee_id == employee_id)
        .first()
    )
    if not employee:
        raise NotFoundError(f"Employee '{employee_id}' not found")

    query = db.query(Attendance).filter(Attendance.employee_id == employee_id)

    if from_date:
        query = query.filter(Attendance.attendance_date >= from_date)
    if to_date:
        query = query.filter(Attendance.attendance_date <= to_date)

    records = query.order_by(Attendance.attendance_date.desc()).all()
    data = [AttendanceResponse.model_validate(r) for r in records]
    return SuccessResponse(data=data)


@router.get("/attendance-summary/{employee_id}", response_model=SuccessResponse)
def get_attendance_summary(employee_id: str, db: Session = Depends(get_db)):
    """Get attendance summary with total present days for an employee."""
    employee = (
        db.query(Employee)
        .filter(Employee.employee_id == employee_id)
        .first()
    )
    if not employee:
        raise NotFoundError(f"Employee '{employee_id}' not found")

    records = (
        db.query(Attendance)
        .filter(Attendance.employee_id == employee_id)
        .order_by(Attendance.attendance_date.desc())
        .all()
    )

    present_days = sum(1 for r in records if r.status == "Present")
    data = AttendanceSummary(
        employee_id=employee_id,
        present_days=present_days,
        records=[AttendanceResponse.model_validate(r) for r in records],
    )
    return SuccessResponse(data=data)
