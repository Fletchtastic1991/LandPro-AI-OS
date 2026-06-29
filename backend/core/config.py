# engines/config.py
# ─────────────────────────────────────────────────────────────────────────────
# This is the Python mirror of your TypeScript pricingConfig.ts
# Single source of truth for all multipliers and rates.
#
# Rule: if you change a number here, it changes everywhere in Python.
# Just like pricingConfig.ts does in TypeScript.
# ─────────────────────────────────────────────────────────────────────────────


# ─── Pricing multipliers ──────────────────────────────────────────────────────
# These match DEFAULT_PRICING_CONFIG in src/lib/pricingConfig.ts exactly.
# If you change pricingConfig.ts, update these numbers too.

from typing import TypedDict
from backend.core.types.clearing import CrewByVegetationEntry


TERRAIN_MULTIPLIERS = {
    "flat":         1.0,
    "slight_slope": 1.25,   # matches pricingConfig.ts terrain.slight_slope
    "steep":        1.75,   # matches pricingConfig.ts terrain.steep
}

ACCESS_MULTIPLIERS = {
    "easy":      1.0,
    "moderate":  1.25,  # matches pricingConfig.ts accessibility.moderate
    "difficult": 1.5,   # matches pricingConfig.ts accessibility.difficult
}

WATER_MULTIPLIERS = {
    "none":          1.0,
    "pond_or_creek": 1.15,
    "wetland":       1.30,
}


# ─── Production hours per acre ────────────────────────────────────────────────
# How many machine hours does 1 acre take?
# These are ranges [min, max] — reality is never a single number.
# Matches PROD_HOURS in ClearingPro.ts exactly.

PRODUCTION_HOURS = {
    "conservative": {
        "light":  [12, 20],
        "medium": [28, 50],
        "heavy":  [60, 100],
    },
    "standard": {
        "light":  [6,  14],
        "medium": [15, 32],
        "heavy":  [22, 45],
    },
    "aggressive": {
        "light":  [5,  10],
        "medium": [12, 24],
        "heavy":  [28, 55],
    },
}


# ─── Labor rates ─────────────────────────────────────────────────────────────
# $/hr for machine and crew
# These match MACHINE_RATE and LABOR_RATE in ClearingPro.ts

MACHINE_RATE_PER_HR = 150   # $/hr for excavator/bulldozer/mulcher
LABOR_RATE_PER_HR   = 50    # $/hr per crew operator


# ─── Crew size by vegetation ──────────────────────────────────────────────────
# Matches CREW_BY_VEGETATION in ClearingPro.ts
# The justification explains WHY to contractors who question crew size.
class CrewByVegetationEntry(TypedDict):
    size: int
    assumption: str
    justification: str
CREW_BY_VEGETATION: dict[str, CrewByVegetationEntry] = {
    "light": {
        "size": 2,
        "assumption": "2 operators — light brush, skid steer + mower",
        "justification": "Light vegetation requires minimal crew",
    },

    "medium": {
        "size": 3,
        "assumption": "...",
        "justification": "...",
    },

    "heavy": {
        "size": 5,
        "assumption": "...",
        "justification": "...",
    },
}

# ─── Baseline for reality anchor ─────────────────────────────────────────────
# What does "normal" land clearing cost per acre?
# This is shown in reports to ground the estimate.

BASELINE_PER_ACRE_MIN = 2000    # $/acre for open, flat, easy land
BASELINE_PER_ACRE_MAX = 6000    # $/acre for open, flat, easy land
BASELINE_LABEL = "Typical open, dry land clearing (light vegetation, flat, easy access)"


# ─── Fence structure rules ────────────────────────────────────────────────────
# Matches STRUCTURE_RULES in FencePro.ts
class FenceTypeRulesEntry(TypedDict):
    default_spacing_ft: int
    rails_per_span: int
    concrete_per_post: float
    posts_per_day: int
    wire_strands: int
    description: str    

FENCE_TYPE_RULES: dict[str, FenceTypeRulesEntry] = {
    "wood": {
        "default_spacing_ft": 6,
        "rails_per_span":     3,
        "concrete_per_post":  2,
        "posts_per_day":      80,
        "wire_strands":       0,
        "description":        "Wood fence. 6 ft spacing, 3 rails per span.",
    },
    "chain_link": {
        "default_spacing_ft": 10,
        "rails_per_span":     0,
        "concrete_per_post":  1.5,
        "posts_per_day":      100,
        "wire_strands":       0,
        "description":        "Chain-link fence. 10 ft spacing, no rails.",
    },
    "farm": {
        "default_spacing_ft": 12,
        "rails_per_span":     0,
        "concrete_per_post":  1,
        "posts_per_day":      120,
        "wire_strands":       4,
        "description":        "Farm/agricultural fence. 12 ft spacing, 4 wire strands.",
    },
}

FENCE_DEFAULT_RATES = {
    "crew_size":            3,
    "daily_rate_usd":       1200,
    "post_cost_usd":        8,
    "concrete_bag_cost_usd": 7,
    "markup_pct":           20,
}