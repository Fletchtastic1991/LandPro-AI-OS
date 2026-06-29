from backend.contracts.analysis_result import AnalysisResult
from backend.engines.clearing_engine import ClearingInput, ClearingResult

def to_analysis_result(
    acres: float,
    clearing_input: ClearingInput,
    result: ClearingResult,
) -> AnalysisResult:
    
    
    return {
        "id": "temp",
        "created_at": "",

        "property": {
            "acreage": acres,
        },

       "classification": {
            "vegetation": clearing_input.vegetation,
            "terrain": clearing_input.terrain,
            "accessibility": clearing_input.accessibility,
        },

        "work": {
            "difficulty": result.crew.difficulty.lower(),

            "hours": {
                "min": result.hours.adjusted_min,
                "max": result.hours.adjusted_max,
                "adjusted": (
                    result.hours.adjusted_min +
                    result.hours.adjusted_max
                ) / 2,
            },

            "crew": {
                "size": result.crew.size,
                "assumption": result.crew.assumption,
            },
        },

        "cost": {
            "currency": "USD",

            "total": {
                "min": result.cost.total_min,
                "max": result.cost.total_max,
                "estimated": (
                    result.cost.total_min +
                    result.cost.total_max
                ) / 2,
            },

            "per_acre": {
                "min": result.cost.per_acre_min,
                "max": result.cost.per_acre_max,
                "estimated": (
                    result.cost.per_acre_min +
                    result.cost.per_acre_max
                ) / 2,
            },

            "drivers": [
                {
                    "label": d.label,
                    "impact": d.impact,
                    "severity": "medium",
                }
                for d in result.cost_drivers
            ],

            "baseline": {
                "per_acre": result.cost.per_acre_min,
                "explanation": result.cost.per_acre_note,
            },
        },

        "risk": {
            "factors": [
                {
                    "label": r.label,
                    "consequence": r.consequence,
                    "severity": r.severity,
                }
                for r in result.risk_factors
            ],

            "non_linear_flags": result.non_linear_flags,

            "disclaimer": result.confidence.disclaimer,
        },

        "insight": {
            "summary": result.severity.summary,

            "recommendation": {
                "action": result.recommendation.action,
                "rationale": result.recommendation.reason,
            },
        },

        "confidence": {
            "level": result.confidence.level.lower(),

            "breakdown": {
                "geometry": {
                    "level": result.confidence.breakdown.geometry.level.lower(),
                    "note": result.confidence.breakdown.geometry.note,
                },

                "site": {
                    "level": result.confidence.breakdown.site_conditions.level.lower(),
                    "note": result.confidence.breakdown.site_conditions.note,
                },

                "model": {
                    "level": result.confidence.breakdown.cost_model.level.lower(),
                    "note": result.confidence.breakdown.cost_model.note,
                },
            },

            "disclaimer": result.confidence.disclaimer,
        },
    }