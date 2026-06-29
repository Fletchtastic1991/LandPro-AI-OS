import { colors } from "../../ui-system/index.ts";

export default function Header() {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <strong style={{ color: colors.text.primary }}>
          Land Analysis
        </strong>
      </div>

      <div
        style={{
          color: colors.text.muted,
          fontSize: 14,
        }}
      >
        System Active
      </div>
    </div>
  );
}