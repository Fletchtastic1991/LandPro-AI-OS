import AppShell from "./layout/AppShell.tsx";
import Sidebar from "./components/navigation/Sidebar.tsx";
import Header from "./components/layout/Header.tsx";
import { useState } from "react";
import { analyzePolygon } from "./api/analyze.ts";
import InputPanel from "./components/panels/InputPanel.tsx";
import MapPanel from "./components/panels/MapPanel.tsx";
import ResultsPanel from "./components/panels/ResultsPanel.tsx";
import { AnalysisResult } from "./types/analysis.ts";

function App() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [vegetation, setVegetation] = useState("heavy");
  const [terrain, setTerrain] = useState("flat");
  const [accessibility, setAccessibility] = useState("moderate");
  const [Error, setError] = useState("");
  const [polygon, setPolygon] = useState<any>(null);
  
  async function handleAnalyze() {
    console.log("Starting analysis...");
    setLoading(true);
    setError("");

    if (!polygon) {
      setError("No polygon selected.");
      setLoading(false);
      return;
    }

    const payload = {
      geometry: polygon.geometry,

      vegetation,
      terrain,
      accessibility,

      water: "none",
      debris: "none",
      structures: "none",
      production_rate: "standard"
    };


    try {

    const response = await analyzePolygon(payload);
    console.log(
      "API RESPONSE:",
      JSON.stringify(response, null, 2)
    );

    setResult(response);

  } catch (err) {

    console.error(err);
    setError("Analysis failed.");

  } finally {

    setLoading(false);

  }
}
return (
  <AppShell
    sidebar={<Sidebar />}
    header={<Header />}
  >
<div
  style={{
    display: "flex",
    gap: "24px",
    height: "100%",
  }}
>
  {/* LEFT */}
  <div style={{ width: "28%" }}>
    <InputPanel
      vegetation={vegetation}
      terrain={terrain}
      accessibility={accessibility}
      setVegetation={setVegetation}
      setTerrain={setTerrain}
      setAccessibility={setAccessibility}
      handleAnalyze={handleAnalyze}
      loading={loading}
      error={Error}
    />
  </div>

  {/* CENTER */}
  <div style={{ width: "44%" }}>
    <MapPanel onPolygonChange={setPolygon} />
  </div>

  {/* RIGHT */}
  <div style={{ width: "28%" }}>
    <ResultsPanel result={result} />
      </div>
    </div>
  </AppShell>
);
}

export default App;