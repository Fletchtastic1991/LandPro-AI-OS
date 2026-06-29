import { useRef, useCallback } from "react";
import { Map, MapRef, NavigationControl } from "react-map-gl";

import MapboxDraw from "@mapbox/mapbox-gl-draw";
import "mapbox-gl/dist/mapbox-gl.css";
import "@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css";

export default function MapPanel(props: { onPolygonChange: (polygon: any) => void }) {
  const mapRef = useRef<MapRef | null>(null);
  const drawRef = useRef<MapboxDraw | null>(null);

  const token = import.meta.env.VITE_MAPBOX_TOKEN;

  const onLoad = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map) {
      console.error("Map not ready");
      return;
    }

    const draw = new MapboxDraw({
      displayControlsDefault: false,
      controls: {
        polygon: true,
        trash: true,
      },
    });

    drawRef.current = draw;

    map.addControl(draw);

    console.log("Draw control attached");

    // IMPORTANT: attach AFTER control is added
    map.on("draw.create", handleUpdate);
    map.on("draw.update", handleUpdate);
    map.on("draw.delete", handleUpdate);
  }, []);

  const handleUpdate = () => {
    const draw = drawRef.current;
    if (!draw) {
      console.warn("Draw not initialized");
      return;
    }

    const data = draw.getAll();

    console.log("🔥 GEOJSON UPDATE:", JSON.stringify(data, null, 2));

    if (!data.features.length) {
      console.log("No polygons yet");
      return;
    }

    const polygon = data.features[0];

    console.log("📍 ACTIVE POLYGON:", polygon);
    
    props.onPolygonChange(polygon);

    // THIS is where acreage will come later
    if (polygon.geometry.type !== "Polygon" && polygon.geometry.type !== "MultiPolygon") {
      console.warn("Unsupported geometry type", polygon.geometry.type);
      return;
    }

    const coords = polygon.geometry.coordinates;
    console.log("COORDS:", coords);
  };

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <Map
        ref={mapRef}
        mapboxAccessToken={token}
        initialViewState={{
          longitude: -84.39,
          latitude: 33.75,
          zoom: 12,
        }}
        mapStyle="mapbox://styles/mapbox/satellite-streets-v12"
        onLoad={onLoad}
      >
        <NavigationControl position="top-right" />
      </Map>
    </div>
  );
}