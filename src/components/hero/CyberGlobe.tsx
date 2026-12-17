"use client";

import * as React from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Earth } from "@/components/hero/Earth";
import { GlobeAtmosphere } from "@/components/hero/GlobeAtmosphere";
import { CommunicationArcs } from "@/components/hero/CommunicationArcs";
import { SignalNodes } from "@/components/hero/SignalNodes";
import { SignalParticles } from "@/components/hero/SignalParticles";
import { OrbitalSatellites } from "@/components/hero/OrbitalSatellites";

interface PointerTilt {
  x: number;
  y: number;
}

function GlobeScene({
  paused,
  pointerTiltRef,
}: {
  paused: boolean;
  pointerTiltRef: React.MutableRefObject<PointerTilt>;
}) {
  const groupRef = React.useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group || paused) return;

    // Continuous slow 3D rotation
    group.rotation.y += delta * 0.12;

    // Subtle pointer-responsive tilt
    const targetX = pointerTiltRef.current.y * 0.16 + 0.18;
    const targetZ = -pointerTiltRef.current.x * 0.08;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, 0.05);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetZ, 0.05);
  });

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 3, 5]} intensity={1.8} color="#ffffff" />
      <directionalLight position={[-4, -2, -3]} intensity={0.45} color="#38BDF8" />

      <group ref={groupRef} rotation={[0.18, -0.8, 0]}>
        <React.Suspense fallback={null}>
          <Earth paused={paused} />
        </React.Suspense>
        <GlobeAtmosphere />
        <CommunicationArcs />
        <SignalNodes paused={paused} />
        <SignalParticles paused={paused} />
        <OrbitalSatellites paused={paused} />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.55}
      />
    </>
  );
}

function GlobeFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 240 240"
        className="h-72 w-72 sm:h-80 sm:w-80"
        aria-hidden="true"
      >
        <circle
          cx="120"
          cy="120"
          r="98"
          fill="#061628"
          stroke="#B7F000"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="98"
          ry="36"
          fill="none"
          stroke="#B7F000"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="44"
          ry="98"
          fill="none"
          stroke="#B7F000"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <path
          d="M62 96 Q120 52 178 102"
          fill="none"
          stroke="#B7F000"
          strokeWidth="1.6"
        />
        <path
          d="M76 146 Q124 96 170 136"
          fill="none"
          stroke="#FF3B3B"
          strokeWidth="1.6"
        />
        <circle cx="62" cy="96" r="3.5" fill="#D4FF45" />
        <circle cx="178" cy="102" r="3.5" fill="#FF3B3B" />
        <circle cx="76" cy="146" r="3" fill="#D4FF45" />
        <circle cx="170" cy="136" r="3.5" fill="#FF3B3B" />
      </svg>
    </div>
  );
}

export function CyberGlobe() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const pointerTiltRef = React.useRef<PointerTilt>({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const [inView, setInView] = React.useState(true);
  const [isDragging, setIsDragging] = React.useState(false);
  const [webglReady, setWebglReady] = React.useState(true);

  React.useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerTiltRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerTiltRef.current = { x: 0, y: 0 };
    setIsDragging(false);
  };

  const show3D = !prefersReducedMotion && webglReady;

  return (
    <motion.div
      ref={containerRef}
      data-testid="cyber-globe"
      data-cursor={isDragging ? "grabbing" : "grab"}
      onPointerMove={handlePointerMove}
      onPointerDown={() => setIsDragging(true)}
      onPointerUp={() => setIsDragging(false)}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[300px] w-full sm:h-[380px] md:h-[440px] lg:h-[500px] xl:h-[540px]"
    >
      {show3D ? (
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 3.95], fov: 42 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            if (!gl.getContext()) {
              setWebglReady(false);
            }
          }}
          className="h-full w-full"
        >
          <GlobeScene paused={!inView} pointerTiltRef={pointerTiltRef} />
        </Canvas>
      ) : (
        <GlobeFallback />
      )}
    </motion.div>
  );
}
