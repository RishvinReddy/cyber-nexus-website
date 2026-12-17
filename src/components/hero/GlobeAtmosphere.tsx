"use client";

import * as React from "react";
import * as THREE from "three";
import { GLOBE_RADIUS } from "@/components/hero/globeData";

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float viewDot = dot(vNormal, vViewDir);
    // On BackSide, viewDot is 0.0 at the outer silhouette and negative toward the center.
    // Fade smoothly from 0.0 at the outer edge so there is never a hard boundary.
    float rimFade = smoothstep(0.0, -0.42, viewDot);
    float coreFade = pow(clamp(1.0 + viewDot, 0.0, 1.0), 1.6);
    float intensity = rimFade * coreFade * 0.55;
    vec3 skyBlue = vec3(0.24, 0.68, 0.98);
    vec3 cyberLime = vec3(0.718, 0.941, 0.0);
    vec3 glowColor = mix(skyBlue, cyberLime, 0.25);
    gl_FragColor = vec4(glowColor, 1.0) * intensity;
  }
`;

export function GlobeAtmosphere() {
  const material = React.useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ATMOSPHERE_VERTEX,
        fragmentShader: ATMOSPHERE_FRAGMENT,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  React.useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  return (
    <mesh material={material}>
      <sphereGeometry args={[GLOBE_RADIUS * 1.12, 56, 56]} />
    </mesh>
  );
}
