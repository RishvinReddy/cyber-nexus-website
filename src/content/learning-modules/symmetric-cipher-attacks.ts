import type { LearningModulePath } from "@/content/learning-modules/types";

export const symmetricCipherAttacks: LearningModulePath = {
  slug: "symmetric-cipher-attacks",
  title: "Symmetric Cipher Attacks",
  level: "intermediate",
  category: "Cryptography",
  summary:
    "Investigate encryption misuse, incorrect nonce handling, weak randomness, and implementation errors.",
  description:
    "AES and ChaCha20 are mathematically strong, yet real systems break when developers pick ECB mode, reuse nonces in CTR/GCM, leak padding errors, or seed PRNGs predictably. This path examines each symmetric failure mode and how Authenticated Encryption (AEAD) prevents them.",
  prerequisites: ["Crypto CTF Foundations", "Bytes and Bits in Python"],
  outcomes: [
    "Identify why AES-ECB leaks plaintext patterns and duplicate blocks",
    "Explain why nonce reuse in CTR, ChaCha20, or GCM is catastrophic",
    "Understand CBC bit-flipping and padding-oracle concepts defensively",
    "Choose AEAD modes (AES-GCM, ChaCha20-Poly1305) with unique nonces",
  ],
  labSafety:
    "Run all symmetric-crypto demonstrations locally in Python on synthetic keys and test buffers.",
  modules: [
    {
      slug: "block-cipher-modes-and-ecb",
      title: "Block Cipher Modes & ECB Pitfalls",
      description:
        "See how block boundaries and deterministic ECB mode leak structure.",
      lessonSlugs: [
        "aes-16-byte-blocks-and-pkcs7",
        "ecb-mode-pattern-leakage",
        "ecb-cut-and-paste-integrity",
      ],
    },
    {
      slug: "stream-and-ctr-nonce-reuse",
      title: "Stream Ciphers & Nonce Reuse",
      description:
        "Understand the many-time-pad failure when a keystream is reused.",
      lessonSlugs: [
        "stream-cipher-and-ctr-mode",
        "many-time-pad-nonce-reuse",
        "predictable-ivs-in-cbc",
      ],
    },
    {
      slug: "cbc-malleability-and-padding",
      title: "CBC Malleability & Padding Oracles",
      description:
        "Learn why unauthenticated encryption fails against chosen-ciphertext edits.",
      lessonSlugs: [
        "cbc-bit-flipping-malleability",
        "pkcs7-padding-oracle-concept",
        "encrypt-then-mac-vs-mac-then-encrypt",
      ],
    },
    {
      slug: "prngs-and-aead-standards",
      title: "PRNGs & Modern AEAD Defenses",
      description:
        "Replace weak PRNGs and unauthenticated modes with AEAD.",
      lessonSlugs: [
        "weak-prngs-and-time-seeds",
        "mersenne-twister-not-for-crypto",
        "aes-gcm-and-nonce-uniqueness",
        "chacha20-poly1305-and-xchacha",
        "symmetric-crypto-audit-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "aes-16-byte-blocks-and-pkcs7",
      title: "AES 16-Byte Blocks & PKCS#7 Padding",
      summary:
        "Understand how block ciphers pad arbitrary-length messages to 16-byte multiples.",
      minutes: 12,
      objectives: [
        "Compute PKCS#7 padding bytes for any message length",
        "Explain why a full 16-byte block of 0x10 is added when length is already a multiple of 16",
      ],
      sections: [
        {
          heading: "Deterministic Padding Rules",
          paragraphs: [
            "AES operates on 16-byte (128-bit) blocks. PKCS#7 pads a message by appending N bytes each of value N (where N is 1..16). If the message is already a multiple of 16, an extra 16-byte block of 0x10 is appended so unpadding is unambiguous.",
          ],
          code: `def pkcs7_pad(data: bytes, block_size: int = 16) -> bytes:\n    pad = block_size - (len(data) % block_size)\n    return data + bytes([pad]) * pad\nprint(pkcs7_pad(b"CYBER").hex())`,
        },
      ],
      lab: {
        title: "Implement PKCS#7 Pad & Unpad",
        steps: [
          "Run pkcs7_pad on 5-byte and 16-byte inputs in Python.",
          "Verify the 16-byte input grows to 32 bytes ending in 16 copies of 0x10.",
        ],
        expectedOutcome: "Exact PKCS#7 padding behavior verified.",
      },
      check: {
        question: "What does PKCS#7 append to a 16-byte message with block_size=16?",
        options: [
          "Nothing",
          "One 0x00 byte",
          "16 bytes each equal to 0x10",
          "15 bytes of 0x0F",
        ],
        correctIndex: 2,
        explanation:
          "PKCS#7 always adds 1 to block_size padding bytes so the final byte unambiguously encodes pad length.",
      },
    },
    {
      slug: "ecb-mode-pattern-leakage",
      title: "Why AES-ECB Leaks Plaintext Structure",
      summary:
        "Detect repeated 16-byte ciphertext blocks that reveal identical plaintext blocks.",
      minutes: 13,
      objectives: [
        "Explain why ECB maps identical plaintext blocks to identical ciphertext blocks",
        "Detect ECB mode programmatically by checking for duplicate 16-byte chunks",
      ],
      sections: [
        {
          heading: "No Randomness, No Diffusion Across Blocks",
          paragraphs: [
            "Electronic Codebook (ECB) encrypts each 16-byte block independently with the same key. Repeated blocks in structured data (images, JSON keys, padded records) appear as identical blocks in the ciphertext.",
          ],
          code: `def has_repeated_blocks(ct: bytes, size: int = 16) -> bool:\n    blocks = [ct[i:i + size] for i in range(0, len(ct), size)]\n    return len(blocks) != len(set(blocks))`,
        },
      ],
      lab: {
        title: "Detect Repeated 16-Byte Blocks",
        steps: [
          "Test has_repeated_blocks() on a synthetic 64-byte buffer with two identical 16-byte blocks.",
          "Verify it returns True when duplicate blocks exist.",
        ],
        expectedOutcome: "Automated ECB block-repetition detector.",
      },
      check: {
        question: "Why is AES-ECB unsafe for encrypting messages longer than one block?",
        options: [
          "ECB uses a 64-bit key",
          "Identical plaintext blocks produce identical ciphertext blocks, leaking structure",
          "ECB cannot decrypt",
          "ECB requires an IV",
        ],
        correctIndex: 1,
        explanation:
          "Lack of an IV or chaining makes ECB deterministic per 16-byte block.",
      },
    },
    {
      slug: "ecb-cut-and-paste-integrity",
      title: "ECB Block Rearrangement & Missing Integrity",
      summary:
        "See how independent ECB blocks can be reordered or spliced when no MAC protects them.",
      minutes: 13,
      objectives: [
        "Explain why confidentiality without integrity allows block splicing",
        "Verify why an authentication tag (AEAD/HMAC) stops block rearrangement",
      ],
      sections: [
        {
          heading: "Blocks as Movable Puzzle Pieces",
          paragraphs: [
            "Because ECB blocks are independent, swapping or duplicating 16-byte blocks in a token still decrypts cleanly without errors—unless the ciphertext is authenticated with a MAC or AEAD tag.",
          ],
          code: `# Without integrity protection, block[0:16] + block[32:48] decrypts cleanly in ECB.`,
        },
      ],
      lab: {
        title: "Demonstrate Block Splicing Concept",
        steps: [
          "Split a 48-byte simulated block buffer into 16-byte chunks and reorder chunks 0 and 2.",
          "Confirm an HMAC tag over the original buffer immediately rejects the reordered buffer.",
        ],
        expectedOutcome: "Observed block-order sensitivity enforced by authentication tags.",
      },
      check: {
        question: "What stops an attacker from reordering ciphertext blocks?",
        options: [
          "PKCS#7 padding",
          "A cryptographic authentication tag (AEAD or Encrypt-then-MAC)",
          "Using smaller blocks",
          "Base64 encoding",
        ],
        correctIndex: 1,
        explanation:
          "An authentication tag binds every block and its position, rejecting any tampering.",
      },
    },
    {
      slug: "stream-cipher-and-ctr-mode",
      title: "Stream Ciphers & AES-CTR Mode",
      summary:
        "Understand how CTR turns a block cipher into a keystream XORed with plaintext.",
      minutes: 13,
      objectives: [
        "Explain how AES-CTR encrypts (nonce || counter) to generate keystream blocks",
        "Note that CTR requires no padding and turns decryption into the same XOR operation",
      ],
      sections: [
        {
          heading: "Keystream Generation",
          paragraphs: [
            "Counter (CTR) mode encrypts successive values of (nonce || counter) with AES and XORs the resulting keystream with plaintext. It is parallelizable and needs no padding, but depends critically on never repeating a (key, nonce) pair.",
          ],
          code: `# CTR: keystream_i = AES_K(nonce || i);  C_i = P_i ^ keystream_i`,
        },
      ],
      lab: {
        title: "Model Counter-Block Uniqueness",
        steps: [
          "Format 12-byte nonce + 4-byte big-endian counter in Python using struct.pack('!12sI', nonce, i).",
          "Verify each block index i produces a distinct 16-byte counter block.",
        ],
        expectedOutcome: "Clear structure of a 16-byte CTR counter block.",
      },
      check: {
        question: "Does AES-CTR require PKCS#7 padding?",
        options: [
          "Yes, always",
          "No, because the keystream can be truncated to the exact plaintext byte length",
          "Only for 16-byte messages",
          "Only when using HMAC",
        ],
        correctIndex: 1,
        explanation:
          "CTR XORs plaintext with keystream bytes, so any partial final block simply uses the needed prefix of keystream.",
      },
    },
    {
      slug: "many-time-pad-nonce-reuse",
      title: "Many-Time Pad: Nonce Reuse in CTR & Stream Ciphers",
      summary:
        "See how reusing one keystream lets C1 ^ C2 cancel the keystream completely.",
      minutes: 15,
      objectives: [
        "Derive C1 ^ C2 = P1 ^ P2 when two messages share the same keystream",
        "Use a known-plaintext crib on P1 ^ P2 to recover P2",
      ],
      sections: [
        {
          heading: "Why Nonce Reuse Is Fatal",
          paragraphs: [
            "If C1 = P1 ^ KS and C2 = P2 ^ KS use the same keystream KS, then C1 ^ C2 = (P1 ^ KS) ^ (P2 ^ KS) = P1 ^ P2. The key disappears completely, allowing crib dragging across both plaintexts.",
          ],
          code: `p1 = b"Attack at dawn!!"\np2 = b"Defend the gate!"\nks = b"\\xaa" * 16\nc1 = bytes(a ^ b for a, b in zip(p1, ks))\nc2 = bytes(a ^ b for a, b in zip(p2, ks))\nxored = bytes(a ^ b for a, b in zip(c1, c2))\nprint("Recovered P2 from P1 crib:", bytes(a ^ b for a, b in zip(xored, p1)))`,
        },
      ],
      lab: {
        title: "Verify Keystream Cancellation",
        steps: [
          "Run the Python snippet above with a simulated keystream.",
          "Observe that XORing C1 ^ C2 with a known prefix of P1 reveals P2 without knowing KS.",
        ],
        expectedOutcome: "Keystream eliminated cleanly by C1 ^ C2.",
      },
      check: {
        question: "If two AES-CTR ciphertexts C1 and C2 share the same key and nonce, what does C1 ^ C2 equal?",
        options: ["The AES key", "P1 ^ P2", "Zero", "The IV"],
        correctIndex: 1,
        explanation:
          "The identical keystream cancels out under XOR, leaving P1 ^ P2.",
      },
    },
    {
      slug: "predictable-ivs-in-cbc",
      title: "Predictable IVs in CBC Mode",
      summary:
        "Understand why CBC initialization vectors must be unpredictable and random.",
      minutes: 12,
      objectives: [
        "Explain why CBC requires an unpredictable CSPRNG IV per message",
        "Contrast CTR's unique-nonce requirement with CBC's unpredictable-IV requirement",
      ],
      sections: [
        {
          heading: "Why Counters Fail in CBC",
          paragraphs: [
            "In CBC mode, the first plaintext block is XORed with the IV before AES encryption. If the next IV is predictable (such as a sequential counter), a chosen-plaintext attacker can test guesses by XORing out the predicted IV.",
          ],
          code: `import os\ncbc_iv = os.urandom(16)  # Always unpredictable CSPRNG bytes for CBC`,
        },
      ],
      lab: {
        title: "Generate Unpredictable CBC IVs",
        steps: [
          "Generate three 16-byte IVs with os.urandom(16) in Python.",
          "Contrast why CTR only needs uniqueness while CBC needs unpredictability.",
        ],
        expectedOutcome: "Clear distinction between unique nonces and random IVs.",
      },
      check: {
        question: "What property must an AES-CBC Initialization Vector (IV) satisfy?",
        options: [
          "Must be all zeros",
          "Must be unpredictable (cryptographically random) for each encryption",
          "Must equal the secret key",
          "Must be kept secret from the recipient",
        ],
        correctIndex: 1,
        explanation:
          "CBC IVs are public (sent with ciphertext) and must be unpredictable to prevent chosen-plaintext oracle checks.",
      },
    },
    {
      slug: "cbc-bit-flipping-malleability",
      title: "CBC Bit-Flipping & Ciphertext Malleability",
      summary:
        "Understand how modifying ciphertext block C[i-1] flips chosen bits in plaintext block P[i].",
      minutes: 14,
      objectives: [
        "Trace CBC decryption: P[i] = Dec(C[i]) ^ C[i-1]",
        "Explain why unauthenticated CBC allows targeted edits to P[i] (or P[0] via the IV)",
      ],
      sections: [
        {
          heading: "Malleability Without Authentication",
          paragraphs: [
            "In CBC decryption, each block is decrypted and then XORed with the previous ciphertext block (or IV). Flipping bit k in C[i-1] scrambles P[i-1] (if any) and flips the exact same bit k in P[i].",
          ],
          code: `# Conceptual CBC edit: IV_modified = IV ^ desired_xor_mask`,
        },
      ],
      lab: {
        title: "Simulate CBC First-Block Bit Flip",
        steps: [
          "Compute delta = b'user=0' ^ b'user=1' (bytewise XOR) on a 6-byte prefix.",
          "Observe how XORing delta into the simulated IV flips '0' to '1' upon decryption.",
        ],
        expectedOutcome: "Understood why unauthenticated CBC is malleable.",
      },
      check: {
        question: "When you modify byte 5 of the CBC IV, which decrypted plaintext byte changes predictably?",
        options: [
          "Byte 5 of the last block",
          "Byte 5 of the first plaintext block P[0]",
          "Every byte of the message",
          "None, CBC rejects modified IVs",
        ],
        correctIndex: 1,
        explanation:
          "Because P[0] = Dec(C[0]) ^ IV, flipping bits in IV flips the same bits in P[0].",
      },
    },
    {
      slug: "pkcs7-padding-oracle-concept",
      title: "Padding Oracle Side-Channel Concepts",
      summary:
        "Understand how distinct 'bad padding' vs. 'bad data' errors leak plaintext bytes in unauthenticated CBC.",
      minutes: 14,
      objectives: [
        "Explain what a padding oracle is conceptually",
        "Eliminate padding oracles by authenticating ciphertext BEFORE decrypting",
      ],
      sections: [
        {
          heading: "Never Reveal Padding Validity on Unauthenticated Data",
          paragraphs: [
            "If a server decrypts unauthenticated CBC ciphertext and returns a distinct error (e.g., 500 Invalid Padding vs. 400 Invalid JSON), an attacker can probe byte guesses until PKCS#7 padding validates, recovering plaintext byte by byte.",
            "The root fix is Encrypt-then-MAC or AEAD: verify the authentication tag first and reject invalid tags immediately before any decryption or unpadding.",
          ],
          code: `# Safe decryption order:\n# 1. Verify MAC/AEAD tag in constant time\n# 2. Only if tag is valid, decrypt and unpad`,
        },
      ],
      lab: {
        title: "Verify Tag-First Decryption Order",
        steps: [
          "Write a Python pseudocode/helper function that checks hmac.compare_digest before calling unpad.",
          "Confirm tampered ciphertexts return a single generic 'Authentication failed' error.",
        ],
        expectedOutcome: "Zero padding-validity leakage on tampered inputs.",
      },
      check: {
        question: "What is the definitive fix for CBC padding-oracle vulnerabilities?",
        options: [
          "Using PKCS#5 instead of PKCS#7",
          "Using AEAD or Encrypt-then-MAC so authentication is verified before decryption/unpadding",
          "Sleeping 10ms on padding errors",
          "Using ECB mode",
        ],
        correctIndex: 1,
        explanation:
          "Verifying a MAC/AEAD tag before decrypting ensures invalid ciphertexts are rejected uniformly.",
      },
    },
    {
      slug: "encrypt-then-mac-vs-mac-then-encrypt",
      title: "Encrypt-then-MAC vs. MAC-then-Encrypt",
      summary:
        "Know why Encrypt-then-MAC is the only generic composition safe against chosen-ciphertext attacks.",
      minutes: 12,
      objectives: [
        "Compare Encrypt-then-MAC, MAC-then-Encrypt, and Encrypt-and-MAC",
        "Remember to include the IV/nonce inside the MAC input",
      ],
      sections: [
        {
          heading: "Composition Matters",
          paragraphs: [
            "Encrypt-and-MAC computes MAC(plaintext), which can leak plaintext equality. MAC-then-Encrypt decrypts before verifying the MAC, exposing padding oracles. Encrypt-then-MAC computes MAC(IV || ciphertext) and verifies it before decrypting.",
          ],
          code: `# Encrypt-then-MAC: tag = HMAC(mac_key, iv + ciphertext)`,
        },
      ],
      lab: {
        title: "Verify IV Inclusion in Encrypt-then-MAC",
        steps: [
          "Compute HMAC-SHA256 over iv + ciphertext in Python.",
          "Confirm modifying a single byte of iv invalidates the MAC tag.",
        ],
        expectedOutcome: "IV and ciphertext both integrity-protected.",
      },
      check: {
        question: "In Encrypt-then-MAC, what should the MAC cover?",
        options: [
          "Only the plaintext",
          "Both the IV/nonce and the ciphertext (plus any associated metadata)",
          "Only the last 16 bytes",
          "Only the secret key",
        ],
        correctIndex: 1,
        explanation:
          "Covering the IV/nonce and ciphertext prevents IV tampering and blocks decryption of forged ciphertexts.",
      },
    },
    {
      slug: "weak-prngs-and-time-seeds",
      title: "Predictable Seeds & Time-Based Keys",
      summary:
        "See why seeding random.seed(int(time.time())) makes keys trivially recoverable.",
      minutes: 13,
      objectives: [
        "Explain why timestamp-seeded PRNGs have tiny search spaces",
        "Use os.urandom() or secrets for all cryptographic keys and nonces",
      ],
      sections: [
        {
          heading: "Timestamps Are Public Information",
          paragraphs: [
            "There are only 86,400 seconds in a day. If a key or IV was generated with random.seed(int(time.time())), anyone who knows the approximate day or hour an artifact was created can test every second in seconds.",
          ],
          code: `import random, time\n# Insecure: random.seed(int(time.time()))\n# Secure:   import secrets; key = secrets.token_bytes(32)`,
        },
      ],
      lab: {
        title: "Demonstrate Time-Seed Recovery",
        steps: [
          "Generate a dummy key with random.seed(1700000000) in Python.",
          "Scan a 100-second window around 1700000000 to recover the exact seed.",
        ],
        expectedOutcome: "Observed trivial recovery of timestamp-seeded keys.",
      },
      check: {
        question: "Approximately how many 1-second seeds exist in an entire 24-hour day?",
        options: ["3,600", "86,400", "2^128", "1,000,000"],
        correctIndex: 1,
        explanation: "24 * 60 * 60 = 86,400 seconds, a tiny brute-force space.",
      },
    },
    {
      slug: "mersenne-twister-not-for-crypto",
      title: "Why Mersenne Twister (random) Is Not Cryptographic",
      summary:
        "Understand why Python's default random module is reversible and never safe for secrets.",
      minutes: 13,
      objectives: [
        "Explain that MT19937 is a deterministic linear state machine",
        "Always use Python's secrets module instead of random for tokens, keys, and IVs",
      ],
      sections: [
        {
          heading: "Statistical Randomness != Cryptographic Unpredictability",
          paragraphs: [
            "Python's random module uses the Mersenne Twister (MT19937), designed for simulations—not security. Observing 624 consecutive 32-bit outputs allows reconstructing its entire internal state and predicting all future and past outputs.",
          ],
          code: `import secrets\ntoken = secrets.token_bytes(16)  # Backed by OS CSPRNG`,
        },
      ],
      lab: {
        title: "Audit Code for random vs. secrets",
        steps: [
          "Check Python's secrets.token_hex(16) vs. random.getrandbits(128).",
          "Replace any security-sensitive random.* call in a sample snippet with secrets.",
        ],
        expectedOutcome: "CSPRNG enforced for all security-sensitive randomness.",
      },
      check: {
        question: "Why is Python's random module unsuitable for generating session tokens or AES keys?",
        options: [
          "It only generates floats",
          "It uses Mersenne Twister, whose internal state is predictable from observed outputs",
          "It is slower than secrets",
          "It requires network access",
        ],
        correctIndex: 1,
        explanation:
          "MT19937 is not cryptographically secure; its state can be reconstructed from 624 32-bit outputs.",
      },
    },
    {
      slug: "aes-gcm-and-nonce-uniqueness",
      title: "AES-GCM & Nonce-Reuse Risks",
      summary:
        "Use Authenticated Encryption with Associated Data (AES-GCM) while respecting strict 96-bit nonce uniqueness.",
      minutes: 14,
      objectives: [
        "Explain how AES-GCM provides both confidentiality and integrity (GHASH tag)",
        "Explain why repeating a 96-bit nonce under the same GCM key breaks both confidentiality and authentication",
      ],
      sections: [
        {
          heading: "AEAD Done Right",
          paragraphs: [
            "AES-GCM combines CTR encryption with GHASH polynomial authentication and supports Associated Data (AAD) that is authenticated without being encrypted (like packet headers).",
            "However, reusing a 96-bit nonce with the same key both leaks plaintext XORs (like CTR) and reveals the GHASH authentication key, allowing tag forgery.",
          ],
          code: `# Standard AES-GCM nonce size: 12 bytes (96 bits), never repeated per key.`,
        },
      ],
      lab: {
        title: "Design a Safe GCM Nonce Strategy",
        steps: [
          "Compare a 96-bit monotonic counter vs. random 96-bit nonces (birthday limit ~2^32 messages per key).",
          "Document when key rotation is required if using random 96-bit nonces.",
        ],
        expectedOutcome: "Safe nonce-management policy for AES-GCM.",
      },
      check: {
        question: "What is the standard recommended nonce length for AES-GCM?",
        options: ["8 bytes", "12 bytes (96 bits)", "32 bytes", "64 bytes"],
        correctIndex: 1,
        explanation:
          "96-bit (12-byte) nonces are processed directly without extra GHASH hashing and are the standard GCM size.",
      },
    },
    {
      slug: "chacha20-poly1305-and-xchacha",
      title: "ChaCha20-Poly1305 & XChaCha20",
      summary:
        "Understand modern software-friendly AEAD ciphers and extended 192-bit nonces.",
      minutes: 12,
      objectives: [
        "Recognize ChaCha20-Poly1305 as a fast, constant-time AEAD alternative to AES-GCM",
        "Explain why XChaCha20's 192-bit nonce makes random nonces safe at scale",
      ],
      sections: [
        {
          heading: "Larger Nonces Reduce Collision Risk",
          paragraphs: [
            "ChaCha20-Poly1305 runs in constant time in pure software without needing AES-NI hardware instructions. Its XChaCha20-Poly1305 variant expands the nonce to 24 bytes (192 bits), making random nonce collisions negligible.",
          ],
          code: `# AES-GCM: 96-bit nonce | ChaCha20-Poly1305: 96-bit nonce | XChaCha20: 192-bit nonce`,
        },
      ],
      lab: {
        title: "Compare AEAD Cipher Suites",
        steps: [
          "Create a comparison table of AES-GCM, ChaCha20-Poly1305, and XChaCha20-Poly1305 nonce sizes.",
          "Identify which is safest when generating random nonces without a shared counter.",
        ],
        expectedOutcome: "Informed AEAD selection criteria.",
      },
      check: {
        question: "Why does XChaCha20-Poly1305 tolerate random nonces much better than AES-GCM?",
        options: [
          "It disables authentication",
          "Its 192-bit nonce makes birthday collisions negligible compared to 96-bit nonces",
          "It uses ECB mode",
          "It reuses the key as the nonce",
        ],
        correctIndex: 1,
        explanation:
          "A 192-bit nonce pushes birthday collision probability to ~2^96 messages instead of ~2^48 (often capped at 2^32).",
      },
    },
    {
      slug: "symmetric-crypto-audit-capstone",
      title: "Symmetric Cryptography Audit Capstone",
      summary:
        "Review a buggy encryption wrapper and migrate it to CSPRNG keys, unique nonces, and AEAD.",
      minutes: 16,
      objectives: [
        "Spot ECB mode, time-seeded random, and missing authentication in legacy code",
        "Specify a clean AEAD design with unique nonces and key rotation",
      ],
      sections: [
        {
          heading: "Four Questions for Any Symmetric Audit",
          paragraphs: [
            "Whenever you review symmetric encryption code, check: (1) Is an AEAD mode used? (2) Is the key from os.urandom/secrets? (3) Are nonces guaranteed unique per key? (4) Is the tag verified before trusting any output?",
          ],
          code: `# Audit checklist: AEAD mode + CSPRNG key + unique nonce + verify-before-use`,
        },
      ],
      lab: {
        title: "Audit a Flawed Encryption Snippet",
        steps: [
          "Identify three flaws in: random.seed(time.time()); AES.new(key, AES.MODE_ECB).",
          "Write a clean remediation specification replacing each flaw.",
        ],
        expectedOutcome: "Complete symmetric-crypto remediation plan.",
      },
      check: {
        question: "Which property is MOST important when replacing AES-ECB in a token-encryption system?",
        options: [
          "Switching to ROT13",
          "Using an AEAD mode (AES-GCM or ChaCha20-Poly1305) with unique nonces and CSPRNG keys",
          "Using a shorter key",
          "Removing padding checks only",
        ],
        correctIndex: 1,
        explanation:
          "AEAD provides both confidentiality and integrity, preventing block leakage, bit-flipping, and padding oracles.",
      },
    },
  ],
};
