import { spacing, colors } from "../../ui-system/index.ts";
import Panel from "../ui/Panel.tsx";
import Button from "../ui/button.tsx";
import Select from "../ui/Select.tsx";

type InputPanelProps = {
  vegetation: string;
  terrain: string;
  accessibility: string;

  setVegetation: (value: string) => void;
  setTerrain: (value: string) => void;
  setAccessibility: (value: string) => void;

  handleAnalyze: () => void;

  loading: boolean;
  error: string;
};

export default function InputPanel({
  vegetation,
  terrain,
  accessibility,
  setVegetation,
  setTerrain,
  setAccessibility,
  handleAnalyze,
  loading,
  error,
}: InputPanelProps) {
  return (
    <Panel title="Land Analysis Inputs">

      <div style={{ marginBottom: spacing.md }}>
        <label>Vegetation</label>

        <Select
          value={vegetation}
          onChange={(e) => setVegetation(e.target.value)}
        >
          <option value="light">Light</option>
          <option value="medium">Medium</option>
          <option value="heavy">Heavy</option>
        </Select>
      </div>

      <div style={{ marginBottom: spacing.md }}>
        <label>Terrain</label>

        <Select
          value={terrain}
          onChange={(e) => setTerrain(e.target.value)}
        >
          <option value="flat">Flat</option>
          <option value="slight_slope">Slight Slope</option>
          <option value="steep">Steep</option>
        </Select>
      </div>

      <div style={{ marginBottom: spacing.lg }}>
        <label>Accessibility</label>

        <Select
          value={accessibility}
          onChange={(e) => setAccessibility(e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="moderate">Moderate</option>
          <option value="difficult">Difficult</option>
        </Select>
      </div>

      <Button
        onClick={handleAnalyze}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze Polygon"}
      </Button>

      {error && (
        <p
          style={{
            color: colors.status.red,
            marginTop: spacing.md,
          }}
        >
          {error}
        </p>
      )}
    </Panel>
  );
}