"use client";

import * as React from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Earth } from "@/components/hero/Earth";
import { GlobeAtmosphere } from "@/components/hero/GlobeAtmosphere";
import { CyberSecurityLayer } from "@/components/hero/layers/CyberSecurityLayer";
import { IoTNetworkLayer } from "@/components/hero/layers/IoTNetworkLayer";
import { BlockchainLayer } from "@/components/hero/layers/BlockchainLayer";
import {
  ECOSYSTEM_META,
  GLOBE_RADIUS,
  WOXSEN_ANCHOR,
  latLonToVector3,
  type EcosystemDomain,
  type EcosystemFilter,
  type EcosystemNode,
} from "@/components/hero/globeData";

interface PointerTilt {
  x: number;
  y: number;
}

const LAYER_CYCLE: readonly EcosystemFilter[] = [
  "all",
  "cybersecurity",
  "iot",
  "blockchain",
];

function WoxsenAnchorMarker({ paused }: { paused: boolean }) {
  const ring1Ref = React.useRef<THREE.Mesh>(null);
  const ring2Ref = React.useRef<THREE.Mesh>(null);

  const { position, quaternion } = React.useMemo(() => {
    const up = new THREE.Vector3(0, 0, 1);
    const pos = latLonToVector3(
      WOXSEN_ANCHOR.lat,
      WOXSEN_ANCHOR.lon,
      GLOBE_RADIUS + 0.012
    );
    const normal = pos.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(up, normal);
    return { position: pos, quaternion: quat };
  }, []);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();

    if (ring1Ref.current) {
      const c1 = (t * 0.5) % 1;
      ring1Ref.current.scale.setScalar(0.7 + c1 * 2.5);
      (ring1Ref.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - c1) * 0.85;
    }
    if (ring2Ref.current) {
      const c2 = (t * 0.5 + 0.5) % 1;
      ring2Ref.current.scale.setScalar(0.7 + c2 * 2.5);
      (ring2Ref.current.material as THREE.MeshBasicMaterial).opacity =
        (1 - c2) * 0.65;
    }
  });

  return (
    <group position={position} quaternion={quaternion}>
      <mesh>
        <circleGeometry args={[0.028, 20]} />
        <meshBasicMaterial color="#D4FF45" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.003, 0.0055, 0.06, 8]} />
        <meshBasicMaterial color="#B7F000" transparent opacity={0.92} />
      </mesh>
      <mesh ref={ring1Ref}>
        <ringGeometry args={[0.028, 0.037, 28]} />
        <meshBasicMaterial
          color="#D4FF45"
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={ring2Ref}>
        <ringGeometry args={[0.03, 0.039, 28]} />
        <meshBasicMaterial
          color="#B7F000"
          transparent
          opacity={0.65}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function getLayerEmphasis(
  selected: EcosystemFilter,
  layer: EcosystemDomain
): "default" | "active" | "subdued" {
  if (selected === "all") return "default";
  return selected === layer ? "active" : "subdued";
}

function GlobeScene({
  paused,
  isMobile,
  selectedLayer,
  pointerTiltRef,
  onHoverNode,
}: {
  paused: boolean;
  isMobile: boolean;
  selectedLayer: EcosystemFilter;
  pointerTiltRef: React.MutableRefObject<PointerTilt>;
  onHoverNode: (node: EcosystemNode | null) => void;
}) {
  const groupRef = React.useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group || paused) return;

    group.rotation.y += delta * 0.045;

    const targetX = pointerTiltRef.current.y * 0.14 + 0.22;
    const targetZ = -pointerTiltRef.current.x * 0.07;
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetX, 0.05);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, targetZ, 0.05);
  });

  return (
    <>
      <ambientLight intensity={0.48} />
      <directionalLight position={[4.5, 2.5, 4.5]} intensity={2.2} color="#FFFDF7" />
      <directionalLight position={[-5, 1.5, -3.5]} intensity={0.85} color="#38BDF8" />

      {/* Initial rotation centers South Asia & Woxsen University toward the viewer */}
      <group ref={groupRef} rotation={[0.22, -2.84, 0]}>
        <React.Suspense fallback={null}>
          <Earth paused={paused} isMobile={isMobile} />
        </React.Suspense>
        <GlobeAtmosphere />
        <WoxsenAnchorMarker paused={paused} />
        <CyberSecurityLayer
          paused={paused}
          emphasis={getLayerEmphasis(selectedLayer, "cybersecurity")}
          onHoverNode={onHoverNode}
        />
        <IoTNetworkLayer
          paused={paused}
          emphasis={getLayerEmphasis(selectedLayer, "iot")}
          onHoverNode={onHoverNode}
        />
        <BlockchainLayer
          paused={paused}
          emphasis={getLayerEmphasis(selectedLayer, "blockchain")}
          onHoverNode={onHoverNode}
        />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.5}
      />
    </>
  );
}

function GlobeFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <svg
        viewBox="0 0 240 240"
        className="h-60 w-60 sm:h-72 sm:w-72"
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
        <circle
          cx="120"
          cy="120"
          r="108"
          fill="none"
          stroke="#B7F000"
          strokeOpacity="0.22"
          strokeDasharray="4 5"
          strokeWidth="1"
        />
        <path
          d="M120 122 Q86 78 62 96"
          fill="none"
          stroke="#B7F000"
          strokeWidth="1.5"
        />
        <path
          d="M120 122 Q152 84 176 110"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.5"
        />
        <path
          d="M120 122 Q140 156 164 150"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1.5"
        />
        <circle
          cx="120"
          cy="122"
          r="10"
          fill="none"
          stroke="#B7F000"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <circle cx="120" cy="122" r="4.5" fill="#D4FF45" />
        <polygon points="62,91 67,96 62,101 57,96" fill="#D4FF45" />
        <circle cx="176" cy="110" r="3.5" fill="#38BDF8" />
        <rect x="160" y="146" width="7" height="7" fill="#A78BFA" />
      </svg>
    </div>
  );
}

export function CyberGlobe() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const pointerTiltRef = React.useRef<PointerTilt>({ x: 0, y: 0 });
  const pointerDownPosRef = React.useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [inView, setInView] = React.useState(true);
  const [docHidden, setDocHidden] = React.useState(false);
  const [webglReady, setWebglReady] = React.useState(true);
  const [isMobile, setIsMobile] = React.useState(false);
  const [selectedLayer, setSelectedLayer] = React.useState<EcosystemFilter>("all");
  const [hoveredNode, setHoveredNode] = React.useState<EcosystemNode | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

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

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const onVisibilityChange = () => {
      setDocHidden(document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  const cycleLayer = React.useCallback(() => {
    setSelectedLayer((prev) => {
      const idx = LAYER_CYCLE.indexOf(prev);
      return LAYER_CYCLE[(idx + 1) % LAYER_CYCLE.length] ?? "all";
    });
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

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    pointerDownPosRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = pointerDownPosRef.current;
    pointerDownPosRef.current = null;
    if (!start) return;
    const distance = Math.hypot(
      event.clientX - start.x,
      event.clientY - start.y
    );
    // Treat short stationary taps/clicks as domain cycle; longer movements as orbit drag
    if (distance < 6) {
      cycleLayer();
    }
  };

  const handlePointerLeave = () => {
    pointerTiltRef.current = { x: 0, y: 0 };
    pointerDownPosRef.current = null;
    setHoveredNode(null);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      cycleLayer();
    }
  };

  const show3D = !prefersReducedMotion && webglReady;
  const paused = !inView || docHidden;
  const activeMeta = ECOSYSTEM_META[selectedLayer];

  return (
    <div className="flex flex-col items-center">
      <motion.div
        ref={containerRef}
        role="button"
        tabIndex={0}
        data-testid="cyber-globe"
        data-active-layer={selectedLayer}
        aria-label={`${activeMeta.title}. ${activeMeta.subtitle} Click or press Enter to cycle domain layers.`}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleKeyDown}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[280px] w-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink sm:h-[370px] md:h-[430px] lg:h-[510px] xl:h-[550px]"
      >
      {show3D ? (
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 3.35], fov: 42 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            const ctx = gl.getContext();
            if (!ctx) {
              setWebglReady(false);
              return;
            }
            gl.domElement.addEventListener(
              "webglcontextlost",
              (e) => {
                e.preventDefault();
                setWebglReady(false);
              },
              { once: true }
            );
          }}
          className="h-full w-full"
        >
          <GlobeScene
            paused={paused}
            isMobile={isMobile}
            selectedLayer={selectedLayer}
            pointerTiltRef={pointerTiltRef}
            onHoverNode={setHoveredNode}
          />
        </Canvas>
      ) : (
        <GlobeFallback />
      )}
      </motion.div>

      {/* Subtle borderless bottom caption showing hovered node or active domain layer */}
      <div
        aria-live="polite"
        className="pointer-events-none mt-1 flex flex-col items-center gap-0.5 px-3 text-center"
      >
        <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-primary">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              hoveredNode
                ? hoveredNode.domain === "blockchain"
                  ? "bg-[#A78BFA]"
                  : hoveredNode.domain === "iot"
                    ? "bg-[#38BDF8]"
                    : "bg-[#B7F000]"
                : activeMeta.dotClass
            }`}
          />
          <span>{hoveredNode ? hoveredNode.label : activeMeta.title}</span>
        </p>
        <p className="font-mono text-[10px] text-text-secondary">
          {hoveredNode ? hoveredNode.conceptLabel : activeMeta.subtitle}
        </p>
      </div>
    </div>
  );
}
