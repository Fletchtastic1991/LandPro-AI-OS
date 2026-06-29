from dataclasses import dataclass
from backend.core.config import CREW_BY_VEGETATION


@dataclass
class InputContext:
    acreage: float
    vegetation: str
    terrain: str
    accessibility: str


def normalize_input(raw: dict) -> InputContext:
    return InputContext(
        acreage=float(raw["acreage"]),
        vegetation=raw["vegetation"].lower(),
        terrain=raw["terrain"].lower(),
        accessibility=raw["accessibility"].lower(),
    )


def classify(ctx: InputContext) -> dict:
    if ctx.vegetation == "light":
        difficulty = "low"
    elif ctx.vegetation == "medium":
        difficulty = "moderate"
    else:
        difficulty = "high"

    return {"difficulty": difficulty}


def compute_hours(ctx: InputContext, difficulty: str) -> dict:
    base_rate = {
        "low": 18,
        "moderate": 28,
        "high": 45
    }[difficulty]

    terrain_multiplier = {
        "flat": 1.0,
        "slight slope": 1.15,
        "steep": 1.5
    }[ctx.terrain]

    accessibility_multiplier = {
        "easy": 1.0,
        "moderate": 1.2,
        "hard": 1.4
    }[ctx.accessibility]

    rate = base_rate * terrain_multiplier * accessibility_multiplier
    total = ctx.acreage * rate

    return {
        "min": total * 0.65,
        "max": total * 1.35,
        "adjusted": total
    }


def compute_cost(hours: dict) -> dict:
    rate = 230
    estimated = hours["adjusted"] * rate

    return {
        "currency": "USD",
        "total": {
            "min": estimated * 0.7,
            "max": estimated * 1.3,
            "estimated": estimated
        }
    }


def compute_crew(vegetation: str):
    return CREW_BY_VEGETATION[vegetation]


def build_result(ctx, classification, hours, crew, cost):
    return {
        "work": {
            "difficulty": classification["difficulty"],
            "hours": hours,
            "crew": crew,
        },
        "cost": cost,
    }


def run_clearing_analysis(input_data: dict):
    ctx = normalize_input(input_data)

    classification = classify(ctx)

    hours = compute_hours(ctx, classification["difficulty"])

    crew = compute_crew(ctx.vegetation)

    cost = compute_cost(hours)

    return build_result(ctx, classification, hours, crew, cost)