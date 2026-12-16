import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from src.validator import validate_record


def test_valid_record():
    """Test: Registro válido retorna (True, '')"""
    row = {
        "incident_id": "BRS-000001",
        "date": "2024-01-01",
        "location_id": "COL-01",
        "category": "CUSTOMER_COMPLAINT",
        "description": "Cliente insatisfecho con el servicio",
        "status": "CLOSED",
        "customer_id": "CLI-000001",
        "satisfaction_score": "4",
        "reporter_id": "MGR-01"
    }
    is_valid, error = validate_record(row)
    assert is_valid is True
    assert error == ""


def test_missing_location_id():
    """Test: location_id faltante retorna (False, 'missing_location_id')"""
    row = {
        "incident_id": "BRS-000002",
        "date": "2024-01-02",
        "location_id": "",
        "category": "EQUIPMENT",
        "description": "Falla en el horno",
        "status": "OPEN",
        "customer_id": "",
        "satisfaction_score": "",
        "reporter_id": "MGR-02"
    }
    is_valid, error = validate_record(row)
    assert is_valid is False
    assert error == "missing_location_id"


def test_invalid_category():
    """Test: category inválida retorna (False, 'invalid_category')"""
    row = {
        "incident_id": "BRS-000003",
        "date": "2024-01-03",
        "location_id": "COL-02",
        "category": "INVALID_CATEGORY",
        "description": "Algún incidente",
        "status": "OPEN",
        "customer_id": "",
        "satisfaction_score": "",
        "reporter_id": "MGR-03"
    }
    is_valid, error = validate_record(row)
    assert is_valid is False
    assert error == "invalid_category"


def test_empty_description():
    """Test: description vacía retorna (False, 'empty_description')"""
    row = {
        "incident_id": "BRS-000004",
        "date": "2024-01-04",
        "location_id": "COL-03",
        "category": "SUPPLY",
        "description": "abc",  # Less than 5 characters
        "status": "OPEN",
        "customer_id": "",
        "satisfaction_score": "",
        "reporter_id": "MGR-04"
    }
    is_valid, error = validate_record(row)
    assert is_valid is False
    assert error == "empty_description"


def test_missing_reporter_id():
    """Test: reporter_id faltante retorna (False, 'missing_reporter_id')"""
    row = {
        "incident_id": "BRS-000005",
        "date": "2024-01-05",
        "location_id": "COL-04",
        "category": "FOOD_QUALITY",
        "description": "Incidente de calidad de alimentos",
        "status": "OPEN",
        "customer_id": "",
        "satisfaction_score": "",
        "reporter_id": ""
    }
    is_valid, error = validate_record(row)
    assert is_valid is False
    assert error == "missing_reporter_id"


def test_closed_no_score():
    """Test: status=CLOSED sin score retorna (False, 'closed_no_score')"""
    row = {
        "incident_id": "BRS-000006",
        "date": "2024-01-06",
        "location_id": "FLA-01",
        "category": "STAFF",
        "description": "Incidente con personal",
        "status": "CLOSED",
        "customer_id": "CLI-000002",
        "satisfaction_score": "",
        "reporter_id": "MGR-05"
    }
    is_valid, error = validate_record(row)
    assert is_valid is False
    assert error == "closed_no_score"


def test_score_out_of_range():
    """Test: satisfaction_score fuera de rango retorna (False, 'score_out_of_range')"""
    row = {
        "incident_id": "BRS-000007",
        "date": "2024-01-07",
        "location_id": "FLA-02",
        "category": "CUSTOMER_COMPLAINT",
        "description": "Queja de cliente",
        "status": "CLOSED",
        "customer_id": "CLI-000003",
        "satisfaction_score": "10",  # Out of range
        "reporter_id": "MGR-06"
    }
    is_valid, error = validate_record(row)
    assert is_valid is False
    assert error == "score_out_of_range"


if __name__ == "__main__":
    test_valid_record()
    test_missing_location_id()
    test_invalid_category()
    test_empty_description()
    test_missing_reporter_id()
    test_closed_no_score()
    test_score_out_of_range()
    print("✓ All validator tests passed")
