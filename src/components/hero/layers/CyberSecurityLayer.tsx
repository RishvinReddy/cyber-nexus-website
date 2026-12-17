"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  CYBERSECURITY_ARCS,
  CYBERSECURITY_NODES,
  GLOBE_RADIUS,
  createArcCurve,
  latLonToVector3,
  type EcosystemNode,
} from "@/components/hero/globeData";

interface CyberSecurityLayerProps {
  paused?: boolean;
  emphasis: "default" | "active" | "subdued";
  onHoverNode?: (node: EcosystemNode | null) => void;
}

export function CyberSecurityLayer({
  paused = false,
  emphasis,
  onHoverNode,
}: CyberSecurityLayerProps) {
  const shieldRef = React.useRef<THREE.Mesh>(null);
  const scanRingRef = React.useRef<THREE.Mesh>(null);
  const packetsRef = React.useRef<THREE.InstancedMesh>(null);
  const nodeGroupRefs = React.useRef<(THREE.Group | null)[]>([]);
  const hoveredIdRef = React.useRef<string | null>(null);
  const dummyRef = React.useRef(new THREE.Object3D());
  const pointRef = React.useRef(new THREE.Vector3());

  const opacityFactor =
    emphasis === "active" ? 1 : emphasis === "subdued" ? 0.28 : 0.72;

  const nodes = React.useMemo(() => {
    const up = new THREE.Vector3(0, 0, 1);
    return CYBERSECURITY_NODES.map((node) => {
      const pos = latLonToVector3(node.lat, node.lon, GLOBE_RADIUS + 0.014);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
      return { node, pos, quat };
    });
  }, []);

  const arcs = React.useMemo(() => {
    return CYBERSECURITY_ARCS.map((arc) => {
      const curve = createArcCurve(arc.from, arc.to, GLOBE_RADIUS + 0.01);
      const points = curve
        .getPoints(40)
        .map((p) => [p.x, p.y, p.z] as [number, number, number]);
      return { id: arc.id, curve, points, speed: arc.speed, phase: arc.phase };
    });
  }, []);

  useFrame(({ clock }, delta) => {
    if (paused) return;
    const t = clock.getElapsedTime();

    if (shieldRef.current) {
      shieldRef.current.rotation.y -= delta * 0.02;
    }
    if (scanRingRef.current) {
      scanRingRef.current.rotation.z += delta * 0.22;
    }

    const mesh = packetsRef.current;
    if (mesh) {
      const dummy = dummyRef.current;
      const point = pointRef.current;
      arcs.forEach((arc, idx) => {
        const progress = (t * arc.speed + arc.phase) % 1;
        arc.curve.getPoint(progress, point);
        dummy.position.copy(point);
        const pulse = 0.8 + Math.sin(progress * Math.PI) * 0.35;
        dummy.scale.setScalar(
          (emphasis === "active" ? 1.2 : 0.95) * pulse
        );
        dummy.updateMatrix();
        mesh.setMatrixAt(idx, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    }

    nodes.forEach(({ node }, idx) => {
      const group = nodeGroupRefs.current[idx];
      if (!group) return;
      const targetScale = hoveredIdRef.current === node.id ? 1.4 : 1;
      group.scale.setScalar(
        THREE.MathUtils.lerp(group.scale.x, targetScale, 0.14)
      );
    });
  });

  return (
    <group>
      {/* Subtle geodesic defensive shield (keeps Earth clearly visible) */}
      <mesh ref={shieldRef}>
        <icosahedronGeometry args={[GLOBE_RADIUS * 1.068, 2]} />
        <meshBasicMaterial
          color="#B7F000"
          wireframe
          transparent
          opacity={0.045 * opacityFactor}
          depthWrite={false}
        />
      </mesh>

      {/* Dual defensive perimeter scan rings */}
      <mesh ref={scanRingRef} rotation={[0.55, 0.3, 0]}>
        <ringGeometry args={[GLOBE_RADIUS * 1.084, GLOBE_RADIUS * 1.092, 96]} />
        <meshBasicMaterial
          color="#D4FF45"
          transparent
          opacity={0.34 * opacityFactor}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh rotation={[-0.45, -0.35, 0.2]}>
        <ringGeometry args={[GLOBE_RADIUS * 1.088, GLOBE_RADIUS * 1.093, 96]} />
        <meshBasicMaterial
          color="#B7F000"
          transparent
          opacity={0.18 * opacityFactor}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Encrypted communication pathways */}
      {arcs.map((arc) => (
        <Line
          key={arc.id}
          points={arc.points}
          color="#B7F000"
          lineWidth={emphasis === "active" ? 1.6 : 1.15}
          transparent
          opacity={0.55 * opacityFactor}
        />
      ))}

      {/* Encrypted lime packets */}
      <instancedMesh ref={packetsRef} args={[undefined, undefined, arcs.length]}>
        <sphereGeometry args={[0.013, 10, 10]} />
        <meshBasicMaterial
          color="#D4FF45"
          transparent
          opacity={0.95 * opacityFactor}
        />
      </instancedMesh>

      {/* Cryptographic diamond shield nodes */}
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

          {/* Diamond shield marker */}
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <ringGeometry args={[0.016, 0.025, 4]} />
            <meshBasicMaterial
              color="#D4FF45"
              transparent
              opacity={0.9 * opacityFactor}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh>
            <circleGeometry args={[0.011, 4]} />
            <meshBasicMaterial
              color="#B7F000"
              transparent
              opacity={0.95 * opacityFactor}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
