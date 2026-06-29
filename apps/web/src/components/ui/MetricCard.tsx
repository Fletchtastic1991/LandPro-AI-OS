import { ReactNode } from "react";
import { colors, spacing } from "../../ui-system/index.ts";

type MetricCardProps = {
  label: string;
  value: ReactNode;
};

export default function MetricCard({
  label,
  value,
}: MetricCardProps) {
  return (
    <div
      style={{
        background: colors.bg.elevated,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: spacing.md,
      }}
    >
      <div
        style={{
          color: colors.text.muted,
          fontSize: 12,
          marginBottom: spacing.xs,
        }}
      >
        {label}
      </div>

      <div
        style={{
          fontSize: 18,
          fontWeight: 700,
        }}
      >
        {value}
      </div>
    </div>
  );
}