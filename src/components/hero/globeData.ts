import * as THREE from "three";

export type EcosystemDomain = "cybersecurity" | "iot" | "blockchain";
export type EcosystemFilter = "all" | EcosystemDomain;

export interface EcosystemNode {
  id: string;
  label: string;
  conceptLabel: string;
  lat: number;
  lon: number;
  domain: EcosystemDomain;
  isGateway?: boolean;
}

export interface EcosystemArc {
  id: string;
  from: { lat: number; lon: number };
  to: { lat: number; lon: number };
  domain: EcosystemDomain;
  speed: number;
  phase: number;
}

export const GLOBE_RADIUS = 1.05;

export const WOXSEN_ANCHOR = {
  id: "woxsen-anchor",
  label: "Woxsen University",
  conceptLabel: "Primary Campus Anchor · 17.65° N, 77.80° E",
  lat: 17.6468,
  lon: 77.7993,
} as const;

export const ECOSYSTEM_META: Record<
  EcosystemFilter,
  { title: string; subtitle: string; color: string; dotClass: string }
> = {
  all: {
    title: "Woxsen University · Digital Ecosystem",
    subtitle:
      "Cybersecurity protects · IoT connects · Blockchain establishes trust.",
    color: "#D4FF45",
    dotClass: "bg-[#D4FF45]",
  },
  cybersecurity: {
    title: "Cybersecurity / Digital Defence",
    subtitle:
      "Protects digital systems, devices and communications from security threats.",
    color: "#B7F000",
    dotClass: "bg-[#B7F000]",
  },
  iot: {
    title: "IoT / Connected Infrastructure",
    subtitle:
      "Connects physical devices and sensors so they can communicate and exchange information.",
    color: "#38BDF8",
    dotClass: "bg-[#38BDF8]",
  },
  blockchain: {
    title: "Blockchain / Distributed Ledger",
    subtitle:
      "Links verified records across a distributed ledger, helping protect information integrity.",
    color: "#A78BFA",
    dotClass: "bg-[#A78BFA]",
  },
};

export const CYBERSECURITY_NODES: readonly EcosystemNode[] = [
  {
    id: "cyber-perimeter",
    label: "Defensive Perimeter",
    conceptLabel: "CYBERSECURITY · Zero-Trust Boundary",
    lat: 28.61,
    lon: 77.21,
    domain: "cybersecurity",
  },
  {
    id: "cyber-crypto",
    label: "Cryptographic Key Exchange",
    conceptLabel: "CYBERSECURITY · Encrypted Pathways",
    lat: 19.07,
    lon: 72.88,
    domain: "cybersecurity",
  },
  {
    id: "cyber-defense",
    label: "Network Defence",
    conceptLabel: "CYBERSECURITY · Packet Inspection",
    lat: 51.51,
    lon: -0.13,
    domain: "cybersecurity",
  },
  {
    id: "cyber-resilience",
    label: "System Hardening",
    conceptLabel: "CYBERSECURITY · Integrity Verification",
    lat: 1.35,
    lon: 103.82,
    domain: "cybersecurity",
  },
];

export const IOT_NODES: readonly EcosystemNode[] = [
  {
    id: "iot-gateway-south",
    label: "Edge Gateway",
    conceptLabel: "IoT · Multi-Sensor Aggregation",
    lat: 12.97,
    lon: 77.59,
    domain: "iot",
    isGateway: true,
  },
  {
    id: "iot-sensor-west",
    label: "Wireless Sensor Node",
    conceptLabel: "IoT · Telemetry & MQTT Relay",
    lat: 25.2,
    lon: 55.27,
    domain: "iot",
  },
  {
    id: "iot-sensor-africa",
    label: "Connected Field Node",
    conceptLabel: "IoT · Low-Power Edge Device",
    lat: -1.29,
    lon: 36.82,
    domain: "iot",
  },
  {
    id: "iot-gateway-east",
    label: "Hardware & Robotics",
    conceptLabel: "IoT · Embedded Controller Mesh",
    lat: 35.68,
    lon: 139.69,
    domain: "iot",
    isGateway: true,
  },
  {
    id: "iot-sensor-oceania",
    label: "Environmental Sensor",
    conceptLabel: "IoT · Wireless Signal Propagation",
    lat: -33.87,
    lon: 151.21,
    domain: "iot",
  },
];

export const BLOCKCHAIN_NODES: readonly EcosystemNode[] = [
  {
    id: "bc-block-1",
    label: "Genesis Ledger Block",
    conceptLabel: "BLOCKCHAIN · Immutable State",
    lat: 23.81,
    lon: 90.41,
    domain: "blockchain",
  },
  {
    id: "bc-block-2",
    label: "Validation Node",
    conceptLabel: "BLOCKCHAIN · Distributed Consensus",
    lat: 13.75,
    lon: 100.5,
    domain: "blockchain",
  },
  {
    id: "bc-block-3",
    label: "Smart Contract Node",
    conceptLabel: "BLOCKCHAIN · Cryptographic Verification",
    lat: 47.37,
    lon: 8.54,
    domain: "blockchain",
  },
  {
    id: "bc-block-4",
    label: "Hash-Linked Block",
    conceptLabel: "BLOCKCHAIN · Tamper-Evident Chain",
    lat: 30.04,
    lon: 31.24,
    domain: "blockchain",
  },
  {
    id: "bc-block-5",
    label: "Distributed Replica",
    conceptLabel: "BLOCKCHAIN · Decentralized Ledger",
    lat: 40.71,
    lon: -74.01,
    domain: "blockchain",
  },
];

