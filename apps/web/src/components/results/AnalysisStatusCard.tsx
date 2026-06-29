type Props = {
  status: string;
};

export default function AnalysisStatusCard({ status }: Props) {
  return (
    <div>
      <p>Status: {status}</p>
    </div>
  );
}