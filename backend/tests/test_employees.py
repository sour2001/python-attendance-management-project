"""Tests for Employee API endpoints."""


def test_create_employee(client):
    """POST /api/employees with valid data should return 201."""
    response = client.post(
        "/api/employees",
        json={
            "employee_id": "E001",
            "full_name": "John Doe",
            "email": "john@example.com",
            "department": "Engineering",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["ok"] is True
    assert data["data"]["employee_id"] == "E001"
    assert data["data"]["full_name"] == "John Doe"


def test_duplicate_employee_id(client):
    """POST duplicate employee_id should return 409."""
    payload = {
        "employee_id": "E001",
        "full_name": "John Doe",
        "email": "john@example.com",
        "department": "Engineering",
    }
    client.post("/api/employees", json=payload)

    # Try creating with same employee_id
    response = client.post(
        "/api/employees",
        json={**payload, "email": "john2@example.com"},
    )
    assert response.status_code == 409
    assert response.json()["ok"] is False


def test_list_employees(client):
    """GET /api/employees should return list of employees."""
    # Create two employees
    client.post(
        "/api/employees",
        json={
            "employee_id": "E001",
            "full_name": "Alice",
            "email": "alice@example.com",
            "department": "Design",
        },
    )
    client.post(
        "/api/employees",
        json={
            "employee_id": "E002",
            "full_name": "Bob",
            "email": "bob@example.com",
            "department": "Engineering",
        },
    )

    response = client.get("/api/employees")
    assert response.status_code == 200
    data = response.json()
    assert data["ok"] is True
    assert len(data["data"]) == 2


def test_delete_employee(client):
    """DELETE /api/employees/{id} should remove employee."""
    client.post(
        "/api/employees",
        json={
            "employee_id": "E001",
            "full_name": "Alice",
            "email": "alice@example.com",
            "department": "Design",
        },
    )
    response = client.delete("/api/employees/E001")
    assert response.status_code == 204

    # Verify deleted
    response = client.get("/api/employees")
    assert len(response.json()["data"]) == 0


def test_delete_nonexistent_employee(client):
    """DELETE non-existent employee should return 404."""
    response = client.delete("/api/employees/NOEXIST")
    assert response.status_code == 404
