#!/usr/bin/env python
"""
Brasaland Incident Report Analysis Script

Analyzes incident CSV files, validates records, and produces summary metrics.
Usage: python analyze.py <path_to_csv_file>
"""

import csv
import sys
import os
from datetime import datetime
from pathlib import Path

# Add backend directory to Python path
backend_path = os.path.join(os.path.dirname(__file__), '..', 'backend')
sys.path.insert(0, backend_path)

# Import analysis modules
from src.validator import validate_record
from src.analyzer import analyze_valid_records
from src.exporter import generate_csv_string


def load_csv(file_path: str) -> list[dict]:
    """
    Load CSV file and return list of dictionaries.
    
    Args:
        file_path: Path to CSV file
        
    Returns:
        List of dictionaries, one per row
        
    Raises:
        FileNotFoundError: If file doesn't exist
        ValueError: If file is empty or malformed
    """
    path = Path(file_path)
    
    if not path.exists():
        raise FileNotFoundError(f"File not found: {file_path}")
    
    with open(path, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        
        if reader.fieldnames is None:
            raise ValueError("CSV file is empty or malformed")
        
        rows = list(reader)
        
    if not rows:
        raise ValueError("CSV file contains no data rows")
    
    return rows


def main():
    """Main entry point for the analysis script."""
    
    # Parse command-line arguments
    if len(sys.argv) != 2:
        print("Usage: python analyze.py <path_to_csv_file>")
        sys.exit(1)
    
    csv_file = sys.argv[1]
    
    # Load CSV
    try:
        rows = load_csv(csv_file)
    except (FileNotFoundError, ValueError) as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)
    
    total_records = len(rows)
    valid_records = []
    invalid_breakdown = {}
    
    # Validate each record
    for row in rows:
        is_valid, error_type = validate_record(row)
        
        if is_valid:
            valid_records.append(row)
        else:
            invalid_breakdown[error_type] = invalid_breakdown.get(error_type, 0) + 1
    
    invalid_records = total_records - len(valid_records)
    
    # Analyze valid records
    analysis = analyze_valid_records(valid_records)
    
    # Prepare summary
    summary = {
        "total_records": total_records,
        "valid_records": len(valid_records),
        "invalid_records": invalid_records,
        "invalid_breakdown": invalid_breakdown,
    }
    
    # Print results
    print("=" * 60)
    print("  BRASALAND — INCIDENT REPORT ANALYSIS")
    print(f"  Source file: {csv_file}")
    print("=" * 60)
    print()
    
    print(f"TOTAL RECORDS IN FILE .......... {total_records}")
    print(f"  ├─ Valid records ................ {len(valid_records)}")
    print(f"  └─ Invalid / incomplete .......... {invalid_records}")
    print()
    
    if invalid_records > 0:
        print("INVALID RECORDS BREAKDOWN")
        error_labels = {
            "missing_location_id": "Missing location_id",
            "invalid_category": "Invalid or missing category",
            "empty_description": "Empty description",
            "missing_reporter_id": "Missing reporter_id",
            "closed_no_score": "CLOSED without satisfaction_score",
            "score_out_of_range": "satisfaction_score out of range",
        }
        
        for error_code, count in sorted(invalid_breakdown.items()):
            label = error_labels.get(error_code, error_code)
            print(f"  ├─ {label} ........... {count}")
        print()
    
    # Category breakdown
    print("INCIDENT BREAKDOWN BY CATEGORY")
    by_category = analysis["by_category"]
    for category, count in by_category.items():
        percentage = round(100 * count / len(valid_records), 1) if valid_records else 0
        print(f"  ├─ {category:<20} {count:>3} ({percentage:>5.1f}%)")
    print()
    
    # Status breakdown
    print("INCIDENT BREAKDOWN BY STATUS")
    by_status = analysis["by_status"]
    for status, count in by_status.items():
        percentage = round(100 * count / len(valid_records), 1) if valid_records else 0
        print(f"  ├─ {status:<20} {count:>3} ({percentage:>5.1f}%)")
    print()
    
    # Satisfaction metrics
    satisfaction = analysis["satisfaction"]
    total_closed = satisfaction["total_closed"]
    scored_cases = satisfaction["scored_cases"]
    avg_score = satisfaction["average_score"]
    
    print("SATISFACTION INDEX (CLOSED CASES)")
    print(f"  ├─ Total Closed Cases ............ {total_closed}")
    print(f"  ├─ Cases with Score ............. {scored_cases}")
    if scored_cases > 0:
        percentage = round(100 * scored_cases / total_closed, 1) if total_closed > 0 else 0
        print(f"  ├─ Percentage with Score ........ {percentage:.1f}%")
    print(f"  └─ Average Satisfaction Score ... {avg_score} / 5.00")
    print()
    
    if scored_cases > 0:
        print("SATISFACTION SCORE DISTRIBUTION")
        distribution = satisfaction["distribution"]
        score_labels = {
            "1": "Very Unsatisfied",
            "2": "Unsatisfied",
            "3": "Neutral",
            "4": "Satisfied",
            "5": "Very Satisfied",
        }
        
        for score in ["1", "2", "3", "4", "5"]:
            count = distribution.get(score, 0)
            label = score_labels.get(score, "")
            print(f"  ├─ Score {score} ({label:<18}) {count}")
        print()
    
    print("=" * 60)
    print()
    
    # Ask for export
    response = input("¿Deseas exportar los resultados a CSV? [s / n]: ").strip().lower()
    
    if response == 's':
        csv_output = generate_csv_string(summary, analysis)
        
        output_file = "results.csv"
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(csv_output)
        
        print(f"✓ Resultados exportados a {output_file}")


if __name__ == "__main__":
    main()
