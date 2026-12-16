from pydantic import BaseModel
from typing import Optional, Dict, Any


class AnalysisResponse(BaseModel):
    status: str
    timestamp: str
    file_name: str
    summary: Dict[str, Any]
    invalid_breakdown: Dict[str, int]
    metrics: Dict[str, Any]


class ErrorResponse(BaseModel):
    code: str
    message: str
