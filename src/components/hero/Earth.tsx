"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { GLOBE_RADIUS } from "@/components/hero/globeData";

export function Earth({ paused = false }: { paused?: boolean }) {
  const cloudsRef = React.useRef<THREE.Mesh>(null);

  const [colorMap, normalMap, specularMap, cloudsMap] = useTexture([
    "/textures/earth_atmos_2048.jpg",
    "/textures/earth_normal_2048.jpg",
    "/textures/earth_specular_2048.jpg",
    "/textures/earth_clouds_1024.png",
  ]);

  useFrame((_, delta) => {
    if (paused || !cloudsRef.current) return;
    cloudsRef.current.rotation.y += delta * 0.03;
  });

  return (
    <group>
      {/* Realistic Earth sphere */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, 72, 72]} />
        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(0.85, 0.85)}
          specularMap={specularMap}
          specular={new THREE.Color("#263848")}
          shininess={12}
        />
      </mesh>

      {/* Drifting atmospheric cloud layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[GLOBE_RADIUS * 1.012, 64, 64]} />
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.32}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
