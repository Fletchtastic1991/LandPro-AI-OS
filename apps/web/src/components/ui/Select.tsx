import { SelectHTMLAttributes } from "react";
import { colors, spacing } from "../../ui-system/index.ts";

type SelectProps =
  SelectHTMLAttributes<HTMLSelectElement>;

export default function Select(props: SelectProps) {
  return (
    <select
      {...props}
      style={{
        width: "100%",
        padding: spacing.sm,
        borderRadius: 10,
        border: `1px solid ${colors.border}`,
        background: colors.bg.elevated,
        color: colors.text.primary,
        marginTop: spacing.xs,
      }}
    />
  );
}