from typing import TypedDict, List


# -------------------------
# Property
# -------------------------

class Property(TypedDict):
    acreage: float


# -------------------------
# Classification
# -------------------------

class Classification(TypedDict):
    vegetation: str
    terrain: str
    accessibility: str


# -------------------------
# Work
# -------------------------

class Hours(TypedDict):
    min: float
    max: float
    adjusted: float


class Crew(TypedDict):
    size: int
    assumption: str


class Work(TypedDict):
    difficulty: str
    hours: Hours
    crew: Crew


# -------------------------
# Cost
# -------------------------

class EstimateRange(TypedDict):
    min: float
    max: float
    estimated: float


class CostDriver(TypedDict):
    label: str
    impact: str
    severity: str


class Baseline(TypedDict):
    per_acre: float
    explanation: str


class Cost(TypedDict):
    currency: str
    total: EstimateRange
    per_acre: EstimateRange
    drivers: List[CostDriver]
    baseline: Baseline


# -------------------------
# Risk
# -------------------------

class RiskFactor(TypedDict):
    label: str
    consequence: str
    severity: str


class Risk(TypedDict):
    factors: List[RiskFactor]
    non_linear_flags: List[str]
    disclaimer: str


# -------------------------
# Insight
# -------------------------

class Recommendation(TypedDict):
    action: str
    rationale: str


class Insight(TypedDict):
    summary: str
    recommendation: Recommendation


# -------------------------
# Confidence
# -------------------------

class ConfidenceBreakdownItem(TypedDict):
    level: str
    note: str


class ConfidenceBreakdown(TypedDict):
    geometry: ConfidenceBreakdownItem
    site: ConfidenceBreakdownItem
    model: ConfidenceBreakdownItem


class Confidence(TypedDict):
    level: str
    breakdown: ConfidenceBreakdown
    disclaimer: str


# -------------------------
# Root Contract
# -------------------------

class AnalysisResult(TypedDict):
    id: str
    created_at: str

    property: Property
    classification: Classification

    work: Work
    cost: Cost
    risk: Risk
    insight: Insight
    confidence: Confidence