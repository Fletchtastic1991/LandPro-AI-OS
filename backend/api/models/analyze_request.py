#backend/api/models/analyze_request.py

from pydantic import BaseModel
from typing import Dict, Any

class AnalyzePolygonRequest(BaseModel):
    geometry: Dict[str, Any]

    vegetation: str = "moderate"
    terrain: str = "flat"
    accessibility: str = "moderate"

    water: str = "none"
    debris: str = "none"
    structures: str = "none"

    production_rate: str = "standard"