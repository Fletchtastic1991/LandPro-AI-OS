import React from "react";
import { layout, colors, spacing } from "../ui-system/index.ts";

type AppShellProps = {
  sidebar: React.ReactNode;
  header: React.ReactNode;
  children: React.ReactNode;
};

export default function AppShell({
  sidebar,
  header,
  children,
}: AppShellProps) {
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        background: colors.bg.primary,
        color: colors.text.primary,
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          width: layout.sidebarWidth,
          background: colors.bg.secondary,
          borderRight: `1px solid ${colors.border}`,
          padding: spacing.md,
        }}
      >
        {sidebar}
      </aside>

      {/* Main Area */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <header
          style={{
            height: layout.headerHeight,
            display: "flex",
            alignItems: "center",
            padding: `0 ${spacing.lg}px`,
            borderBottom: `1px solid ${colors.border}`,
            background: colors.bg.secondary,
          }}
        >
          {header}
        </header>

        {/* Content */}
        <main
          style={{
            flex: 1,
            padding: spacing.lg,
            overflow: "auto",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}