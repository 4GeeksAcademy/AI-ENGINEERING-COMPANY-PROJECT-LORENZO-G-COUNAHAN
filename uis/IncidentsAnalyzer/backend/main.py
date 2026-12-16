from fastapi import FastAPI, UploadFile, File, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import csv
import io
from datetime import datetime
import os

from src.schemas import AnalysisResponse, ErrorResponse
from src.validator import validate_record
from src.analyzer import analyze_valid_records
from src.exporter import generate_csv_string

app = FastAPI(
    title="Incidents Analyzer API",
    description="Brasaland incident report analysis and processing",
    version="1.0.0"
)

# CORS configuration for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Session storage for analysis results
_last_analysis = None


@app.get("/health")
async def health_check():
    return {"status": "ok"}


@app.post("/api/incidents/analyze", response_model=AnalysisResponse)
async def analyze_incidents(file: UploadFile = File(...)):
    """
    Analyze incident CSV file.
    
    Args:
        file: CSV file to analyze
        
    Returns:
        AnalysisResponse with metrics and validation results
        
    Raises:
        400: Invalid file format or content
        413: File too large (> 10 MB)
        415: File is not CSV
        500: Processing error
    """
    global _last_analysis
    
    # Validation: File exists
    if not file:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No file provided"
        )
    
    # Validation: File extension
    if not file.filename.lower().endswith('.csv'):
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail="Only CSV files are supported"
        )
    
    # Read file content
    try:
        content = await file.read()
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error reading file: {str(e)}"
        )
    
    # Validation: File size (≤ 10 MB)
    if len(content) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="File too large (maximum 10 MB)"
        )
    
    # Validation: File not empty
    if len(content) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File is empty"
        )
    
    # Parse CSV
    try:
        text_content = content.decode('utf-8')
        csv_file = io.StringIO(text_content)
        reader = csv.DictReader(csv_file)
        
        if reader.fieldnames is None:
            raise ValueError("Invalid CSV format")
        
        # Validate header has 9 fields
        if len(reader.fieldnames) != 9:
            raise ValueError(f"Expected 9 columns, got {len(reader.fieldnames)}")
        
        rows = list(reader)
        
        if not rows:
            raise ValueError("CSV contains no data rows")
            
    except UnicodeDecodeError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File is not valid UTF-8 encoded CSV"
        )
    except ValueError as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid CSV format: {str(e)}"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Error parsing CSV: {str(e)}"
        )
    
    # Validate and separate records
    total_records = len(rows)
    valid_records = []
    invalid_breakdown = {}
    
    for row in rows:
        is_valid, error_type = validate_record(row)
        
        if is_valid:
            valid_records.append(row)
        else:
            invalid_breakdown[error_type] = invalid_breakdown.get(error_type, 0) + 1
    
    invalid_records = total_records - len(valid_records)
    
    # Analyze valid records
    analysis = analyze_valid_records(valid_records)
    
    # Prepare response
    summary = {
        "total_records": total_records,
        "valid_records": len(valid_records),
        "invalid_records": invalid_records,
    }
    
    response_data = {
        "status": "success",
        "timestamp": datetime.utcnow().isoformat() + "Z",
        "file_name": file.filename,
        "summary": summary,
        "invalid_breakdown": invalid_breakdown,
        "metrics": analysis,
    }
    
    # Store in session for export
    _last_analysis = {
        "summary": summary,
        "analysis": analysis,
        "file_name": file.filename,
    }
    
    return response_data


@app.get("/api/incidents/results/export")
async def export_results():
    """
    Export last analysis results as CSV.
    
    Returns:
        CSV file download
        
    Raises:
        404: No analysis available
        500: Export error
    """
    global _last_analysis
    
    if _last_analysis is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No analysis results available. Please upload and analyze a file first."
        )
    
    try:
        csv_string = generate_csv_string(_last_analysis["summary"], _last_analysis["analysis"])
        
        # Prepare file download
        output = io.StringIO(csv_string)
        
        return StreamingResponse(
            iter([csv_string]),
            media_type="text/csv",
            headers={"Content-Disposition": "attachment; filename=incidents_analysis_results.csv"}
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error generating CSV: {str(e)}"
        )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

