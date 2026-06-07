import { useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./style.css";

export default function App() {
  const [src, setSrc] = useState("A");
  const [dst, setDst] = useState("E");
  const [route, setRoute] = useState([]);
  const [loading, setLoading] = useState(false);

  const coords = {
    A: [12.90, 77.50],
    B: [12.91, 77.51],
    C: [12.89, 77.52],
    D: [12.92, 77.53],
    E: [12.93, 77.54],
  };

  const getRoute = async () => {
    setLoading(true);

    const res = await axios.get(
      `http://127.0.0.1:8000/route?src=${src}&dst=${dst}`
    );

    setRoute(res.data.best_path);
    setLoading(false);
  };

  return (
    <div className="container">

      {/* PANEL */}
      <div className="panel">
        <h1>🌍 Smart Route Navigator</h1>

        <input value={src} onChange={(e) => setSrc(e.target.value)} placeholder="Source (A-E)" />
        <input value={dst} onChange={(e) => setDst(e.target.value)} placeholder="Destination (A-E)" />

        <button onClick={getRoute}>
          {loading ? "Calculating..." : "Find Best Route"}
        </button>

        {loading && <div className="loader">⚡ Computing shortest path...</div>}

        {route.length > 0 && !loading && (
          <div className="result">
            <h3>⭐ Best Route</h3>
            <p>{route.join(" → ")}</p>
          </div>
        )}
      </div>

      {/* MAP */}
      <MapContainer center={[12.91, 77.52]} zoom={13} className="map">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {route.length > 0 && (
          <Polyline
            positions={route.map((p) => coords[p])}
            color="#00d4ff"
            weight={5}
          />
        )}
      </MapContainer>

    </div>
  );
}