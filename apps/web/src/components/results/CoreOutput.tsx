type Props = {
  costRange: string;
  hoursRange: string;
};

export default function CoreOutput({
  costRange,
  hoursRange,
}: Props) {
  return (
    <div>
      <h3>Core Output</h3>

      <p>
        <b>Cost:</b> {costRange}
      </p>

      <p>
        <b>Hours:</b> {hoursRange}
      </p>
    </div>
  );
}