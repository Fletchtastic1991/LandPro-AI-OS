type Props = {
  level: string;
};

export default function SeverityBadge({ level }: Props) {

  let background = "#16a34a";

  if (level === "YELLOW") {
    background = "#ca8a04";
  }

  if (level === "RED") {
    background = "#dc2626";
  }

  return (
    <div
      style={{
        background,
        color: "white",
        padding: "0.5rem 1rem",
        borderRadius: "8px",
        display: "inline-block",
        fontWeight: "bold",
        marginBottom: "1rem"
      }}
    >
      Status: {level}
    </div>
  );
}