# Analyzer module for incident records
# Calculates metrics on valid incident records


def analyze_valid_records(valid_records: list[dict]) -> dict:
    """
    Analyze a list of valid incident records and generate metrics.
    
    Args:
        valid_records: List of validated incident records
        
    Returns:
        dict: Analysis results with category, status, and satisfaction metrics
    """
    # Initialize counters
    category_counts = {
        "CUSTOMER_COMPLAINT": 0,
        "EQUIPMENT": 0,
        "SUPPLY": 0,
        "FOOD_QUALITY": 0,
        "STAFF": 0,
    }
    
    status_counts = {
        "OPEN": 0,
        "CLOSED": 0,
        "DISCARDED": 0,
    }
    
    satisfaction_scores = []
    
    # Process each valid record
    for record in valid_records:
        # Count by category
        category = record.get("category", "").strip()
        if category in category_counts:
            category_counts[category] += 1
        
        # Count by status
        status = record.get("status", "").strip()
        if status in status_counts:
            status_counts[status] += 1
        
        # Collect satisfaction scores for CLOSED records
        if status == "CLOSED":
            satisfaction_score_raw = record.get("satisfaction_score", "").strip()
            if satisfaction_score_raw:
                try:
                    score = int(satisfaction_score_raw)
                    satisfaction_scores.append(score)
                except (ValueError, TypeError):
                    pass
    
    # Calculate satisfaction metrics
    total_closed = status_counts["CLOSED"]
    scored_cases = len(satisfaction_scores)
    average_satisfaction = round(sum(satisfaction_scores) / scored_cases, 2) if scored_cases > 0 else 0
    
    # Count satisfaction distribution (1-5)
    satisfaction_distribution = {str(i): 0 for i in range(1, 6)}
    for score in satisfaction_scores:
        if 1 <= score <= 5:
            satisfaction_distribution[str(score)] += 1
    
    return {
        "by_category": category_counts,
        "by_status": status_counts,
        "satisfaction": {
            "total_closed": total_closed,
            "scored_cases": scored_cases,
            "average_score": average_satisfaction,
            "distribution": satisfaction_distribution,
        }
    }
