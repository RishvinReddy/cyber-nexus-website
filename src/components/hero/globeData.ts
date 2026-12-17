import * as THREE from "three";

export interface GlobeHub {
  id: string;
  label: string;
  lat: number;
  lon: number;
  critical?: boolean;
}

export interface GlobeArc {
  id: string;
  from: GlobeHub;
  to: GlobeHub;
  critical?: boolean;
  speed: number;
  phase: number;
}

export const GLOBE_RADIUS = 1.05;

export const GLOBE_HUBS: readonly GlobeHub[] = [
  { id: "hyd", label: "HYD", lat: 17.38, lon: 78.48, critical: true },
  { id: "bom", label: "BOM", lat: 19.07, lon: 72.88 },
  { id: "blr", label: "BLR", lat: 12.97, lon: 77.59 },
  { id: "lon", label: "LON", lat: 51.51, lon: -0.13 },
  { id: "nyc", label: "NYC", lat: 40.71, lon: -74.01, critical: true },
  { id: "sfo", label: "SFO", lat: 37.77, lon: -122.42, critical: true },
  { id: "ord", label: "ORD", lat: 41.88, lon: -87.63 },
  { id: "mia", label: "MIA", lat: 25.76, lon: -80.19 },
  { id: "mex", label: "MEX", lat: 19.43, lon: -99.13 },
  { id: "tyo", label: "TYO", lat: 35.68, lon: 139.69 },
  { id: "sgp", label: "SGP", lat: 1.35, lon: 103.82, critical: true },
  { id: "hkg", label: "HKG", lat: 22.32, lon: 114.17 },
  { id: "fra", label: "FRA", lat: 50.11, lon: 8.68 },
  { id: "cdg", label: "CDG", lat: 48.86, lon: 2.35 },
  { id: "arn", label: "ARN", lat: 59.33, lon: 18.07 },
  { id: "syd", label: "SYD", lat: -33.87, lon: 151.21 },
  { id: "gru", label: "GRU", lat: -23.55, lon: -46.63 },
  { id: "scl", label: "SCL", lat: -33.45, lon: -70.67 },
  { id: "bog", label: "BOG", lat: 4.71, lon: -74.07 },
  { id: "cpt", label: "CPT", lat: -33.92, lon: 18.42, critical: true },
  { id: "nbo", label: "NBO", lat: -1.29, lon: 36.82 },
  { id: "cai", label: "CAI", lat: 30.04, lon: 31.24 },
  { id: "dxb", label: "DXB", lat: 25.2, lon: 55.27 },
  { id: "yyz", label: "YYZ", lat: 43.65, lon: -79.38 },
  { id: "icn", label: "ICN", lat: 37.57, lon: 126.98 },
  { id: "zrh", label: "ZRH", lat: 47.37, lon: 8.54, critical: true },
];

const HUB_BY_ID = new Map(GLOBE_HUBS.map((h) => [h.id, h]));

function hub(id: string): GlobeHub {
  const found = HUB_BY_ID.get(id);
  if (!found) {
    throw new Error(`Unknown globe hub: ${id}`);
  }
  return found;
}

