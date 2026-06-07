import { useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Polyline, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./style.css";

export default function App() {
  const [src, setSrc] = useState("A");
  const [dst, setDst] = useState("E");
  const [route, setRoute] = useState([]);
  const [distance, setDistance] = useState(null);

  const coords = {
    A: [12.90, 77.50],
    B: [12.91, 77.51],
    C: [12.89, 77.52],
    D: [12.92, 77.53],
    E: [12.93, 77.54],
  };

  const getRoute = async () => {
    const res = await axios.get(
      `http://127.0.0.1:8000/route?src=${src}&dst=${dst}`
    );

    setRoute(res.data.path);
    setDistance(res.data.distance);
  };

  return (
    <div className="container">

      {/* LEFT PANEL */}
      <div className="panel">
        <h1>🚀 Smart Route Navigator</h1>

        <div className="inputBox">
          <input value={src} onChange={(e) => setSrc(e.target.value)} placeholder="Source" />
          <input value={dst} onChange={(e) => setDst(e.target.value)} placeholder="Destination" />
        </div>

        <button onClick={getRoute}>Find Best Route</button>

        {distance && (
          <div className="result">
            <p>⚡ Distance: <b>{distance}</b></p>
            <p>🛣 Route: {route.join(" → ")}</p>
          </div>
        )}
      </div>

      {/* MAP */}
      <MapContainer center={[12.91, 77.52]} zoom={13} className="map">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {route.length > 0 && (
          <Polyline
            positions={route.map((p) => coords[p])}
            color="blue"
          />
        )}

        {route.map((r, i) => (
          <Marker key={i} position={coords[r]} />
        ))}
      </MapContainer>
    </div>
  );
}