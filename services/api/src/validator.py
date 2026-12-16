# Validator module for incident records
# Validates individual records against Brasaland incident schema

# Constants for validation
VALID_LOCATIONS = [f"COL-{i:02d}" for i in range(1, 11)] + [f"FLA-{i:02d}" for i in range(1, 5)]
VALID_CATEGORIES = ["CUSTOMER_COMPLAINT", "EQUIPMENT", "SUPPLY", "FOOD_QUALITY", "STAFF"]
VALID_STATUSES = ["OPEN", "CLOSED", "DISCARDED"]


def validate_record(row: dict) -> tuple[bool, str]:
    """
    Validate a single incident record against Brasaland schema.
    
    Args:
        row: Dictionary representing one CSV row
        
    Returns:
        tuple[bool, str]: (is_valid, error_type)
        - If valid: (True, "")
        - If invalid: (False, error_type_string)
    """
    # Validate location_id
    location_id = row.get("location_id", "").strip()
    if not location_id or location_id not in VALID_LOCATIONS:
        return False, "missing_location_id"
    
    # Validate category
    category = row.get("category", "").strip()
    if not category or category not in VALID_CATEGORIES:
        return False, "invalid_category"
    
    # Validate description
    description = row.get("description", "").strip()
    if not description or len(description) < 5:
        return False, "empty_description"
    
    # Validate reporter_id
    reporter_id = row.get("reporter_id", "").strip()
    if not reporter_id:
        return False, "missing_reporter_id"
    
    # Validate satisfaction_score if status is CLOSED
    status = row.get("status", "").strip()
    satisfaction_score_raw = row.get("satisfaction_score", "").strip()
    
    if status == "CLOSED":
        if not satisfaction_score_raw:
            return False, "closed_no_score"
        
        try:
            score = int(satisfaction_score_raw)
            if score < 1 or score > 5:
                return False, "score_out_of_range"
        except (ValueError, TypeError):
            return False, "score_out_of_range"
    elif satisfaction_score_raw:
        # If there's a score but status is not CLOSED, validate the score anyway
        try:
            score = int(satisfaction_score_raw)
            if score < 1 or score > 5:
                return False, "score_out_of_range"
        except (ValueError, TypeError):
            return False, "score_out_of_range"
    
    return True, ""
