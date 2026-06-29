import { colors, spacing } from "../../ui-system/index.ts";

type StatusType =
  | "GREEN"
  | "YELLOW"
  | "RED";

type StatusBadgeProps = {
  status: StatusType;
};

const statusMap = {
  GREEN: colors.status.green,
  YELLOW: colors.status.yellow,
  RED: colors.status.red,
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: `${spacing.xs}px ${spacing.sm}px`,
        borderRadius: 999,
        background: statusMap[status],
        color: "#000",
        fontWeight: 700,
        fontSize: 12,
      }}
    >
      {status}
    </div>
  );
}