"use client";

import * as React from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { GLOBE_RADIUS } from "@/components/hero/globeData";

export function Earth({
  paused = false,
  isMobile = false,
}: {
  paused?: boolean;
  isMobile?: boolean;
}) {
  const cloudsRef = React.useRef<THREE.Mesh>(null);

  const [colorMap, normalMap, specularMap, cloudsMap] = useTexture([
    "/textures/earth_atmos_2048.jpg",
    "/textures/earth_normal_2048.jpg",
    "/textures/earth_specular_2048.jpg",
    "/textures/earth_clouds_1024.png",
  ]);

  useFrame((_, delta) => {
    if (paused || !cloudsRef.current) return;
    cloudsRef.current.rotation.y += delta * 0.02;
  });

  const segments = isMobile ? 48 : 72;

  return (
    <group>
      {/* Physical Earth sphere with enhanced ocean specular & continental relief */}
      <mesh>
        <sphereGeometry args={[GLOBE_RADIUS, segments, segments]} />
        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(1.05, 1.05)}
          specularMap={specularMap}
          specular={new THREE.Color("#4B8AC4")}
          shininess={26}
        />
      </mesh>

      {/* Drifting atmospheric cloud layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[GLOBE_RADIUS * 1.011, isMobile ? 40 : 60, isMobile ? 40 : 60]} />
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
