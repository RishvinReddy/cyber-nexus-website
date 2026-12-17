"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { GLOBE_RADIUS } from "@/components/hero/globeData";

interface OrbitSpec {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  color: string;
  opacity: number;
}

const ORBITS: readonly OrbitSpec[] = [
  {
    radius: GLOBE_RADIUS * 1.15,
    tilt: [0.48, 0.2, 0.35],
    speed: 0.55,
    color: "#B7F000",
    opacity: 0.2,
  },
  {
    radius: GLOBE_RADIUS * 1.21,
    tilt: [-0.62, 0.45, -0.25],
    speed: -0.4,
    color: "#38BDF8",
    opacity: 0.16,
  },
];

export function OrbitalSatellites({ paused = false }: { paused?: boolean }) {
  const satRefs = React.useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();

    ORBITS.forEach((orbit, idx) => {
      const sat = satRefs.current[idx];
      if (!sat) return;
      const angle = t * orbit.speed + idx * 2.1;
      sat.position.set(
        Math.cos(angle) * orbit.radius,
        Math.sin(angle) * orbit.radius,
        0
      );
    });
  });

  return (
    <group>
      {ORBITS.map((orbit, idx) => (
        <group key={idx} rotation={orbit.tilt}>
          {/* Subtle orbital relay ring */}
          <mesh>
            <ringGeometry args={[orbit.radius - 0.0025, orbit.radius + 0.0025, 96]} />
            <meshBasicMaterial
              color={orbit.color}
              transparent
              opacity={orbit.opacity}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>

          {/* Orbiting relay satellite node */}
          <mesh
            ref={(el) => {
              satRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.018, 12, 12]} />
            <meshBasicMaterial color={idx === 0 ? "#D4FF45" : "#7DD3FC"} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
