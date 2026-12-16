#!/usr/bin/env python3
"""
Brasaland Incident Report Analyzer - Phase 1 CLI Script

Accepts CSV file path as argument:
    python analyze.py <path/to/incidents.csv>

Outputs:
1. Console report with metrics (formatted per Context.md)
2. Optional CSV export with results
"""

import sys
import csv
import os
from pathlib import Path
from validators import validate_record, ValidationError
from analyzer import analyze_records, AnalysisResult


def print_header(filename: str):
    """Print report header."""
    print("=" * 60)
    print("  BRASALAND — INCIDENT REPORT ANALYSIS")
    print(f"  Source file: {filename}")
    print("=" * 60)
    print()


def print_summary(total: int, valid: int, invalid: int):
    """Print total and valid/invalid counts."""
    print(f"TOTAL RECORDS IN FILE .......... {total}")
    print(f"  ├─ Valid records ................ {valid}")
    print(f"  └─ Invalid / incomplete .......... {invalid}")
    print()


def print_invalid_breakdown(counts: dict):
    """Print breakdown of invalid records by rule."""
    print("INVALID RECORDS BREAKDOWN")
    print(f"  ├─ Missing location_id ........... {counts.get('missing_location', 0)}")
    print(f"  ├─ Invalid or missing category ... {counts.get('invalid_category', 0)}")
    print(f"  ├─ Empty description ............. {counts.get('empty_description', 0)}")
    print(f"  └─ Closed case, no score ......... {counts.get('closed_no_score', 0)}")
    print()


def print_category_breakdown(result: AnalysisResult):
    """Print breakdown by category with percentages."""
    print("BREAKDOWN BY CATEGORY (valid records)")
    categories = ["CUSTOMER_COMPLAINT", "EQUIPMENT", "SUPPLY", "FOOD_QUALITY", "STAFF"]
    for i, cat in enumerate(categories):
        count = result.category_counts[cat]
        pct = result.category_percentage(cat)
        is_last = (i == len(categories) - 1)
        connector = "└─" if is_last else "├─"
        print(f"  {connector} {cat:<25} {count:>3}  ({pct:>5.1f}%)")
    print()


def print_status_breakdown(result: AnalysisResult):
    """Print breakdown by status with percentages."""
    print("BREAKDOWN BY STATUS (valid records)")
    statuses = ["OPEN", "CLOSED", "DISCARDED"]
    for i, status in enumerate(statuses):
        count = result.status_counts[status]
        pct = result.status_percentage(status)
        is_last = (i == len(statuses) - 1)
        connector = "└─" if is_last else "├─"
        print(f"  {connector} {status:<25} {count:>3}  ({pct:>5.1f}%)")
    print()


def print_satisfaction_index(result: AnalysisResult):
    """Print satisfaction index with distribution."""
    print("SATISFACTION INDEX (closed cases)")
    scored_cases = sum(result.satisfaction_counts.values())
    closed_cases = result.status_counts["CLOSED"]
    print(f"  Scored cases: {scored_cases} of {closed_cases}")
    
    avg = result.satisfaction_average
    print(f"  Average score: {avg:.2f} / 5.00")
    
    score_labels = {
        1: "Very dissatisfied",
        2: "Dissatisfied",
        3: "Neutral",
        4: "Satisfied",
        5: "Very satisfied"
    }
    
    for score in range(1, 6):
        count = result.satisfaction_counts[score]
        label = score_labels[score]
        is_last = (score == 5)
        connector = "└─" if is_last else "├─"
        print(f"  {connector} Score {score} ({label:<20}) ... {count}")
    print()


def print_footer():
    """Print closing separator."""
    print("=" * 60)