export const GLOBE_ARCS: readonly GlobeArc[] = [
  // Critical priority routes (crimson)
  { id: "hyd-nyc", from: hub("hyd"), to: hub("nyc"), critical: true, speed: 0.42, phase: 0.12 },
  { id: "nyc-zrh", from: hub("nyc"), to: hub("zrh"), critical: true, speed: 0.39, phase: 0.58 },
  { id: "zrh-hyd", from: hub("zrh"), to: hub("hyd"), critical: true, speed: 0.44, phase: 0.25 },
  { id: "sfo-sgp", from: hub("sfo"), to: hub("sgp"), critical: true, speed: 0.36, phase: 0.41 },
  { id: "cpt-lon", from: hub("cpt"), to: hub("lon"), critical: true, speed: 0.38, phase: 0.72 },
  { id: "sgp-tyo", from: hub("sgp"), to: hub("tyo"), critical: true, speed: 0.41, phase: 0.05 },

  // Global communications mesh (Electric Lime)
  { id: "hyd-lon", from: hub("hyd"), to: hub("lon"), speed: 0.28, phase: 0.0 },
  { id: "hyd-sgp", from: hub("hyd"), to: hub("sgp"), speed: 0.34, phase: 0.35 },
  { id: "hyd-dxb", from: hub("hyd"), to: hub("dxb"), speed: 0.36, phase: 0.62 },
  { id: "bom-fra", from: hub("bom"), to: hub("fra"), speed: 0.29, phase: 0.18 },
  { id: "blr-syd", from: hub("blr"), to: hub("syd"), speed: 0.26, phase: 0.44 },
  { id: "lon-nyc", from: hub("lon"), to: hub("nyc"), speed: 0.31, phase: 0.55 },
  { id: "cdg-yyz", from: hub("cdg"), to: hub("yyz"), speed: 0.3, phase: 0.21 },
  { id: "arn-ord", from: hub("arn"), to: hub("ord"), speed: 0.27, phase: 0.83 },
  { id: "fra-tyo", from: hub("fra"), to: hub("tyo"), speed: 0.24, phase: 0.2 },
  { id: "sgp-syd", from: hub("sgp"), to: hub("syd"), speed: 0.3, phase: 0.45 },
  { id: "hkg-sfo", from: hub("hkg"), to: hub("sfo"), speed: 0.25, phase: 0.67 },
  { id: "icn-sfo", from: hub("icn"), to: hub("sfo"), speed: 0.27, phase: 0.11 },
  { id: "icn-syd", from: hub("icn"), to: hub("syd"), speed: 0.26, phase: 0.4 },
  { id: "tyo-nyc", from: hub("tyo"), to: hub("nyc"), speed: 0.22, phase: 0.77 },
  { id: "dxb-fra", from: hub("dxb"), to: hub("fra"), speed: 0.32, phase: 0.8 },
  { id: "dxb-nbo", from: hub("dxb"), to: hub("nbo"), speed: 0.35, phase: 0.31 },
  { id: "cai-cdg", from: hub("cai"), to: hub("cdg"), speed: 0.33, phase: 0.52 },
  { id: "nbo-cpt", from: hub("nbo"), to: hub("cpt"), speed: 0.34, phase: 0.08 },
  { id: "cpt-gru", from: hub("cpt"), to: hub("gru"), speed: 0.29, phase: 0.64 },
  { id: "nyc-gru", from: hub("nyc"), to: hub("gru"), speed: 0.27, phase: 0.1 },
  { id: "mia-bog", from: hub("mia"), to: hub("bog"), speed: 0.37, phase: 0.49 },
  { id: "bog-scl", from: hub("bog"), to: hub("scl"), speed: 0.33, phase: 0.23 },
  { id: "scl-syd", from: hub("scl"), to: hub("syd"), speed: 0.21, phase: 0.87 },
  { id: "mex-sfo", from: hub("mex"), to: hub("sfo"), speed: 0.36, phase: 0.15 },
  { id: "ord-sfo", from: hub("ord"), to: hub("sfo"), speed: 0.38, phase: 0.71 },
  { id: "yyz-lon", from: hub("yyz"), to: hub("lon"), speed: 0.29, phase: 0.9 },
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
  from: GlobeHub,
  to: GlobeHub,
  radius: number = GLOBE_RADIUS
): THREE.QuadraticBezierCurve3 {
  const start = latLonToVector3(from.lat, from.lon, radius);
  const end = latLonToVector3(to.lat, to.lon, radius);
  const distance = start.distanceTo(end);

  const mid = start.clone().add(end).multiplyScalar(0.5);
  const elevation = radius + Math.min(0.42, Math.max(0.12, distance * 0.26));
  mid.normalize().multiplyScalar(elevation);

  return new THREE.QuadraticBezierCurve3(start, mid, end);
}
