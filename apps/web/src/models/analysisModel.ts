import type { AnalysisResult } from "../types/analysis.ts";
import { getStatus, getInterpretation, getRecommendedAction } from "../engines/analysisEngine.ts";

export type AnalysisViewModel = {
  status: string;
  summary: string;
  interpretation: string;
  recommendation: string;
  costRange: string;
  hoursRange: string;
  risks: { label: string }[];
};

export function createAnalysisViewModel(result: AnalysisResult): AnalysisViewModel {
  const status = getStatus(result.analysis);

  const costMin = result.analysis.cost.total_min;
  const costMax = result.analysis.cost.total_max;

  const hoursMin = result.analysis.hours.adjusted_min;
  const hoursMax = result.analysis.hours.adjusted_max;

  const veg =
    result.analysis.cost_drivers?.[0]?.label || "mixed conditions";

  return {
    status,

    summary: `${result.geometry_acres} acres • $${costMin.toLocaleString()}–$${costMax.toLocaleString()} • ${veg}`,

    interpretation: getInterpretation(status),

    recommendation: getRecommendedAction(
      status,
      result.analysis.risk_factors.length
    ),

    costRange: `$${costMin.toLocaleString()} - $${costMax.toLocaleString()}`,

    hoursRange: `${hoursMin} - ${hoursMax}`,

    risks: result.analysis.risk_factors,
  };
}