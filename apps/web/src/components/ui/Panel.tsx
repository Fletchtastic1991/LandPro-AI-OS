import { ReactNode } from "react";
import { colors, spacing } from "../../ui-system/index.ts";

type PanelProps = {
  children: ReactNode;
  title?: string;
};

export default function Panel({
  children,
  title,
}: PanelProps) {
  return (
    <div
      style={{
        background: colors.bg.secondary,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: spacing.lg,
      }}
    >
      {title && (
        <h2
          style={{
            marginTop: 0,
            marginBottom: spacing.lg,
          }}
        >
          {title}
        </h2>
      )}

      {children}
    </div>
  );
}