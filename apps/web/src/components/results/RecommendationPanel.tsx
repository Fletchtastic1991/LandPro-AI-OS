type Props = {
  interpretation: string;
  recommendation: string;
};

export default function RecommendationPanel({
  interpretation,
  recommendation,
}: Props) {
  return (
    <div>
      <p>{interpretation}</p>

      <p>
        <b>Recommended Action:</b> {recommendation}
      </p>
    </div>
  );
}