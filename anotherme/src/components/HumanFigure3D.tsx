"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";

const C = {
  head:    "#67e8f9",
  torso:   "#818cf8",
  arm:     "#06b6d4",
  hip:     "#8b5cf6",
  leg:     "#7c3aed",
  scanner: "#06b6d4",
};

function Part({
  children,
  pos,
  rot = [0, 0, 0],
  color,
}: {
  children: React.ReactNode;
  pos: [number, number, number];
  rot?: [number, number, number];
  color: string;
}) {
  return (
    <mesh position={pos} rotation={rot as [number, number, number]}>
      {children}
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.7}
        transparent
        opacity={0.22}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
      <Edges color={color} lineWidth={1.2} />
    </mesh>
  );
}

function Scanner() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (Math.sin(clock.elapsedTime * 0.9) * 0.5 + 0.5);
    ref.current.position.y = -1.08 + t * 2.2;
    (ref.current.material as THREE.MeshBasicMaterial).opacity = 0.18 + t * 0.12;
  });
  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <planeGeometry args={[1.2, 0.018]} />
      <meshBasicMaterial color={C.scanner} transparent opacity={0.22} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
}

function Body() {
  const group = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (group.current) group.current.rotation.y += dt * 0.55;
  });

  return (
    <group ref={group}>
      {/* Head */}
      <Part pos={[0, 0.9, 0]} color={C.head}>
        <sphereGeometry args={[0.165, 14, 14]} />
      </Part>

      {/* Neck */}
      <Part pos={[0, 0.705, 0]} color={C.head}>
        <cylinderGeometry args={[0.066, 0.076, 0.15, 8]} />
      </Part>

      {/* Chest */}
      <Part pos={[0, 0.35, 0]} color={C.torso}>
        <boxGeometry args={[0.52, 0.54, 0.25]} />
      </Part>

      {/* Abdomen */}
      <Part pos={[0, 0.02, 0]} color={C.torso}>
        <boxGeometry args={[0.42, 0.2, 0.22]} />
      </Part>

      {/* Hips */}
      <Part pos={[0, -0.14, 0]} color={C.hip}>
        <boxGeometry args={[0.48, 0.2, 0.25]} />
      </Part>

      {/* Left shoulder */}
      <Part pos={[-0.32, 0.61, 0]} color={C.arm}>
        <sphereGeometry args={[0.078, 8, 8]} />
      </Part>
      {/* Right shoulder */}
      <Part pos={[0.32, 0.61, 0]} color={C.arm}>
        <sphereGeometry args={[0.078, 8, 8]} />
      </Part>

      {/* Left upper arm */}
      <Part pos={[-0.345, 0.37, 0]} rot={[0, 0, 0.22]} color={C.arm}>
        <cylinderGeometry args={[0.072, 0.063, 0.37, 8]} />
      </Part>
      {/* Right upper arm */}
      <Part pos={[0.345, 0.37, 0]} rot={[0, 0, -0.22]} color={C.arm}>
        <cylinderGeometry args={[0.072, 0.063, 0.37, 8]} />
      </Part>

      {/* Left elbow */}
      <Part pos={[-0.4, 0.16, 0]} color={C.arm}>
        <sphereGeometry args={[0.058, 8, 8]} />
      </Part>
      {/* Right elbow */}
      <Part pos={[0.4, 0.16, 0]} color={C.arm}>
        <sphereGeometry args={[0.058, 8, 8]} />
      </Part>

      {/* Left forearm */}
      <Part pos={[-0.42, -0.04, 0]} rot={[0, 0, 0.3]} color={C.arm}>
        <cylinderGeometry args={[0.062, 0.05, 0.33, 8]} />
      </Part>
      {/* Right forearm */}
      <Part pos={[0.42, -0.04, 0]} rot={[0, 0, -0.3]} color={C.arm}>
        <cylinderGeometry args={[0.062, 0.05, 0.33, 8]} />
      </Part>

      {/* Left hand */}
      <Part pos={[-0.455, -0.22, 0]} color={C.arm}>
        <sphereGeometry args={[0.05, 7, 7]} />
      </Part>
      {/* Right hand */}
      <Part pos={[0.455, -0.22, 0]} color={C.arm}>
        <sphereGeometry args={[0.05, 7, 7]} />
      </Part>

      {/* Left upper leg */}
      <Part pos={[-0.135, -0.4, 0]} color={C.hip}>
        <cylinderGeometry args={[0.092, 0.083, 0.46, 10]} />
      </Part>
      {/* Right upper leg */}
      <Part pos={[0.135, -0.4, 0]} color={C.hip}>
        <cylinderGeometry args={[0.092, 0.083, 0.46, 10]} />
      </Part>

      {/* Left knee */}
      <Part pos={[-0.135, -0.645, 0]} color={C.leg}>
        <sphereGeometry args={[0.072, 8, 8]} />
      </Part>
      {/* Right knee */}
      <Part pos={[0.135, -0.645, 0]} color={C.leg}>
        <sphereGeometry args={[0.072, 8, 8]} />
      </Part>

      {/* Left lower leg */}
      <Part pos={[-0.135, -0.82, 0]} color={C.leg}>
        <cylinderGeometry args={[0.072, 0.057, 0.38, 8]} />
      </Part>
      {/* Right lower leg */}
      <Part pos={[0.135, -0.82, 0]} color={C.leg}>
        <cylinderGeometry args={[0.072, 0.057, 0.38, 8]} />
      </Part>

      {/* Left foot */}
      <Part pos={[-0.135, -1.03, 0.042]} color={C.leg}>
        <boxGeometry args={[0.105, 0.065, 0.22]} />
      </Part>
      {/* Right foot */}
      <Part pos={[0.135, -1.03, 0.042]} color={C.leg}>
        <boxGeometry args={[0.105, 0.065, 0.22]} />
      </Part>

      {/* Scanner sweep */}
      <Scanner />
    </group>
  );
}

export default function HumanFigure3D() {
  return (
    <Canvas
      camera={{ position: [0, -0.06, 3.6], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
    >
      <ambientLight intensity={0.15} />
      <pointLight position={[2, 3, 2.5]} intensity={2} color="#06b6d4" />
      <pointLight position={[-2, -1, 2]} intensity={1.4} color="#8b5cf6" />
      <pointLight position={[0, 0, 3]} intensity={0.8} color="#ffffff" />
      <Body />
    </Canvas>
  );
}
