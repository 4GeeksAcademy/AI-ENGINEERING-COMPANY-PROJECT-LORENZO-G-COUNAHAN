import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from src.analyzer import analyze_valid_records


def test_category_counts():
    """Test: Categorías contabilizadas correctamente"""
    records = [
        {"category": "CUSTOMER_COMPLAINT"} for _ in range(29)
    ] + [
        {"category": "EQUIPMENT"} for _ in range(17)
    ] + [
        {"category": "SUPPLY"} for _ in range(22)
    ] + [
        {"category": "FOOD_QUALITY"} for _ in range(19)
    ] + [
        {"category": "STAFF"} for _ in range(9)
    ]
    
    # Add required fields for analyzer
    for i, record in enumerate(records):
        record["status"] = "OPEN"
    
    result = analyze_valid_records(records)
    
    assert result["by_category"]["CUSTOMER_COMPLAINT"] == 29
    assert result["by_category"]["EQUIPMENT"] == 17
    assert result["by_category"]["SUPPLY"] == 22
    assert result["by_category"]["FOOD_QUALITY"] == 19
    assert result["by_category"]["STAFF"] == 9


def test_status_counts():
    """Test: Estados contabilizados correctamente"""
    records = [
        {"status": "OPEN", "category": "CUSTOMER_COMPLAINT"} for _ in range(32)
    ] + [
        {"status": "CLOSED", "category": "EQUIPMENT", "satisfaction_score": "4"} for _ in range(50)
    ] + [
        {"status": "DISCARDED", "category": "SUPPLY"} for _ in range(14)
    ]
    
    result = analyze_valid_records(records)
    
    assert result["by_status"]["OPEN"] == 32
    assert result["by_status"]["CLOSED"] == 50
    assert result["by_status"]["DISCARDED"] == 14


def test_satisfaction_distribution():
    """Test: Distribución de satisfacción correcta"""
    records = []
    
    # Create records with satisfaction scores
    scores = [1] * 4 + [2] * 6 + [3] * 12 + [4] * 19 + [5] * 9
    for score in scores:
        records.append({
            "status": "CLOSED",
            "satisfaction_score": str(score),
            "category": "CUSTOMER_COMPLAINT"
        })
    
    result = analyze_valid_records(records)
    
    assert result["satisfaction"]["distribution"]["1"] == 4
    assert result["satisfaction"]["distribution"]["2"] == 6
    assert result["satisfaction"]["distribution"]["3"] == 12
    assert result["satisfaction"]["distribution"]["4"] == 19
    assert result["satisfaction"]["distribution"]["5"] == 9


def test_satisfaction_average():
    """Test: Promedio de satisfacción = 3.46"""
    records = []
    
    # Create records with satisfaction scores
    scores = [1] * 4 + [2] * 6 + [3] * 12 + [4] * 19 + [5] * 9
    for score in scores:
        records.append({
            "status": "CLOSED",
            "satisfaction_score": str(score),
            "category": "CUSTOMER_COMPLAINT"
        })
    
    result = analyze_valid_records(records)
    
    assert result["satisfaction"]["average_score"] == 3.46
    assert result["satisfaction"]["scored_cases"] == 50
    assert result["satisfaction"]["total_closed"] == 50


if __name__ == "__main__":
    test_category_counts()
    print("✓ test_category_counts passed")
    
    test_status_counts()
    print("✓ test_status_counts passed")
    
    test_satisfaction_distribution()
    print("✓ test_satisfaction_distribution passed")
    
    test_satisfaction_average()
    print("✓ test_satisfaction_average passed")
    
    print("\n✓ All analyzer tests passed")
