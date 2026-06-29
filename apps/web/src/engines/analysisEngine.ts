import { AnalysisResult } from "@/types/analysis.ts";

export function getStatus(analysis: AnalysisResult["analysis"]) {
  const confidence = analysis.confidence.level;
  const rf = analysis.risk_factors;
  const riskCount = Array.isArray(rf) ? rf.length : rf ? 1 : 0;

  if (confidence === "High" && riskCount <= 2) return "GREEN";
  if (confidence === "Medium" || riskCount <= 4) return "YELLOW";

  return "RED";
}

export function getInterpretation(status: string) {
  if (status === "GREEN") {
    return "Low risk project — safe to estimate and bid.";
  }

  if (status === "YELLOW") {
    return "Moderate uncertainty — verify site conditions before final pricing.";
  }

  return "High risk project — do NOT quote without field verification.";
}

export function getRecommendedAction(status: string, riskCount: number) {
  if (status === "GREEN") {
    return "Proceed with standard quoting.";
  }

  if (status === "YELLOW") {
    return "Validate site conditions before final pricing.";
  }

  if (status === "RED" && riskCount >= 4) {
    return "Require full on-site inspection before producing estimate.";
  }

  return "Collect additional site data before quoting.";
}

export function buildSummary(result: any) {
  const acres = result.geometry_acres;

  const costMin = result.analysis.cost.total_min;
  const costMax = result.analysis.cost.total_max;

  const veg =
    result.analysis.cost_drivers?.[0]?.label || "mixed conditions";

  return `${acres} acres • $${costMin.toLocaleString()}–$${costMax.toLocaleString()} • ${veg}`;
}