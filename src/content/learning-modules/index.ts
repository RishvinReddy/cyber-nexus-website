import { antiReverseEngineering } from "@/content/learning-modules/anti-reverse-engineering";
import { automateCtfTasks } from "@/content/learning-modules/automate-ctf-tasks";
import { bashScriptsForSolvers } from "@/content/learning-modules/bash-scripts-for-solvers";
import { basicMalwareAnalysis } from "@/content/learning-modules/basic-malware-analysis";
import { bytesAndBitsInPython } from "@/content/learning-modules/bytes-and-bits-in-python";
import { classicalCiphers } from "@/content/learning-modules/classical-ciphers";
import { crossSourceCases } from "@/content/learning-modules/cross-source-cases";
import { cryptoCtfFoundations } from "@/content/learning-modules/crypto-ctf-foundations";
import { dynamicAnalysisWithDebuggers } from "@/content/learning-modules/dynamic-analysis-with-debuggers";
import { evidenceHandling } from "@/content/learning-modules/evidence-handling";
import { filesAndHiddenData } from "@/content/learning-modules/files-and-hidden-data";
import { formatStringsAndRop } from "@/content/learning-modules/format-strings-and-rop";
import { hashesAndPasswords } from "@/content/learning-modules/hashes-and-passwords";
import { heapMemoryBugs } from "@/content/learning-modules/heap-memory-bugs";
import { hostArtifacts } from "@/content/learning-modules/host-artifacts";
import { inspectALinuxHost } from "@/content/learning-modules/inspect-a-linux-host";
import { keyExchangeAndSignatures } from "@/content/learning-modules/key-exchange-and-signatures";
import { linuxPrivilegeEscalation } from "@/content/learning-modules/linux-privilege-escalation";
import { linuxSystemBasics } from "@/content/learning-modules/linux-system-basics";
import { liveSystemsAndOtherSources } from "@/content/learning-modules/live-systems-and-other-sources";
import { malwareFunctionality } from "@/content/learning-modules/malware-functionality";
import { nativeCodeBasics } from "@/content/learning-modules/native-code-basics";
import { networkBasics } from "@/content/learning-modules/network-basics";
import { osintBasics } from "@/content/learning-modules/osint-basics";
import { otherReversingTargets } from "@/content/learning-modules/other-reversing-targets";
import { packetCaptures } from "@/content/learning-modules/packet-captures";
import { practicalReversing } from "@/content/learning-modules/practical-reversing";
import { pythonBasics } from "@/content/learning-modules/python-basics";
import { pythonFilesAndText } from "@/content/learning-modules/python-files-and-text";
import { readingTheDisassembly } from "@/content/learning-modules/reading-the-disassembly";
import { rsaAttacks } from "@/content/learning-modules/rsa-attacks";
import { securityBasics } from "@/content/learning-modules/security-basics";
import { serverSideInput } from "@/content/learning-modules/server-side-input";
import { serviceDiscovery } from "@/content/learning-modules/service-discovery";
import { specialTargets } from "@/content/learning-modules/special-targets";
import { stackOverflowBasics } from "@/content/learning-modules/stack-overflow-basics";
import { steganography } from "@/content/learning-modules/steganography";
import { symmetricCipherAttacks } from "@/content/learning-modules/symmetric-cipher-attacks";
import { tlsInspection } from "@/content/learning-modules/tls-inspection";
import { tokensAndTiming } from "@/content/learning-modules/tokens-and-timing";
import { webAccess } from "@/content/learning-modules/web-access";
import { webInput } from "@/content/learning-modules/web-input";
import { windowsHostBasics } from "@/content/learning-modules/windows-host-basics";
import { windowsPrivilegeEscalation } from "@/content/learning-modules/windows-privilege-escalation";
import { yourFirstCtf } from "@/content/learning-modules/your-first-ctf";
import type {
  LearningLesson,
  LearningModulePath,
} from "@/content/learning-modules/types";

export const authoredLearningPaths: readonly LearningModulePath[] = [
  yourFirstCtf,
  filesAndHiddenData,
  steganography,
  linuxSystemBasics,
  inspectALinuxHost,
  windowsHostBasics,
  linuxPrivilegeEscalation,
  windowsPrivilegeEscalation,
  pythonBasics,
  bytesAndBitsInPython,
  pythonFilesAndText,
  bashScriptsForSolvers,
  automateCtfTasks,
  networkBasics,
  packetCaptures,
  serviceDiscovery,
  tlsInspection,
  securityBasics,
  webAccess,
  webInput,
  serverSideInput,
  tokensAndTiming,
  cryptoCtfFoundations,
  classicalCiphers,
  hashesAndPasswords,
  symmetricCipherAttacks,
  rsaAttacks,
  keyExchangeAndSignatures,
  evidenceHandling,
  hostArtifacts,
  liveSystemsAndOtherSources,
  crossSourceCases,
  nativeCodeBasics,
  practicalReversing,
  otherReversingTargets,
  stackOverflowBasics,
  formatStringsAndRop,
  heapMemoryBugs,
  basicMalwareAnalysis,
  readingTheDisassembly,
  dynamicAnalysisWithDebuggers,
  malwareFunctionality,
  antiReverseEngineering,
  specialTargets,
  osintBasics,
];

const PATHS_BY_SLUG = new Map<string, LearningModulePath>(
  authoredLearningPaths.map((path) => [path.slug, path])
);

export function getAuthoredLearningPath(
  slug: string
): LearningModulePath | undefined {
  return PATHS_BY_SLUG.get(slug);
}

export function isAuthoredLearningPath(slug: string): boolean {
  return PATHS_BY_SLUG.has(slug);
}

export function getAuthoredLesson(
  pathSlug: string,
  lessonSlug: string
): { path: LearningModulePath; lesson: LearningLesson; index: number } | undefined {
  const path = PATHS_BY_SLUG.get(pathSlug);
  if (!path) return undefined;
  const index = path.lessons.findIndex((item) => item.slug === lessonSlug);
  const lesson = index >= 0 ? path.lessons[index] : undefined;
  if (!lesson) return undefined;
  return { path, lesson, index };
}

export function getTotalMinutes(path: LearningModulePath): number {
  return path.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
}

export const totalAuthoredLessons = authoredLearningPaths.reduce(
  (sum, path) => sum + path.lessons.length,
  0
);
