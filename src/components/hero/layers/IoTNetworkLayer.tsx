"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  GLOBE_RADIUS,
  IOT_ARCS,
  IOT_NODES,
  createArcCurve,
  latLonToVector3,
  type EcosystemNode,
} from "@/components/hero/globeData";

interface IoTNetworkLayerProps {
  paused?: boolean;
  emphasis: "default" | "active" | "subdued";
  onHoverNode?: (node: EcosystemNode | null) => void;
}

export function IoTNetworkLayer({
  paused = false,
  emphasis,
  onHoverNode,
}: IoTNetworkLayerProps) {
  const packetsRef = React.useRef<THREE.InstancedMesh>(null);
  const pulseRefs = React.useRef<(THREE.Mesh | null)[]>([]);
  const nodeGroupRefs = React.useRef<(THREE.Group | null)[]>([]);
  const hoveredIdRef = React.useRef<string | null>(null);
  const dummyRef = React.useRef(new THREE.Object3D());
  const pointRef = React.useRef(new THREE.Vector3());

  const opacityFactor =
    emphasis === "active" ? 1 : emphasis === "subdued" ? 0.25 : 0.78;

  const nodes = React.useMemo(() => {
    const up = new THREE.Vector3(0, 0, 1);
    return IOT_NODES.map((node, idx) => {
      const pos = latLonToVector3(node.lat, node.lon, GLOBE_RADIUS + 0.016);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
      return { node, pos, quat, phase: idx * 0.37 };
    });
  }, []);

  const arcs = React.useMemo(() => {
    return IOT_ARCS.map((arc) => {
      const curve = createArcCurve(arc.from, arc.to, GLOBE_RADIUS + 0.012, 0.18);
      const points = curve
        .getPoints(36)
        .map((p) => [p.x, p.y, p.z] as [number, number, number]);
      return { id: arc.id, curve, points, speed: arc.speed, phase: arc.phase };
    });
  }, []);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();

    nodes.forEach(({ node, phase }, idx) => {
      const ring = pulseRefs.current[idx];
      if (ring) {
        const cycle = (t * 0.45 + phase) % 1;
        const scale = 0.7 + cycle * (node.isGateway ? 2.1 : 1.5);
        ring.scale.set(scale, scale, 1);
        const mat = ring.material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - cycle) * 0.55 * opacityFactor;
      }

      const group = nodeGroupRefs.current[idx];
      if (group) {
        const targetScale = hoveredIdRef.current === node.id ? 1.4 : 1;
        group.scale.setScalar(
          THREE.MathUtils.lerp(group.scale.x, targetScale, 0.14)
        );
      }
    });

    const mesh = packetsRef.current;
    if (mesh) {
      const dummy = dummyRef.current;
      const point = pointRef.current;
      arcs.forEach((arc, idx) => {
        const progress = (t * arc.speed + arc.phase) % 1;
        arc.curve.getPoint(progress, point);
        dummy.position.copy(point);
        const pulse = 0.75 + Math.sin(progress * Math.PI) * 0.35;
        dummy.scale.setScalar(
          (emphasis === "active" ? 1.2 : 0.95) * pulse
        );
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Device-to-gateway wireless pathways */}
      {arcs.map((arc) => (
        <Line
          key={arc.id}
          points={arc.points}
          color="#38BDF8"
          lineWidth={emphasis === "active" ? 1.5 : 1.05}
          transparent
          opacity={0.48 * opacityFactor}
        />
      ))}

      {/* Travelling IoT telemetry packets */}
      <instancedMesh ref={packetsRef} args={[undefined, undefined, arcs.length]}>
        <sphereGeometry args={[0.012, 10, 10]} />
        <meshBasicMaterial
          color="#7DD3FC"
          transparent
          opacity={0.95 * opacityFactor}
        />
      </instancedMesh>

      {/* Octahedral sensor & gateway markers with wireless propagation */}
      {nodes.map(({ node, pos, quat }, idx) => (
        <group
          key={node.id}
          ref={(el) => {
            nodeGroupRefs.current[idx] = el;
          }}
          position={pos}
          quaternion={quat}
        >
          <mesh
            onPointerOver={(e) => {
              if (e.pointerType === "touch") return;
              e.stopPropagation();
              hoveredIdRef.current = node.id;
              onHoverNode?.(node);
            }}
            onPointerOut={(e) => {
              if (e.pointerType === "touch") return;
              if (hoveredIdRef.current === node.id) {
                hoveredIdRef.current = null;
                onHoverNode?.(null);
              }
            }}
          >
            <sphereGeometry args={[0.052, 8, 8]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          {/* Octahedral IoT gateway or compact sensor endpoint */}
          <mesh position={[0, 0, 0.008]}>
            {node.isGateway ? (
              <octahedronGeometry args={[0.025, 0]} />
            ) : (
              <sphereGeometry args={[0.013, 12, 12]} />
            )}
            <meshBasicMaterial
              color={node.isGateway ? "#7DD3FC" : "#38BDF8"}
              transparent
              opacity={0.95 * opacityFactor}
            />
          </mesh>

          {/* Gateway antenna mast */}
          {node.isGateway && (
            <mesh position={[0, 0, 0.028]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.0018, 0.003, 0.032, 6]} />
              <meshBasicMaterial
                color="#7DD3FC"
                transparent
                opacity={0.85 * opacityFactor}
              />
            </mesh>
          )}

          {/* Wireless propagation wave */}
          <mesh
            ref={(el) => {
              pulseRefs.current[idx] = el;
            }}
          >
            <ringGeometry args={[0.022, 0.028, 24]} />
            <meshBasicMaterial
              color="#38BDF8"
              transparent
              opacity={0.5 * opacityFactor}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
