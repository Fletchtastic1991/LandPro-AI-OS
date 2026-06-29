import { ReactNode } from "react";
import { colors, spacing } from "../../ui-system/index.ts";

type SectionTitleProps = {
  children: ReactNode;
};

export default function SectionTitle({
  children,
}: SectionTitleProps) {
  return (
    <h2
      style={{
        marginTop: 0,
        marginBottom: spacing.lg,
        color: colors.text.primary,
        fontSize: 20,
        fontWeight: 700,
      }}
    >
      {children}
    </h2>
  );
}