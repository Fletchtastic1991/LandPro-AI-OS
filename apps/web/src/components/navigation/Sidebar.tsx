import { colors, spacing } from "../../ui-system/index.ts";

const navItems = [
  "Analysis",
  "Projects",
  "Maps",
  "Reports",
  "Settings",
];

export default function Sidebar() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      {/* Brand */}
      <div
        style={{
          marginBottom: spacing.xl,
        }}
      >
        <h2
          style={{
            margin: 0,
            color: colors.text.primary,
          }}
        >
          LandPro
        </h2>

        <p
          style={{
            marginTop: spacing.xs,
            color: colors.text.muted,
            fontSize: 14,
          }}
        >
          Intelligence Platform
        </p>
      </div>

      {/* Navigation */}
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: spacing.sm,
        }}
      >
        {navItems.map((item) => (
          <button
            key={item}
            style={{
              background: "transparent",
              border: "none",
              color: colors.text.secondary,
              textAlign: "left",
              padding: spacing.md,
              borderRadius: 10,
              cursor: "pointer",
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      {/* Bottom Section */}
      <div
        style={{
          marginTop: "auto",
          color: colors.text.muted,
          fontSize: 12,
        }}
      >
        LandPro v1
      </div>
    </div>
  );
}