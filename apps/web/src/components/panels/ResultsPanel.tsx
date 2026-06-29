import AnalysisCard from "../AnalysisCard.tsx";
import AnalysisDisclaimer from "../AnalysisDisclaimer.tsx";

import Panel from "../ui/Panel.tsx";
import Stack from "../ui/Stack.tsx";

type ResultsPanelProps = {
  result: any;
};

export default function ResultsPanel({
  result,
}: ResultsPanelProps) {
  return (
    <Panel title="Analysis Results">
      <Stack>
        <AnalysisDisclaimer />

        {result && <AnalysisCard result={result} />}
      </Stack>
    </Panel>
  );
}