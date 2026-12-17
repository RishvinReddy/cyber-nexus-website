"use client";

import * as React from "react";
import * as THREE from "three";
import { Line } from "@react-three/drei";
import { GLOBE_ARCS, createArcCurve } from "@/components/hero/globeData";

export function CommunicationArcs() {
  const arcLines = React.useMemo(() => {
    return GLOBE_ARCS.map((arc) => {
      const curve = createArcCurve(arc.from, arc.to);
      const points = curve
        .getPoints(48)
        .map((p: THREE.Vector3) => [p.x, p.y, p.z] as [number, number, number]);
      return {
        id: arc.id,
        points,
        critical: Boolean(arc.critical),
      };
    });
  }, []);

  return (
    <group>
      {arcLines.map((arc) => (
        <Line
          key={arc.id}
          points={arc.points}
          color={arc.critical ? "#FF3B3B" : "#B7F000"}
          lineWidth={arc.critical ? 1.5 : 1.0}
          transparent
          opacity={arc.critical ? 0.62 : 0.34}
        />
      ))}
    </group>
  );
}
