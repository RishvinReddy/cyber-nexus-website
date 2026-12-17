"use client";

import * as React from "react";
import * as THREE from "three";
import { GLOBE_RADIUS } from "@/components/hero/globeData";

const OUTER_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const OUTER_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float viewDot = dot(vNormal, vViewDir);
    float rimFade = smoothstep(0.0, -0.45, viewDot);
    float coreFade = pow(clamp(1.0 + viewDot, 0.0, 1.0), 1.85);
    float intensity = rimFade * coreFade * 0.62;
    vec3 skyBlue = vec3(0.22, 0.66, 0.98);
    vec3 cyberLime = vec3(0.718, 0.941, 0.0);
    vec3 glowColor = mix(skyBlue, cyberLime, 0.18);
    gl_FragColor = vec4(glowColor, 1.0) * intensity;
  }
`;

const INNER_RIM_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - clamp(dot(vNormal, vViewDir), 0.0, 1.0), 3.2);
    vec3 atmosCyan = vec3(0.26, 0.72, 0.98);
    gl_FragColor = vec4(atmosCyan, fresnel * 0.42);
  }
`;

export function GlobeAtmosphere() {
  const outerMaterial = React.useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: OUTER_VERTEX,
        fragmentShader: OUTER_FRAGMENT,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  const innerMaterial = React.useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: OUTER_VERTEX,
        fragmentShader: INNER_RIM_FRAGMENT,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  React.useEffect(() => {
    return () => {
      outerMaterial.dispose();
      innerMaterial.dispose();
    };
  }, [outerMaterial, innerMaterial]);

  return (
    <group>
      {/* Inner Fresnel atmospheric limb scattering */}
      <mesh material={innerMaterial}>
        <sphereGeometry args={[GLOBE_RADIUS * 1.018, 56, 56]} />
      </mesh>

      {/* Outer soft atmospheric halo */}
      <mesh material={outerMaterial}>
        <sphereGeometry args={[GLOBE_RADIUS * 1.12, 56, 56]} />
      </mesh>
    </group>
  );
}