def export_to_csv(result: AnalysisResult, filename: str = "incidents_analysis_results.csv"):
    """Export analysis results to CSV."""
    rows = []
    
    # Total counts
    rows.append(["Total Records", result.total_records, ""])
    rows.append(["Valid Records", result.valid_records, ""])
    rows.append(["Invalid Records", result.invalid_records, ""])
    rows.append(["", "", ""])
    
    # Categories
    rows.append(["Category Breakdown", "", ""])
    for cat in ["CUSTOMER_COMPLAINT", "EQUIPMENT", "SUPPLY", "FOOD_QUALITY", "STAFF"]:
        count = result.category_counts[cat]
        pct = result.category_percentage(cat)
        rows.append([f"  {cat}", count, f"{pct}%"])
    rows.append(["", "", ""])
    
    # Statuses
    rows.append(["Status Breakdown", "", ""])
    for status in ["OPEN", "CLOSED", "DISCARDED"]:
        count = result.status_counts[status]
        pct = result.status_percentage(status)
        rows.append([f"  {status}", count, f"{pct}%"])
    rows.append(["", "", ""])
    
    # Satisfaction
    rows.append(["Satisfaction Index", "", ""])
    rows.append([f"  Average Score", result.satisfaction_average, "out of 5.00"])
    rows.append([f"  Scored Cases", sum(result.satisfaction_counts.values()), f"of {result.status_counts['CLOSED']}"])
    
    score_labels = {
        1: "Very dissatisfied",
        2: "Dissatisfied",
        3: "Neutral",
        4: "Satisfied",
        5: "Very satisfied"
    }
    
    for score in range(1, 6):
        count = result.satisfaction_counts[score]
        rows.append([f"  Score {score} ({score_labels[score]})", count, ""])
    
    # Write CSV
    try:
        with open(filename, 'w', newline='', encoding='utf-8') as f:
            writer = csv.writer(f)
            writer.writerow(["metric", "value", "percentage"])
            writer.writerows(rows)
        print(f"\n✓ Results exported to: {filename}")
        return True
    except Exception as e:
        print(f"\n✗ Error exporting CSV: {e}")
        return False


def main():
    """Main entry point."""
    
    # Parse arguments
    if len(sys.argv) < 2:
        print("Usage: python analyze.py <path/to/incidents.csv>")
        sys.exit(1)
    
    csv_path = sys.argv[1]
    
    # Verify file exists
    if not os.path.isfile(csv_path):
        print(f"Error: File not found: {csv_path}")
        sys.exit(1)
    
    # Read CSV
    try:
        with open(csv_path, 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            if reader.fieldnames is None:
                print("Error: CSV file is empty")
                sys.exit(1)
            
            all_records = list(reader)
    except Exception as e:
        print(f"Error reading CSV: {e}")
        sys.exit(1)
    
    # Validate records
    valid_records = []
    invalid_error_counts = {
        'missing_location': 0,
        'invalid_category': 0,
        'empty_description': 0,
        'closed_no_score': 0,
    }
    
    for row_dict in all_records:
        is_valid, errors = validate_record(row_dict)
        
        if is_valid:
            valid_records.append(row_dict)
        else:
            for error in errors:
                if error.error_type == ValidationError.MISSING_LOCATION:
                    invalid_error_counts['missing_location'] += 1
                elif error.error_type == ValidationError.INVALID_CATEGORY:
                    invalid_error_counts['invalid_category'] += 1
                elif error.error_type == ValidationError.EMPTY_DESCRIPTION:
                    invalid_error_counts['empty_description'] += 1
                elif error.error_type == ValidationError.CLOSED_NO_SCORE:
                    invalid_error_counts['closed_no_score'] += 1
    
    # Analyze valid records
    analysis = analyze_records(valid_records)
    analysis.total_records = len(all_records)
    analysis.invalid_records = len(all_records) - len(valid_records)
    
    # Print report
    print_header(os.path.basename(csv_path))
    print_summary(analysis.total_records, analysis.valid_records, analysis.invalid_records)
    print_invalid_breakdown(invalid_error_counts)
    print_category_breakdown(analysis)
    print_status_breakdown(analysis)
    print_satisfaction_index(analysis)
    print_footer()
    
    # Ask for export
    while True:
        response = input("Export results to CSV? [y / n]: ").strip().lower()
        if response in ['y', 'yes']:
            export_to_csv(analysis)
            break
        elif response in ['n', 'no']:
            print("Skipping export.")
            break
        else:
            print("Please enter 'y' or 'n'.")


if __name__ == "__main__":
    main()
