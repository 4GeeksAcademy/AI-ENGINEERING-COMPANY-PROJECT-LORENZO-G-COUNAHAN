"""
Analyzer for incident CSV records.
Calculates 5 metrics from valid records (Context.md):
1. Valid/Invalid counts
2. Breakdown by category
3. Breakdown by status
4. Satisfaction index (average + distribution)
Reusable across CLI script and backend API.
"""

from typing import List, Dict, Tuple
from dataclasses import dataclass
from validators import VALID_CATEGORIES, VALID_STATUSES


@dataclass
class AnalysisResult:
    """Aggregated analysis result from incidents."""
    total_records: int
    valid_records: int
    invalid_records: int
    
    # Invalid breakdown
    invalid_missing_location: int = 0
    invalid_invalid_category: int = 0
    invalid_empty_description: int = 0
    invalid_closed_no_score: int = 0
    
    # Category breakdown
    category_counts: Dict[str, int] = None
    
    # Status breakdown
    status_counts: Dict[str, int] = None
    
    # Satisfaction breakdown (1-5 scores)
    satisfaction_counts: Dict[int, int] = None
    satisfaction_sum: int = 0
    satisfaction_count: int = 0
    
    def __post_init__(self):
        if self.category_counts is None:
            self.category_counts = {cat: 0 for cat in VALID_CATEGORIES}
        if self.status_counts is None:
            self.status_counts = {status: 0 for status in VALID_STATUSES}
        if self.satisfaction_counts is None:
            self.satisfaction_counts = {i: 0 for i in range(1, 6)}
    
    @property
    def satisfaction_average(self) -> float:
        """Calculate average satisfaction score."""
        if self.satisfaction_count == 0:
            return 0.0
        return round(self.satisfaction_sum / self.satisfaction_count, 2)
    
    def category_percentage(self, category: str) -> float:
        """Calculate percentage for a category."""
        if self.valid_records == 0:
            return 0.0
        return round(100.0 * self.category_counts[category] / self.valid_records, 1)
    
    def status_percentage(self, status: str) -> float:
        """Calculate percentage for a status."""
        if self.valid_records == 0:
            return 0.0
        return round(100.0 * self.status_counts[status] / self.valid_records, 1)


def analyze_records(valid_records: List[Dict[str, str]]) -> AnalysisResult:
    """
    Analyze a list of valid incident records and produce metrics.
    
    Args:
        valid_records: List of validated (and clean) record dicts
    
    Returns:
        AnalysisResult with all aggregated metrics
    """
    result = AnalysisResult(
        total_records=0,
        valid_records=len(valid_records),
        invalid_records=0
    )
    
    for record in valid_records:
        # Category
        category = record.get("category", "").strip()
        if category in result.category_counts:
            result.category_counts[category] += 1
        
        # Status
        status = record.get("status", "").strip()
        if status in result.status_counts:
            result.status_counts[status] += 1
        
        # Satisfaction (only if status is CLOSED and score present)
        if status == "CLOSED":
            score_str = record.get("satisfaction_score", "").strip()
            if score_str:
                try:
                    score = int(score_str)
                    if 1 <= score <= 5:
                        result.satisfaction_counts[score] += 1
                        result.satisfaction_sum += score
                        result.satisfaction_count += 1
                except (ValueError, TypeError):
                    pass
    
    return result
