"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HotelModelProps {
  paused: boolean;
}

function createHotelSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#111318";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#D4AD6A";
    ctx.lineWidth = 3;
    ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);
    ctx.fillStyle = "#D4AD6A";
    ctx.font = "bold 30px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("HOTEL", canvas.width / 2, canvas.height / 2 + 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function PalmTree({ position }: { position: [number, number, number] }) {
  const frondAngles = [0, 1.25, 2.5, 3.75, 5.0];
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 0.36, 0]} rotation={[0.04, 0, -0.05]}>
        <cylinderGeometry args={[0.03, 0.05, 0.72, 8]} />
        <meshStandardMaterial color="#5C4B32" roughness={0.85} />
      </mesh>
      {/* Fronds */}
      <group position={[0.02, 0.72, 0]}>
        {frondAngles.map((angle, idx) => (
          <mesh
            key={idx}
            rotation={[0.55, angle, 0.25]}
            position={[Math.sin(angle) * 0.14, 0.02, Math.cos(angle) * 0.14]}
          >
            <boxGeometry args={[0.08, 0.02, 0.34]} />
            <meshStandardMaterial color="#355242" roughness={0.7} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function BoutiqueHotelMesh({ paused }: { paused: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const riseProgress = useRef(0);
  const signTexture = useMemo(() => createHotelSignTexture(), []);

  useEffect(() => {
    return () => {
      signTexture.dispose();
    };
  }, [signTexture]);

  useFrame((state, delta) => {
    if (paused || !rootRef.current) return;

    // Smooth entrance rise on load
    if (riseProgress.current < 1) {
      riseProgress.current = Math.min(1, riseProgress.current + delta * 1.15);
    }
    const eased = 1 - Math.pow(1 - riseProgress.current, 3);
    const idleFloat = Math.sin(state.clock.elapsedTime * 0.8) * 0.035;

    rootRef.current.position.y = -0.35 + (1 - eased) * -0.55 + idleFloat;
    rootRef.current.rotation.y =
      -Math.PI / 4 + Math.sin(state.clock.elapsedTime * 0.35) * 0.04;
  });

  const floors = [0, 1, 2];
  const windowCols = [-0.54, -0.18, 0.18, 0.54];

  return (
    <group ref={rootRef} position={[0, -0.35, 0]} rotation={[0, -Math.PI / 4, 0]}>
      {/* Round Platform with Glowing Gold Rim */}
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[1.65, 1.72, 0.16, 48]} />
        <meshStandardMaterial color="#111318" roughness={0.55} metalness={0.25} />
      </mesh>
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.56, 1.66, 64]} />
        <meshBasicMaterial color="#D4AD6A" transparent opacity={0.85} />
      </mesh>
      {/* Soft Floor Reflection */}
      <mesh position={[0, -0.23, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.9, 48]} />
        <meshBasicMaterial color="#D4AD6A" transparent opacity={0.09} />
      </mesh>

      {/* Main 3-Storey Dark Stone Body */}
      <mesh position={[0, 0.82, 0]}>
        <boxGeometry args={[1.62, 1.78, 1.32]} />
        <meshStandardMaterial color="#161922" roughness={0.7} metalness={0.18} />
      </mesh>

      {/* Horizontal Architectural Floor Bands */}
      {[0.46, 0.98, 1.5].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]}>
          <boxGeometry args={[1.66, 0.04, 1.36]} />
          <meshStandardMaterial color="#232836" roughness={0.5} metalness={0.35} />
        </mesh>
      ))}

      {/* Warm Lit Windows (Front +Z and Right +X corner) */}
      {floors.map((floor) =>
        windowCols.map((x, col) => (
          <mesh
            key={`front-${floor}-${col}`}
            position={[x, 0.7 + floor * 0.5, 0.67]}
          >
            <planeGeometry args={[0.2, 0.28]} />
            <meshStandardMaterial
              color="#D4AD6A"
              emissive="#D4AD6A"
              emissiveIntensity={0.85 - floor * 0.08}
              roughness={0.2}
            />
          </mesh>
        ))
      )}

      {floors.map((floor) =>
        [-0.36, 0, 0.36].map((z, col) => (
          <mesh
            key={`side-${floor}-${col}`}
            position={[0.82, 0.7 + floor * 0.5, z]}
            rotation={[0, Math.PI / 2, 0]}
          >
            <planeGeometry args={[0.2, 0.28]} />
            <meshStandardMaterial
              color="#D4AD6A"
              emissive="#C89B54"
              emissiveIntensity={0.62 - floor * 0.06}
              roughness={0.2}
            />
          </mesh>
        ))
      )}

      {/* Ground Floor Glass Entrance + Gold Canopy */}
      <mesh position={[0, 0.2, 0.67]}>
        <planeGeometry args={[0.56, 0.44]} />
        <meshStandardMaterial
          color="#D4AD6A"
          emissive="#D4AD6A"
          emissiveIntensity={0.55}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh position={[0, 0.43, 0.79]}>
        <boxGeometry args={[0.74, 0.04, 0.28]} />
        <meshStandardMaterial color="#D4AD6A" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Roof Cornice + HOTEL Sign */}
      <mesh position={[0, 1.75, 0]}>
        <boxGeometry args={[1.72, 0.1, 1.42]} />
        <meshStandardMaterial color="#232836" roughness={0.45} metalness={0.35} />
      </mesh>
      <mesh position={[0, 1.81, 0]}>
        <boxGeometry args={[1.74, 0.025, 1.44]} />
        <meshStandardMaterial color="#D4AD6A" metalness={0.65} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.98, 0.52]}>
        <boxGeometry args={[0.86, 0.22, 0.06]} />
        <meshStandardMaterial map={signTexture} roughness={0.4} />
      </mesh>

      {/* Small Palm Trees */}
      <PalmTree position={[-1.08, -0.04, 0.85]} />
      <PalmTree position={[1.08, -0.04, 0.85]} />
      <PalmTree position={[1.08, -0.04, -0.62]} />
    </group>
  );
}

export default function HotelModel({ paused }: HotelModelProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={paused ? "never" : "always"}
      camera={{ position: [0, 1.65, 5.2], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.65} color="#F7F4EE" />
      <directionalLight position={[4, 6, 4]} intensity={1.4} color="#F7F4EE" />
      <pointLight position={[0, 1.8, 2.5]} intensity={1.2} color="#D4AD6A" distance={7} />
      <BoutiqueHotelMesh paused={paused} />
    </Canvas>
  );
}

