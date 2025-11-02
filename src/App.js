// App.jsx
import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function SolarPanel({ position, rotation }) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={[1, 0.05, 2]} />
      <meshStandardMaterial color="#003366" />
    </mesh>
  );
}

function Roof() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial color="#666" />
    </mesh>
  );
}

function PVSystem() {
  const panels = [];
  for (let x = -3; x <= 3; x += 2) {
    for (let y = -3; y <= 3; y += 2) {
      panels.push(<SolarPanel key={`${x}-${y}`} position={[x, 0.05, y]} />);
    }
  }
  return <>{panels}</>;
}

export default function App() {
  const [tilt, setTilt] = useState(30);
  const [azimuth, setAzimuth] = useState(180);

  const energy = Math.round(Math.cos((tilt * Math.PI) / 180) * 1200);

  return (
    <div style={{ height: "100vh", width: "100vw", background: "#111", color: "white" }}>
      <h2 style={{ textAlign: "center", margin: 10 }}>PV Designer 3D</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: 20 }}>
        <label>
          Наклон: 
          <input type="range" min="0" max="60" value={tilt} onChange={(e) => setTilt(e.target.value)} />
          {tilt}°
        </label>
        <label>
          Азимут:
          <input type="range" min="0" max="360" value={azimuth} onChange={(e) => setAzimuth(e.target.value)} />
          {azimuth}°
        </label>
      </div>

      <div style={{ height: "80vh" }}>
        <Canvas camera={{ position: [5, 5, 5] }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Roof />
          <PVSystem />
          <OrbitControls />
        </Canvas>
      </div>

      <div style={{ textAlign: "center", marginTop: 10 }}>
        Очаквана годишна продукция: <b>{energy}</b> kWh/kWp
      </div>
    </div>
  );
}
