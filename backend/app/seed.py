"""Seed script to populate sample data for demo."""

from datetime import date
from app.database import SessionLocal, engine, Base
from app.models import Employee, Attendance


def seed():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Sample employees
    employees = [
        Employee(
            employee_id="E001",
            full_name="Sourabh Dahiya",
            email="sourabh@example.com",
            department="Engineering",
        ),
        Employee(
            employee_id="E002",
            full_name="Priya Sharma",
            email="priya@example.com",
            department="Design",
        ),
        Employee(
            employee_id="E003",
            full_name="Rahul Verma",
            email="rahul@example.com",
            department="Marketing",
        ),
    ]

    for emp in employees:
        existing = (
            db.query(Employee)
            .filter(Employee.employee_id == emp.employee_id)
            .first()
        )
        if not existing:
            db.add(emp)

    db.commit()

    # Sample attendance records
    attendance_records = [
        Attendance(employee_id="E001", attendance_date=date(2026, 2, 19), status="Present"),
        Attendance(employee_id="E001", attendance_date=date(2026, 2, 20), status="Present"),
        Attendance(employee_id="E001", attendance_date=date(2026, 2, 21), status="Absent"),
        Attendance(employee_id="E002", attendance_date=date(2026, 2, 19), status="Present"),
        Attendance(employee_id="E002", attendance_date=date(2026, 2, 20), status="Absent"),
        Attendance(employee_id="E003", attendance_date=date(2026, 2, 21), status="Present"),
    ]

    for rec in attendance_records:
        existing = (
            db.query(Attendance)
            .filter(
                Attendance.employee_id == rec.employee_id,
                Attendance.attendance_date == rec.attendance_date,
            )
            .first()
        )
        if not existing:
            db.add(rec)

    db.commit()
    db.close()
    print("✅ Seed data inserted successfully!")


if __name__ == "__main__":
    seed()
