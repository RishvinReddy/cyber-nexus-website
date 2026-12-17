import type { DomainItem } from "@/lib/schemas/content";

export const domains: DomainItem[] = [
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    code: "DOM-01 // SEC",
    summary:
      "Core security fundamentals, defensive engineering, Capture The Flag (CTF) problem solving, and responsible security awareness.",
    focusAreas: [
      "Network & System Security",
      "Web & Application Security",
      "CTF Foundations & Forensics",
      "Security Awareness",
    ],
    verifiedScope: true,
  },
  {
    slug: "blockchain",
    title: "Blockchain",
    code: "DOM-02 // DLT",
    summary:
      "Distributed ledger fundamentals, cryptographic integrity, smart-contract architecture, and decentralized security analysis.",
    focusAreas: [
      "Cryptographic Primitives",
      "Smart Contract Auditing",
      "Decentralized Systems",
      "Protocol Analysis",
    ],
    verifiedScope: true,
  },
  {
    slug: "internet-of-things",
    title: "Internet of Things",
    code: "DOM-03 // IOT",
    summary:
      "Connected embedded systems, hardware-software integration, telemetry protocols, and edge device security.",
    focusAreas: [
      "Embedded Prototyping",
      "Sensor & Edge Networks",
      "Hardware Security Basics",
      "Firmware Analysis",
    ],
    verifiedScope: true,
  },
  {
    slug: "research-and-engineering",
    title: "Research & Engineering",
    code: "DOM-04 // R&E",
    summary:
      "Applied technical experimentation, collaborative engineering labs, open-source tooling, and structured technical write-ups.",
    focusAreas: [
      "Applied Security Tooling",
      "Technical Documentation",
      "Peer-Led Workshops",
      "Experimental Labs",
    ],
    verifiedScope: true,
  },
];
