# Exporter module for analysis results
# Generates CSV export from analysis results


def generate_csv_string(summary: dict, analysis: dict) -> str:
    """
    Generate a CSV string with analysis results.
    
    Args:
        summary: Summary statistics (total, valid, invalid records, invalid breakdown)
        analysis: Analysis metrics (categories, statuses, satisfaction)
        
    Returns:
        str: CSV-formatted string with 20+ lines
    """
    lines = []
    
    # Header
    lines.append("metric,value,percentage")
    
    # Total records
    total_records = summary.get("total_records", 0)
    valid_records = summary.get("valid_records", 0)
    invalid_records = summary.get("invalid_records", 0)
    
    lines.append(f"Total Records,{total_records},")
    lines.append(f"Valid Records,{valid_records},{round(100 * valid_records / total_records, 1) if total_records > 0 else 0}")
    lines.append(f"Invalid / Incomplete,{invalid_records},{round(100 * invalid_records / total_records, 1) if total_records > 0 else 0}")
    
    # Invalid breakdown
    lines.append("")  # Blank line
    lines.append("Invalid Records Breakdown,count,")
    
    invalid_breakdown = summary.get("invalid_breakdown", {})
    invalid_mapping = {
        "missing_location_id": "Missing location_id",
        "invalid_category": "Invalid or missing category",
        "empty_description": "Empty description",
        "missing_reporter_id": "Missing reporter_id",
        "closed_no_score": "CLOSED without satisfaction_score",
        "score_out_of_range": "satisfaction_score out of range",
    }
    
    for error_code, count in invalid_breakdown.items():
        label = invalid_mapping.get(error_code, error_code)
        lines.append(f"{label},{count},")
    
    # Categories breakdown
    lines.append("")  # Blank line
    lines.append("By Category,count,percentage")
    
    by_category = analysis.get("by_category", {})
    for category, count in by_category.items():
        percentage = round(100 * count / valid_records, 1) if valid_records > 0 else 0
        lines.append(f"{category},{count},{percentage}")
    
    # Status breakdown
    lines.append("")  # Blank line
    lines.append("By Status,count,percentage")
    
    by_status = analysis.get("by_status", {})
    for status, count in by_status.items():
        percentage = round(100 * count / valid_records, 1) if valid_records > 0 else 0
        lines.append(f"{status},{count},{percentage}")
    
    # Satisfaction metrics
    satisfaction = analysis.get("satisfaction", {})
    total_closed = satisfaction.get("total_closed", 0)
    scored_cases = satisfaction.get("scored_cases", 0)
    average_score = satisfaction.get("average_score", 0)
    distribution = satisfaction.get("distribution", {})
    
    lines.append("")  # Blank line
    lines.append("Satisfaction Index (Closed Cases),,")
    lines.append(f"Total Closed Cases,{total_closed},")
    lines.append(f"Cases with Score,{scored_cases},{round(100 * scored_cases / total_closed, 1) if total_closed > 0 else 0}")
    lines.append(f"Average Score,{average_score},")
    
    lines.append("")  # Blank line
    lines.append("Score Distribution,count,")
    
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
        lines.append(f"Score {score} ({label}),{count},")
    
    return "\n".join(lines)
