"""Tests for Attendance API endpoints."""


def _create_employee(client, eid="E001"):
    """Helper to create an employee for attendance tests."""
    client.post(
        "/api/employees",
        json={
            "employee_id": eid,
            "full_name": "Test User",
            "email": f"{eid.lower()}@example.com",
            "department": "QA",
        },
    )


def test_mark_attendance(client):
    """POST /api/attendance for existing employee should return 201."""
    _create_employee(client)
    response = client.post(
        "/api/attendance",
        json={
            "employee_id": "E001",
            "attendance_date": "2026-02-21",
            "status": "Present",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["ok"] is True
    assert data["data"]["status"] == "Present"


def test_attendance_nonexistent_employee(client):
    """POST attendance for non-existent employee should return 404."""
    response = client.post(
        "/api/attendance",
        json={
            "employee_id": "NOEXIST",
            "attendance_date": "2026-02-21",
            "status": "Present",
        },
    )
    assert response.status_code == 404
    assert response.json()["ok"] is False


def test_duplicate_attendance(client):
    """POST duplicate attendance (same employee + date) should return 409."""
    _create_employee(client)
    payload = {
        "employee_id": "E001",
        "attendance_date": "2026-02-21",
        "status": "Present",
    }
    client.post("/api/attendance", json=payload)
    response = client.post("/api/attendance", json=payload)
    assert response.status_code == 409
