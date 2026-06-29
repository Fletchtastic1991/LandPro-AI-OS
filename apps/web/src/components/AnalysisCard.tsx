import Panel from "./ui/Panel.tsx";
import SectionTitle from "./ui/SectionTitle.tsx";
import StatusBadge from "./ui/StatusBadge.tsx";
import MetricCard from "./ui/MetricCard.tsx";
import Stack from "./ui/Stack.tsx";
import type { AnalysisResult } from "../types/analysis.ts";

type AnalysisCardProps = {
  result: AnalysisResult | null;
};

export default function AnalysisCard({
  result,
}: AnalysisCardProps) {
  if (!result) return null;

  return (
    <Panel title="Land Analysis">
      <Stack>
        {/* STATUS ROW */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <SectionTitle>Summary</SectionTitle>

          <StatusBadge status="YELLOW" />
        </div>

        {/* METRICS GRID (foundation version) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          <MetricCard
            label="Cost Range"
              value={`$${result.cost.total.min} - $${result.cost.total.max}`}
          />
          <MetricCard
            label="Hours"
            value={`${result.work.hours.min} - ${result.work.hours.max}`}
          />
          <MetricCard
            label="Acres"
            value={result.property.acreage.toFixed(1)}
          />
        </div>

        {/* INSIGHT SECTION */}
        <div
          style={{
            marginTop: 8,
          }}
        >
          <SectionTitle>Recommendation</SectionTitle>

          <p
            style={{
              opacity: 0.8,
              lineHeight: 1.5,
            }}
          >
            {result.insight.recommendation.action ||
              "No recommendation available."}
          </p>
        </div>

        <SectionTitle>Confidence</SectionTitle>

        <p
          style={{
            opacity: 0.8,
            lineHeight: 1.5,
          }}
        >
          Level: {result.confidence.level}
        </p>

        {/* WARNINGS */}
        {Array.isArray(result.risk.factors) && result.risk.factors.length > 0 && (
          <div
            style={{
              marginTop: 12,
            }}
          >
            <SectionTitle>Notes</SectionTitle>

            <ul>
              {result.risk.factors.map((rf, i) => (
                <li key={i} style={{ opacity: 0.8 }}>
                  {rf.label}: {rf.consequence} ({rf.severity})
                </li>
              ))}
            </ul>
          </div>
        )}
      </Stack>
    </Panel>
  );
}