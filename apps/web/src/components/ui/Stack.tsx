import { ReactNode } from "react";
import { spacing } from "../../ui-system/index.ts";

type StackProps = {
  children: ReactNode;
  gap?: number;
};

export default function Stack({
  children,
  gap = spacing.md,
}: StackProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap,
      }}
    >
      {children}
    </div>
  );
}