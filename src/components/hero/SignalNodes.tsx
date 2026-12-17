"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import {
  GLOBE_HUBS,
  GLOBE_RADIUS,
  latLonToVector3,
} from "@/components/hero/globeData";

interface NodeTransform {
  id: string;
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
  critical: boolean;
  phase: number;
}

export function SignalNodes({ paused = false }: { paused?: boolean }) {
  const ringRefs = React.useRef<(THREE.Mesh | null)[]>([]);
  const secondaryRingRefs = React.useRef<(THREE.Mesh | null)[]>([]);

  const nodes = React.useMemo<NodeTransform[]>(() => {
    const up = new THREE.Vector3(0, 0, 1);
    return GLOBE_HUBS.map((hub, idx) => {
      const pos = latLonToVector3(hub.lat, hub.lon, GLOBE_RADIUS + 0.008);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
      return {
        id: hub.id,
        position: pos,
        quaternion: quat,
        critical: Boolean(hub.critical),
        phase: idx * 0.42,
      };
    });
  }, []);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();

    nodes.forEach((node, idx) => {
      const mesh = ringRefs.current[idx];
      if (mesh) {
        const cycle = (t * (node.critical ? 0.9 : 0.6) + node.phase) % 1;
        const scale = 0.6 + cycle * (node.critical ? 2.6 : 1.8);
        mesh.scale.set(scale, scale, 1);
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - cycle) * (node.critical ? 0.9 : 0.6);
      }

      const secMesh = secondaryRingRefs.current[idx];
      if (secMesh && node.critical) {
        const cycle2 = (t * 0.9 + node.phase + 0.5) % 1;
        const scale2 = 0.6 + cycle2 * 2.6;
        secMesh.scale.set(scale2, scale2, 1);
        const mat2 = secMesh.material as THREE.MeshBasicMaterial;
        mat2.opacity = (1 - cycle2) * 0.75;
      }
    });
  });

  return (
    <group>
      {nodes.map((node, idx) => (
        <group
          key={node.id}
          position={node.position}
          quaternion={node.quaternion}
        >
          {/* Illuminated hub core */}
          <mesh>
            <circleGeometry args={[node.critical ? 0.02 : 0.014, 16]} />
            <meshBasicMaterial
              color={node.critical ? "#FF3B3B" : "#D4FF45"}
              side={THREE.DoubleSide}
            />
          </mesh>

          {/* Subtle vertical beacon spike */}
          <mesh position={[0, 0, node.critical ? 0.024 : 0.014]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.002, 0.004, node.critical ? 0.048 : 0.028, 6]} />
            <meshBasicMaterial
              color={node.critical ? "#FF3B3B" : "#B7F000"}
              transparent
              opacity={0.75}
            />
          </mesh>

          {/* Primary expanding pulse wave */}
          <mesh
            ref={(el) => {
              ringRefs.current[idx] = el;
            }}
          >
            <ringGeometry args={[0.022, 0.03, 24]} />
            <meshBasicMaterial
              color={node.critical ? "#FF3B3B" : "#B7F000"}
              transparent
              opacity={0.6}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>

          {/* Secondary staggered pulse wave on critical hubs */}
          {node.critical && (
            <mesh
              ref={(el) => {
                secondaryRingRefs.current[idx] = el;
              }}
            >
              <ringGeometry args={[0.022, 0.03, 24]} />
              <meshBasicMaterial
                color="#FF3B3B"
                transparent
                opacity={0.5}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
}