const ALL_NODES = [
  ...CYBERSECURITY_NODES,
  ...IOT_NODES,
  ...BLOCKCHAIN_NODES,
];
const NODE_BY_ID = new Map(ALL_NODES.map((n) => [n.id, n]));

function nodeRef(id: string): EcosystemNode {
  const found = NODE_BY_ID.get(id);
  if (!found) {
    throw new Error(`Unknown ecosystem node: ${id}`);
  }
  return found;
}

export const CYBERSECURITY_ARCS: readonly EcosystemArc[] = [
  { id: "cs-1", from: WOXSEN_ANCHOR, to: nodeRef("cyber-perimeter"), domain: "cybersecurity", speed: 0.22, phase: 0.05 },
  { id: "cs-2", from: WOXSEN_ANCHOR, to: nodeRef("cyber-crypto"), domain: "cybersecurity", speed: 0.24, phase: 0.35 },
  { id: "cs-3", from: nodeRef("cyber-perimeter"), to: nodeRef("cyber-defense"), domain: "cybersecurity", speed: 0.18, phase: 0.62 },
  { id: "cs-4", from: WOXSEN_ANCHOR, to: nodeRef("cyber-resilience"), domain: "cybersecurity", speed: 0.2, phase: 0.19 },
];

export const IOT_ARCS: readonly EcosystemArc[] = [
  { id: "iot-1", from: WOXSEN_ANCHOR, to: nodeRef("iot-gateway-south"), domain: "iot", speed: 0.25, phase: 0.12 },
  { id: "iot-2", from: nodeRef("iot-gateway-south"), to: nodeRef("iot-sensor-west"), domain: "iot", speed: 0.21, phase: 0.44 },
  { id: "iot-3", from: nodeRef("iot-sensor-west"), to: nodeRef("iot-sensor-africa"), domain: "iot", speed: 0.19, phase: 0.71 },
  { id: "iot-4", from: nodeRef("iot-gateway-south"), to: nodeRef("iot-gateway-east"), domain: "iot", speed: 0.18, phase: 0.27 },
  { id: "iot-5", from: nodeRef("iot-gateway-east"), to: nodeRef("iot-sensor-oceania"), domain: "iot", speed: 0.17, phase: 0.56 },
];

export const BLOCKCHAIN_ARCS: readonly EcosystemArc[] = [
  { id: "bc-1", from: WOXSEN_ANCHOR, to: nodeRef("bc-block-1"), domain: "blockchain", speed: 0.2, phase: 0.08 },
  { id: "bc-2", from: nodeRef("bc-block-1"), to: nodeRef("bc-block-2"), domain: "blockchain", speed: 0.22, phase: 0.28 },
  { id: "bc-3", from: nodeRef("bc-block-2"), to: nodeRef("bc-block-3"), domain: "blockchain", speed: 0.17, phase: 0.48 },
  { id: "bc-4", from: nodeRef("bc-block-3"), to: nodeRef("bc-block-4"), domain: "blockchain", speed: 0.2, phase: 0.68 },
  { id: "bc-5", from: nodeRef("bc-block-4"), to: WOXSEN_ANCHOR, domain: "blockchain", speed: 0.19, phase: 0.88 },
  { id: "bc-6", from: nodeRef("bc-block-3"), to: nodeRef("bc-block-5"), domain: "blockchain", speed: 0.16, phase: 0.15 },
];

/**
 * Converts geographic latitude/longitude (degrees) to a 3D Cartesian vector.
 */
export function latLonToVector3(
  lat: number,
  lon: number,
  radius: number = GLOBE_RADIUS
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

/**
 * Builds an elevated QuadraticBezierCurve3 between two surface points.
 */
export function createArcCurve(
  from: { lat: number; lon: number },
  to: { lat: number; lon: number },
  radius: number = GLOBE_RADIUS,
  altitudeFactor: number = 0.23
): THREE.QuadraticBezierCurve3 {
  const start = latLonToVector3(from.lat, from.lon, radius);
  const end = latLonToVector3(to.lat, to.lon, radius);
  const distance = start.distanceTo(end);

  const mid = start.clone().add(end).multiplyScalar(0.5);
  const elevation = radius + Math.min(0.38, Math.max(0.1, distance * altitudeFactor));
  mid.normalize().multiplyScalar(elevation);

  return new THREE.QuadraticBezierCurve3(start, mid, end);
}
