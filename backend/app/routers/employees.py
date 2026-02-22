"""Employee CRUD API endpoints."""

import logging
from typing import List
from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.database import get_db
from app.models import Employee, Attendance
from app.schemas import EmployeeCreate, EmployeeResponse, SuccessResponse
from app.errors import NotFoundError, ConflictError

logger = logging.getLogger("hrms_lite")
router = APIRouter(prefix="/api/employees", tags=["Employees"])


@router.post("", status_code=status.HTTP_201_CREATED, response_model=SuccessResponse)
def create_employee(payload: EmployeeCreate, db: Session = Depends(get_db)):
    """Create a new employee."""
    # Check for existing employee_id
    existing = (
        db.query(Employee)
        .filter(Employee.employee_id == payload.employee_id)
        .first()
    )
    if existing:
        raise ConflictError(f"Employee with ID '{payload.employee_id}' already exists")

    # Check for existing email
    existing_email = (
        db.query(Employee).filter(Employee.email == payload.email).first()
    )
    if existing_email:
        raise ConflictError(f"Employee with email '{payload.email}' already exists")

    employee = Employee(**payload.model_dump())
    db.add(employee)
    try:
        db.commit()
        db.refresh(employee)
    except IntegrityError:
        db.rollback()
        raise ConflictError("Duplicate employee_id or email")

    logger.info(f"Created employee: {employee.employee_id}")
    return SuccessResponse(data=EmployeeResponse.model_validate(employee))


@router.get("", response_model=SuccessResponse)
def list_employees(db: Session = Depends(get_db)):
    """List all employees sorted by created_at descending."""
    employees = db.query(Employee).order_by(Employee.created_at.desc()).all()
    data = [EmployeeResponse.model_validate(emp) for emp in employees]
    return SuccessResponse(data=data)


@router.delete("/{employee_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_employee(employee_id: str, db: Session = Depends(get_db)):
    """Delete an employee and cascade-delete related attendance records."""
    employee = (
        db.query(Employee).filter(Employee.employee_id == employee_id).first()
    )
    if not employee:
        raise NotFoundError(f"Employee '{employee_id}' not found")

    # Manually delete attendance records (for SQLite compatibility in tests)
    db.query(Attendance).filter(Attendance.employee_id == employee_id).delete()
    db.delete(employee)
    db.commit()
    logger.info(f"Deleted employee: {employee_id}")
    return None
