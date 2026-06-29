import { ButtonHTMLAttributes } from "react";
import { colors, spacing } from "../../ui-system/index.ts";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      style={{
        background: colors.status.green,
        color: "#ffffff",
        border: "none",
        borderRadius: 10,
        padding: `${spacing.sm}px ${spacing.lg}px`,
        cursor: "pointer",
        fontWeight: 600,
      }}
    >
      {children}
    </button>
  );
}