from fastapi import APIRouter
from backend.api.mappers.analysis_mapper import to_analysis_result
from backend.spatial_engine.geometry.polygon import geojson_to_acres
from backend.engines.clearing_engine import ClearingInput, run_clearing_engine
from fastapi.encoders import jsonable_encoder
from backend.api.models.analyze_request import AnalyzePolygonRequest
router = APIRouter()


@router.post("/polygon")


def analyze_polygon(payload: AnalyzePolygonRequest):
    
    print("RAW PAYLOAD:", payload.model_dump())
    acres = geojson_to_acres(payload.geometry)

    clearing_input = ClearingInput(
        acreage=acres,
        vegetation=payload.vegetation,
        terrain=payload.terrain,
        accessibility=payload.accessibility,
        water=payload.water,
        debris=payload.debris,
        structures=payload.structures,
        production_rate=payload.production_rate,
    )
    print("CLEARING INPUT:")
    print(clearing_input.model_dump())
    engine_result = run_clearing_engine(clearing_input)

    return jsonable_encoder(
    to_analysis_result(
        acres,
        clearing_input,
        engine_result
    )
)