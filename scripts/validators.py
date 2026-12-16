"""
Validators for incident CSV records.
Implements 6 validation rules from Context.md.
Reusable across CLI script and backend API.
"""

import re
from typing import Tuple, Dict, List


# Valid constants from Context.md
VALID_LOCATIONS = {f"COL-{i:02d}" for i in range(1, 11)} | {f"FLA-{i:02d}" for i in range(1, 5)}
VALID_CATEGORIES = {"CUSTOMER_COMPLAINT", "EQUIPMENT", "SUPPLY", "FOOD_QUALITY", "STAFF"}
VALID_STATUSES = {"OPEN", "CLOSED", "DISCARDED"}
SATISFACTION_MIN = 1
SATISFACTION_MAX = 5


class ValidationError:
    """Represents a validation error for a record."""
    
    MISSING_LOCATION = "Missing location_id"
    INVALID_CATEGORY = "Invalid or missing category"
    EMPTY_DESCRIPTION = "Empty description"
    MISSING_REPORTER = "Missing reporter_id"
    CLOSED_NO_SCORE = "Closed case, no score"
    INVALID_SCORE = "Invalid satisfaction score"
    
    def __init__(self, error_type: str):
        self.error_type = error_type


def validate_record(row_dict: Dict[str, str]) -> Tuple[bool, List[ValidationError]]:
    """
    Validate a single incident record against 6 rules from Context.md.
    
    Returns: (is_valid: bool, errors: List[ValidationError])
    """
    errors = []
    
    # Rule 1: location_id present and valid
    location_id = row_dict.get("location_id", "").strip()
    if not location_id or location_id not in VALID_LOCATIONS:
        errors.append(ValidationError(ValidationError.MISSING_LOCATION))
    
    # Rule 2: category present and valid
    category = row_dict.get("category", "").strip()
    if not category or category not in VALID_CATEGORIES:
        errors.append(ValidationError(ValidationError.INVALID_CATEGORY))
    
    # Rule 3: description present and minimum 5 chars
    description = row_dict.get("description", "").strip()
    if not description or len(description) < 5:
        errors.append(ValidationError(ValidationError.EMPTY_DESCRIPTION))
    
    # Rule 4: reporter_id present
    reporter_id = row_dict.get("reporter_id", "").strip()
    if not reporter_id:
        errors.append(ValidationError(ValidationError.MISSING_REPORTER))
    
    status = row_dict.get("status", "").strip()
    satisfaction_score_str = row_dict.get("satisfaction_score", "").strip()
    
    # Rule 5: if status is CLOSED, satisfaction_score must be present
    if status == "CLOSED" and not satisfaction_score_str:
        errors.append(ValidationError(ValidationError.CLOSED_NO_SCORE))
    
    # Rule 6: if satisfaction_score is present, must be in range 1-5
    if satisfaction_score_str:
        try:
            score = int(satisfaction_score_str)
            if score < SATISFACTION_MIN or score > SATISFACTION_MAX:
                errors.append(ValidationError(ValidationError.INVALID_SCORE))
        except (ValueError, TypeError):
            errors.append(ValidationError(ValidationError.INVALID_SCORE))
    
    is_valid = len(errors) == 0
    return is_valid, errors
