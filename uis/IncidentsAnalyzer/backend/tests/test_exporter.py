import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from src.exporter import generate_csv_string


def test_csv_min_lines():
    """Test: CSV generado tiene ≥20 líneas"""
    summary = {
        "total_records": 100,
        "valid_records": 96,
        "invalid_records": 4,
        "invalid_breakdown": {
            "missing_location_id": 1,
            "invalid_category": 1,
            "empty_description": 1,
            "closed_no_score": 1,
        }
    }
    
    analysis = {
        "by_category": {
            "CUSTOMER_COMPLAINT": 29,
            "EQUIPMENT": 17,
            "SUPPLY": 22,
            "FOOD_QUALITY": 19,
            "STAFF": 9,
        },
        "by_status": {
            "OPEN": 32,
            "CLOSED": 50,
            "DISCARDED": 14,
        },
        "satisfaction": {
            "total_closed": 50,
            "scored_cases": 50,
            "average_score": 3.46,
            "distribution": {
                "1": 4,
                "2": 6,
                "3": 12,
                "4": 19,
                "5": 9,
            }
        }
    }
    
    csv_string = generate_csv_string(summary, analysis)
    lines = csv_string.split("\n")
    
    assert len(lines) >= 20
    print(f"✓ CSV has {len(lines)} lines")


def test_csv_header():
    """Test: CSV contiene encabezado correcto"""
    summary = {
        "total_records": 100,
        "valid_records": 96,
        "invalid_records": 4,
        "invalid_breakdown": {}
    }
    
    analysis = {
        "by_category": {"CUSTOMER_COMPLAINT": 29, "EQUIPMENT": 17, "SUPPLY": 22, "FOOD_QUALITY": 19, "STAFF": 9},
        "by_status": {"OPEN": 32, "CLOSED": 50, "DISCARDED": 14},
        "satisfaction": {"total_closed": 50, "scored_cases": 50, "average_score": 3.46, "distribution": {"1": 4, "2": 6, "3": 12, "4": 19, "5": 9}}
    }
    
    csv_string = generate_csv_string(summary, analysis)
    lines = csv_string.split("\n")
    
    assert lines[0] == "metric,value,percentage"
    print("✓ CSV header is correct")


def test_csv_total_records():
    """Test: CSV contiene fila de registros totales"""
    summary = {
        "total_records": 100,
        "valid_records": 96,
        "invalid_records": 4,
        "invalid_breakdown": {}
    }
    
    analysis = {
        "by_category": {"CUSTOMER_COMPLAINT": 29, "EQUIPMENT": 17, "SUPPLY": 22, "FOOD_QUALITY": 19, "STAFF": 9},
        "by_status": {"OPEN": 32, "CLOSED": 50, "DISCARDED": 14},
        "satisfaction": {"total_closed": 50, "scored_cases": 50, "average_score": 3.46, "distribution": {"1": 4, "2": 6, "3": 12, "4": 19, "5": 9}}
    }
    
    csv_string = generate_csv_string(summary, analysis)
    
    assert "Total Records,100," in csv_string
    assert "Valid Records,96," in csv_string
    print("✓ CSV contains total and valid records")


if __name__ == "__main__":
    test_csv_min_lines()
    test_csv_header()
    test_csv_total_records()
    print("\n✓ All exporter tests passed")
