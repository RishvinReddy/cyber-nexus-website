"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { GLOBE_ARCS, createArcCurve } from "@/components/hero/globeData";

interface PacketTrack {
  curve: THREE.QuadraticBezierCurve3;
  speed: number;
  phase: number;
  critical: boolean;
  scaleFactor: number;
}

const ALL_TRACKS: PacketTrack[] = GLOBE_ARCS.flatMap((arc) => {
  const curve = createArcCurve(arc.from, arc.to);
  const critical = Boolean(arc.critical);
  // Lead packet + staggered echo packet per communication arc
  return [
    {
      curve,
      speed: arc.speed,
      phase: arc.phase,
      critical,
      scaleFactor: 1,
    },
    {
      curve,
      speed: arc.speed,
      phase: (arc.phase + 0.5) % 1,
      critical,
      scaleFactor: 0.72,
    },
  ];
});

const STANDARD_TRACKS = ALL_TRACKS.filter((t) => !t.critical);
const CRITICAL_TRACKS = ALL_TRACKS.filter((t) => t.critical);

export function SignalParticles({ paused = false }: { paused?: boolean }) {
  const standardMeshRef = React.useRef<THREE.InstancedMesh>(null);
  const criticalMeshRef = React.useRef<THREE.InstancedMesh>(null);
  const dummyRef = React.useRef(new THREE.Object3D());
  const pointRef = React.useRef(new THREE.Vector3());

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    const dummy = dummyRef.current;
    const point = pointRef.current;

    const updateGroup = (
      mesh: THREE.InstancedMesh | null,
      tracks: readonly PacketTrack[],
      baseScale: number
    ) => {
      if (!mesh) return;
      for (let idx = 0; idx < tracks.length; idx++) {
        const track = tracks[idx];
        if (!track) continue;
        const progress = (t * track.speed + track.phase) % 1;
        track.curve.getPoint(progress, point);
        dummy.position.copy(point);
        const pulse = 0.75 + Math.sin(progress * Math.PI) * 0.45;
        dummy.scale.setScalar(baseScale * track.scaleFactor * pulse);
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };

    updateGroup(standardMeshRef.current, STANDARD_TRACKS, 1);
    updateGroup(criticalMeshRef.current, CRITICAL_TRACKS, 1.3);
  });

  return (
    <group>
      {/* Standard lime-green signal packets */}
      <instancedMesh
        ref={standardMeshRef}
        args={[undefined, undefined, STANDARD_TRACKS.length]}
      >
        <sphereGeometry args={[0.014, 12, 12]} />
        <meshBasicMaterial color="#D4FF45" />
      </instancedMesh>

      {/* Critical priority signal packets */}
      <instancedMesh
        ref={criticalMeshRef}
        args={[undefined, undefined, CRITICAL_TRACKS.length]}
      >
        <sphereGeometry args={[0.017, 12, 12]} />
        <meshBasicMaterial color="#FF3B3B" />
      </instancedMesh>
    </group>
  );
}
