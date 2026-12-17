"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import {
  BLOCKCHAIN_ARCS,
  BLOCKCHAIN_NODES,
  GLOBE_RADIUS,
  createArcCurve,
  latLonToVector3,
  type EcosystemNode,
} from "@/components/hero/globeData";

interface BlockchainLayerProps {
  paused?: boolean;
  emphasis: "default" | "active" | "subdued";
  onHoverNode?: (node: EcosystemNode | null) => void;
}

export function BlockchainLayer({
  paused = false,
  emphasis,
  onHoverNode,
}: BlockchainLayerProps) {
  const packetsRef = React.useRef<THREE.InstancedMesh>(null);
  const blockRefs = React.useRef<(THREE.Mesh | null)[]>([]);
  const nodeGroupRefs = React.useRef<(THREE.Group | null)[]>([]);
  const hoveredIdRef = React.useRef<string | null>(null);
  const dummyRef = React.useRef(new THREE.Object3D());
  const pointRef = React.useRef(new THREE.Vector3());

  const opacityFactor =
    emphasis === "active" ? 1 : emphasis === "subdued" ? 0.25 : 0.78;

  const nodes = React.useMemo(() => {
    const up = new THREE.Vector3(0, 0, 1);
    return BLOCKCHAIN_NODES.map((node) => {
      const pos = latLonToVector3(node.lat, node.lon, GLOBE_RADIUS + 0.045);
      const normal = pos.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
      return { node, pos, quat };
    });
  }, []);

  const arcs = React.useMemo(() => {
    return BLOCKCHAIN_ARCS.map((arc) => {
      const curve = createArcCurve(arc.from, arc.to, GLOBE_RADIUS + 0.045, 0.2);
      const points = curve
        .getPoints(36)
        .map((p) => [p.x, p.y, p.z] as [number, number, number]);
      return { id: arc.id, curve, points, speed: arc.speed, phase: arc.phase };
    });
  }, []);

  useFrame(({ clock }, delta) => {
    if (paused) return;
    const t = clock.getElapsedTime();

    nodes.forEach(({ node }, idx) => {
      const block = blockRefs.current[idx];
      if (block) {
        block.rotation.z += delta * 0.28;
      }

      const group = nodeGroupRefs.current[idx];
      if (group) {
        const targetScale = hoveredIdRef.current === node.id ? 1.38 : 1;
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
        const pulse = 0.8 + Math.sin(progress * Math.PI) * 0.3;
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
      {/* Orbital distributed ledger ring */}
      <mesh rotation={[-0.58, 0.38, -0.22]}>
        <ringGeometry args={[GLOBE_RADIUS * 1.15, GLOBE_RADIUS * 1.155, 96]} />
        <meshBasicMaterial
          color="#A78BFA"
          transparent
          opacity={0.22 * opacityFactor}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Cryptographic ledger chain links */}
      {arcs.map((arc) => (
        <Line
          key={arc.id}
          points={arc.points}
          color="#A78BFA"
          lineWidth={emphasis === "active" ? 1.75 : 1.25}
          transparent
          opacity={0.58 * opacityFactor}
        />
      ))}

      {/* Validation pulses travelling along ledger links */}
      <instancedMesh ref={packetsRef} args={[undefined, undefined, arcs.length]}>
        <boxGeometry args={[0.016, 0.016, 0.016]} />
        <meshBasicMaterial
          color="#C4B5FD"
          transparent
          opacity={0.95 * opacityFactor}
        />
      </instancedMesh>

      {/* 3D distributed ledger block nodes */}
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
            <sphereGeometry args={[0.055, 8, 8]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>

          {/* 3D Ledger Block */}
          <mesh
            ref={(el) => {
              blockRefs.current[idx] = el;
            }}
          >
            <boxGeometry args={[0.036, 0.036, 0.036]} />
            <meshBasicMaterial
              color="#A78BFA"
              transparent
              opacity={0.88 * opacityFactor}
            />
          </mesh>
          {/* Wireframe cryptographic hash frame */}
          <mesh>
            <boxGeometry args={[0.044, 0.044, 0.044]} />
            <meshBasicMaterial
              color="#EDE9FE"
              wireframe
              transparent
              opacity={0.68 * opacityFactor}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
