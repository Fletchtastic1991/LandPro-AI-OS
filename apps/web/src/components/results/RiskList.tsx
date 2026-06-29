type Props = {
  risks: any[];
};

export default function RiskList({ risks }: Props) {
  return (
    <ul>
      {risks.slice(0, 3).map((r: any, i: number) => (
        <li key={i}>
          <b>{r.label}</b>
        </li>
      ))}
    </ul>
  );
}