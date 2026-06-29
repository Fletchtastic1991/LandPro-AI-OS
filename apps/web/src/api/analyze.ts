import type { AnalysisResult } from "../types/analysis.ts";

export async function analyzePolygon(
  payload: any
): Promise<AnalysisResult> {
  const response = await fetch(
    "http://127.0.0.1:8000/analyze/polygon",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    }
  );

  if (!response.ok) {
    throw new Error("Analysis request failed");
  }

  const data = await response.json();

  return data;
}