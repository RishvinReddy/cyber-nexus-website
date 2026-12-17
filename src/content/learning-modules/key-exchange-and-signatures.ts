import type { LearningModulePath } from "@/content/learning-modules/types";

export const keyExchangeAndSignatures: LearningModulePath = {
  slug: "key-exchange-and-signatures",
  title: "Key Exchange and Signatures",
  level: "advanced",
  category: "Cryptography",
  summary:
    "Explore Diffie-Hellman, elliptic-curve cryptography, digital signatures, and trust assumptions.",
  description:
    "Public-key cryptography establishes shared secrets over untrusted networks and proves authenticity with digital signatures. This advanced path covers Diffie-Hellman, subgroup/validation pitfalls, elliptic-curve basics, ECDSA/Ed25519 nonce risks, and certificate trust.",
  prerequisites: ["RSA Attacks", "TLS Inspection"],
  outcomes: [
    "Trace Diffie-Hellman key exchange and explain why authentication is needed against MITM",
    "Identify small-subgroup and invalid-curve validation bugs",
    "Explain why ECDSA/DSA nonce reuse (or bias) leaks the signing private key",
    "Compare ECDSA, Ed25519, and X25519 design trade-offs",
  ],
  labSafety:
    "Run all Diffie-Hellman, elliptic-curve, and signature-nonce demonstrations locally in Python on toy parameters.",
  modules: [
    {
      slug: "diffie-hellman-and-subgroups",
      title: "Diffie-Hellman & Subgroup Validation",
      description:
        "Understand finite-field DH, MITM authentication, and small-subgroup attacks.",
      lessonSlugs: [
        "diffie-hellman-key-exchange",
        "mitm-and-authenticated-key-exchange",
        "small-subgroup-and-safe-primes",
        "ephemeral-forward-secrecy",
      ],
    },
    {
      slug: "elliptic-curve-foundations",
      title: "Elliptic-Curve Foundations",
      description:
        "Move from finite fields to elliptic-curve point addition and X25519.",
      lessonSlugs: [
        "elliptic-curve-point-addition",
        "ecdh-and-invalid-curve-checks",
        "x25519-and-modern-curves",
      ],
    },
    {
      slug: "digital-signatures-and-trust",
      title: "Digital Signatures & Trust Anchors",
      description:
        "Audit ECDSA nonce reuse, Ed25519 determinism, and PKI trust chains.",
      lessonSlugs: [
        "ecdsa-signing-and-k-reuse",
        "deterministic-rfc6979-and-ed25519",
        "pki-certificates-and-trust-anchors",
        "key-exchange-audit-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "diffie-hellman-key-exchange",
      title: "Diffie-Hellman Key Exchange Mechanics",
      summary:
        "Derive a shared secret over a public channel using g^a mod p and g^b mod p.",
      minutes: 14,
      objectives: [
        "Compute Alice and Bob's shared secret s = g^(ab) mod p in Python",
        "Explain why eavesdroppers seeing g^a and g^b cannot easily compute g^(ab)",
      ],
      sections: [
        {
          heading: "Shared Secrets Without Pre-Shared Keys",
          paragraphs: [
            "Alice picks secret a and sends A = g^a mod p. Bob picks secret b and sends B = g^b mod p. Both compute s = B^a mod p = A^b mod p = g^(ab) mod p, then feed s through a KDF (like HKDF) to derive symmetric keys.",
          ],
          code: `p, g = 23, 5\na, b = 6, 15\nA, B = pow(g, a, p), pow(g, b, p)\nprint("Alice:", pow(B, a, p), "Bob:", pow(A, b, p))`,
        },
      ],
      lab: {
        title: "Simulate Toy Diffie-Hellman",
        steps: [
          "Run the toy DH exchange in Python and verify Alice and Bob derive the same secret.",
          "Explain why raw shared secret s should pass through HKDF before use as an AES key.",
        ],
        expectedOutcome: "Matching shared secret derived by both parties.",
      },
      check: {
        question: "What problem does Diffie-Hellman solve?",
        options: [
          "Password hashing",
          "Establishing a shared secret over an observable public channel",
          "Data compression",
          "File permissions",
        ],
        correctIndex: 1,
        explanation:
          "DH lets two parties agree on a shared secret even when an eavesdropper sees all exchanged public values.",
      },
    },
    {
      slug: "mitm-and-authenticated-key-exchange",
      title: "MITM Risk & Authenticated Key Exchange",
      summary:
        "Understand why unauthenticated Diffie-Hellman cannot stop an active man-in-the-middle.",
      minutes: 13,
      objectives: [
        "Explain how an active interceptor establishes separate DH keys with Alice and Bob",
        "Combine ephemeral DH with digital signatures (e.g., TLS 1.3 CertificateVerify)",
      ],
      sections: [
        {
          heading: "Secrecy Without Identity Is Vulnerable to MITM",
          paragraphs: [
            "Plain Diffie-Hellman has no authentication: an active network attacker can intercept A and B and run two separate DH sessions. Signing the ephemeral DH parameters with a trusted certificate private key defeats MITM.",
          ],
          code: `# TLS 1.3 pattern: ECDHE key share + Certificate + CertificateVerify signature`,
        },
      ],
      lab: {
        title: "Diagram an Active DH MITM",
        steps: [
          "Trace the messages between Alice, Mallory, and Bob when DH shares are unsigned.",
          "Show which message a server signature binds to stop Mallory.",
        ],
        expectedOutcome: "Clear link between DH key shares and signature authentication.",
      },
      check: {
        question: "How does TLS prevent a man-in-the-middle from substituting their own Diffie-Hellman public share?",
        options: [
          "By using a smaller prime p",
          "By signing the handshake transcript/key share with the server's certified private key",
          "By disabling DNS",
          "By sending the key in Base64",
        ],
        correctIndex: 1,
        explanation:
          "Signing the handshake binds the ephemeral DH share to the authenticated server identity.",
      },
    },
    {
      slug: "small-subgroup-and-safe-primes",
      title: "Small-Subgroup Attacks & Safe Primes",
      summary:
        "Validate peer public keys and use safe primes (p = 2q + 1) to block subgroup confinement.",
      minutes: 15,
      objectives: [
        "Explain how sending a small-order element forces the shared secret into a tiny subgroup",
        "Use safe primes p = 2q + 1 and check 1 < peer_pub < p - 1",
      ],
      sections: [
        {
          heading: "Never Trust Peer Public Values Blindly",
          paragraphs: [
            "If p - 1 has small prime factors and a protocol reuses a static secret a, a peer sending a small-order element h (where h^r ≡ 1 mod p for tiny r) leaks a mod r. Safe primes p = 2q + 1 and ephemeral keys prevent this.",
          ],
          code: `def valid_dh_pub(pub: int, p: int) -> bool:\n    return 1 < pub < p - 1`,
        },
      ],
      lab: {
        title: "Check Degenerate DH Public Values",
        steps: [
          "Test pow(1, a, 23) and pow(22, a, 23) in Python.",
          "Observe that 1 and p-1 always collapse the shared secret to {1, p-1}.",
        ],
        expectedOutcome: "Verified why 1 and p-1 must be rejected.",
      },
      check: {
        question: "What happens if a peer sends public value 1 in Diffie-Hellman?",
        options: [
          "The shared secret becomes 1 regardless of your private exponent",
          "The connection upgrades to TLS 1.3",
          "Your private key is doubled",
          "pow() raises ZeroDivisionError",
        ],
        correctIndex: 0,
        explanation:
          "1^a mod p is always 1, giving the attacker full knowledge of the resulting 'shared' secret.",
      },
    },
    {
      slug: "ephemeral-forward-secrecy",
      title: "Ephemeral Keys & Forward Secrecy (PFS)",
      summary:
        "Ensure compromising a long-term signing key cannot decrypt past recorded traffic.",
      minutes: 13,
      objectives: [
        "Contrast static RSA key transport with ephemeral (EC)DHE key exchange",
        "Explain why destroying ephemeral secrets after the session gives Forward Secrecy",
      ],
      sections: [
        {
          heading: "Separating Identity From Session Confidentiality",
          paragraphs: [
            "In TLS 1.3, the server's long-term key only signs the handshake; session keys come from fresh ephemeral ECDHE shares that are erased afterward. Even if the server's certificate key leaks later, recorded traffic stays secret.",
          ],
          code: `# TLS 1.3 mandates ephemeral (EC)DHE; static RSA key exchange is removed.`,
        },
      ],
      lab: {
        title: "Compare Static vs. Ephemeral Key Exchange",
        steps: [
          "Check a local HTTPS site's TLS cipher suite with openssl s_client or browser DevTools Security.",
          "Confirm ECDHE or X25519 is negotiated for forward secrecy.",
        ],
        expectedOutcome: "Confirmed forward-secret key exchange in modern TLS.",
      },
      check: {
        question: "What does Forward Secrecy guarantee?",
        options: [
          "Passwords never expire",
          "Compromising a server's long-term private key does not allow decrypting past recorded sessions",
          "TLS works without certificates",
          "Packets arrive faster",
        ],
        correctIndex: 1,
        explanation:
          "Ephemeral per-session key shares are discarded after the handshake, protecting past sessions.",
      },
    },
    {
      slug: "elliptic-curve-point-addition",
      title: "Elliptic-Curve Point Addition & Scalar Multiplication",
      summary:
        "Understand the geometric group law on y^2 = x^3 + ax + b (mod p) and why ECC uses smaller keys.",
      minutes: 15,
      objectives: [
        "Explain point addition, doubling, and scalar multiplication Q = d * G",
        "Compare 256-bit ECC security (~3072-bit RSA equivalent)",
      ],
      sections: [
        {
          heading: "Smaller Keys, Equivalent Strength",
          paragraphs: [
            "Elliptic-curve Diffie-Hellman (ECDH) replaces modular exponentiation with scalar multiplication d * G on a finite-field curve. A 256-bit curve provides roughly 128-bit security—matching ~3072-bit RSA at a fraction of the bandwidth and CPU cost.",
          ],
          code: `# ECC: private key = scalar d, public key = point Q = d * G`,
        },
      ],
      lab: {
        title: "Compare Key Sizes at 128-Bit Security",
        steps: [
          "Compare 256-bit ECC (P-256 / Curve25519) vs. 3072-bit RSA public key byte sizes.",
          "Note why mobile and TLS connections strongly prefer ECC.",
        ],
        expectedOutcome: "Clear grasp of ECC efficiency at equal security levels.",
      },
      check: {
        question: "Roughly what RSA key size corresponds to 256-bit elliptic-curve security?",
        options: ["512-bit RSA", "1024-bit RSA", "3072-bit RSA", "256-bit RSA"],
        correctIndex: 2,
        explanation:
          "256-bit ECC offers ~128-bit symmetric-equivalent security, comparable to 3072-bit RSA.",
      },
    },
    {
      slug: "ecdh-and-invalid-curve-checks",
      title: "ECDH & Invalid-Curve Validation",
      summary:
        "Understand why Weierstrass curve implementations must verify peer points lie on the curve.",
      minutes: 14,
      objectives: [
        "Explain how an omitted curve-equation check lets a peer send a point on a weaker curve",
        "Verify y^2 ≡ x^3 + ax + b (mod p) and point-at-infinity checks",
      ],
      sections: [
        {
          heading: "Validate Incoming Curve Points",
          paragraphs: [
            "Because Weierstrass point-addition formulas do not depend on parameter 'b', an implementation that skips checking y^2 ≡ x^3 + ax + b (mod p) can be tricked into computing d * P on an attacker-chosen weak curve with small subgroups.",
          ],
          code: `def on_curve(x: int, y: int, a: int, b: int, p: int) -> bool:\n    return (y * y - (x * x * x + a * x + b)) % p == 0`,
        },
      ],
      lab: {
        title: "Verify Curve Membership Check",
        steps: [
          "Test on_curve() on a toy curve y^2 = x^3 + 2x + 3 (mod 97) with a valid and an invalid point.",
          "Confirm invalid points are rejected before scalar multiplication.",
        ],
        expectedOutcome: "Point-on-curve validation enforced.",
      },
      check: {
        question: "What does an invalid-curve attack exploit in ECDH?",
        options: [
          "A weak AES key",
          "Failure to verify that a peer's public point actually lies on the intended elliptic curve",
          "Too many TLS redirects",
          "MD5 collisions",
        ],
        correctIndex: 1,
        explanation:
          "Without curve-membership validation, a peer can supply points from weak curves to leak secret scalar bits.",
      },
    },
    {
      slug: "x25519-and-modern-curves",
      title: "X25519 & Safe-by-Design Curves",
      summary:
        "See how Curve25519 / X25519 eliminates invalid-curve and timing pitfalls by design.",
      minutes: 13,
      objectives: [
        "Explain why X25519 uses an x-only Montgomery ladder in constant time",
        "Note why every 32-byte input is clamped safely without curve-membership surprises",
      ],
      sections: [
        {
          heading: "Hard to Misuse",
          paragraphs: [
            "Unlike NIST P-256 Weierstrass implementations where missing point checks are catastrophic, X25519 operates on x-coordinates only using a constant-time Montgomery ladder and a twist-secure curve, making invalid-curve attacks impossible.",
          ],
          code: `# X25519: 32-byte keys, constant-time Montgomery ladder, twist-secure`,
        },
      ],
      lab: {
        title: "Compare NIST P-256 vs. X25519",
        steps: [
          "List two implementation hazards avoided by X25519 (twist-security and constant-time x-only ladder).",
          "Check whether X25519 is used for key exchange while Ed25519 is used for signatures.",
        ],
        expectedOutcome: "Clear distinction between X25519 (ECDH) and Ed25519 (signatures).",
      },
      check: {
        question: "What is X25519 specifically designed for?",
        options: [
          "Symmetric block encryption",
          "Elliptic-curve Diffie-Hellman (ECDH) key agreement",
          "Password hashing",
          "File compression",
        ],
        correctIndex: 1,
        explanation:
          "X25519 is the Diffie-Hellman key-exchange function over Curve25519 (while Ed25519 is for signatures).",
      },
    },
    {
      slug: "ecdsa-signing-and-k-reuse",
      title: "ECDSA Signing & Nonce (k) Reuse Catastrophe",
      summary:
        "Derive how reusing the per-signature nonce k in ECDSA leaks the private signing key.",
      minutes: 15,
      objectives: [
        "Explain the ECDSA equations r = (k*G).x and s = k^-1 (z + r*d) mod n",
        "Derive k = (z1 - z2) * (s1 - s2)^-1 mod n when two signatures share r",
      ],
      sections: [
        {
          heading: "One Reused Nonce = Total Key Compromise",
          paragraphs: [
            "In ECDSA, every signature picks a fresh random nonce k. If two distinct messages z1, z2 ever reuse the same k (identifiable because r = (k*G).x is identical), subtracting s1 - s2 = k^-1(z1 - z2) mod n recovers k immediately, and then d = r^-1(s1*k - z1) mod n recovers the private key.",
          ],
          code: `# Toy recovery when r1 == r2:\n# k = ((z1 - z2) * pow(s1 - s2, -1, order)) % order\n# d = ((s1 * k - z1) * pow(r, -1, order)) % order`,
        },
      ],
      lab: {
        title: "Verify ECDSA Nonce-Reuse Algebra",
        steps: [
          "Pick toy curve order n=97, private key d=19, nonce k=11, r=23, and hashes z1=5, z2=9.",
          "Compute s1, s2 and run the two-line recovery formula to confirm d=19.",
        ],
        expectedOutcome: "Exact private key recovered from repeated nonce.",
      },
      check: {
        question: "How can you spot two ECDSA signatures that reused the exact same nonce k?",
        options: [
          "Both signatures have the same s value",
          "Both signatures have the exact same r value",
          "The messages are identical",
          "The public key changes",
        ],
        correctIndex: 1,
        explanation:
          "Since r depends only on k*G, identical k produces identical r across two signatures.",
      },
    },
    {
      slug: "deterministic-rfc6979-and-ed25519",
      title: "Deterministic Nonces (RFC 6979) & Ed25519",
      summary:
        "Eliminate PRNG-based ECDSA nonce failures using deterministic key-derived nonces.",
      minutes: 13,
      objectives: [
        "Explain how RFC 6979 derives k deterministically from (private_key, message_hash)",
        "Recognize Ed25519 as a fast, deterministic signature scheme resistant to nonce-PRNG failures",
      ],
      sections: [
        {
          heading: "Never Rely on Runtime RNG for Signature Nonces",
          paragraphs: [
            "Because even a single weak-RNG signature leaks an ECDSA private key, RFC 6979 and Ed25519 derive the nonce deterministically via HMAC/SHA-512 over the private key and message. Same key + same message always gives the same safe nonce, while different messages get independent nonces.",
          ],
          code: `# Ed25519: deterministic nonce derived from hash(seed_prefix || message)`,
        },
      ],
      lab: {
        title: "Compare Random vs. Deterministic Nonces",
        steps: [
          "Explain why RFC 6979 produces different nonces for m1 != m2 without calling os.urandom().",
          "Note one caution: never combine Ed25519 with fault injection or differing public keys if custom-rolled.",
        ],
        expectedOutcome: "Clear rationale for Ed25519 and RFC 6979.",
      },
      check: {
        question: "What problem does RFC 6979 solve for ECDSA?",
        options: [
          "It shortens the public key",
          "It eliminates random-number-generator failures by deriving k deterministically from key and message",
          "It encrypts the message",
          "It replaces SHA-256 with MD5",
        ],
        correctIndex: 1,
        explanation:
          "Deterministic nonce derivation prevents repeated or biased k values caused by faulty PRNGs.",
      },
    },
    {
      slug: "pki-certificates-and-trust-anchors",
      title: "PKI Certificates, Chains & Trust Assumptions",
      summary:
        "Understand how X.509 certificate chains bind public keys to hostnames.",
      minutes: 13,
      objectives: [
        "Trace root CA -> intermediate CA -> leaf certificate validation",
        "Check hostname (SAN), validity dates, and signature chain",
      ],
      sections: [
        {
          heading: "Math Needs a Trust Anchor",
          paragraphs: [
            "Even perfect signatures only prove 'the holder of private key K signed this'. X.509 PKI binds key K to a domain name via a chain signed up to a pre-installed Root CA trust store.",
          ],
          code: `# Certificate checks: signature chain -> root CA -> notBefore/notAfter -> SAN hostname`,
        },
      ],
      lab: {
        title: "Inspect a Certificate Chain with OpenSSL",
        steps: [
          "Review the four verification steps above (chain, root trust, expiry, SAN).",
          "Explain why disabling certificate verification (verify=False) breaks all MITM protection.",
        ],
        expectedOutcome: "Complete mental model of PKI trust verification.",
      },
      check: {
        question: "What breaks if a client verifies a certificate's signature chain but skips checking the SAN hostname?",
        options: [
          "The connection uses ECB",
          "Any attacker with a valid certificate for their own domain could impersonate the target domain",
          "The certificate expires immediately",
          "TLS 1.3 fails to negotiate",
        ],
        correctIndex: 1,
        explanation:
          "Without hostname verification, any CA-signed certificate for an unrelated domain would be accepted.",
      },
    },
    {
      slug: "key-exchange-audit-capstone",
      title: "Key Exchange & Signature Audit Capstone",
      summary:
        "Audit a protocol design for MITM, subgroup, curve-check, and signature-nonce flaws.",
      minutes: 16,
      objectives: [
        "Identify missing authentication, invalid-curve checks, or random ECDSA nonces",
        "Recommend modern safe defaults (X25519 + Ed25519 + HKDF + AEAD)",
      ],
      sections: [
        {
          heading: "Modern Safe-by-Default Stack",
          paragraphs: [
            "A modern authenticated protocol uses X25519 for ephemeral key agreement, HKDF-SHA256 for key derivation, Ed25519 (or RFC 6979 ECDSA) for signatures, and AES-GCM or ChaCha20-Poly1305 for authenticated transport.",
          ],
          code: `# Recommended modern stack: X25519 + HKDF-SHA256 + Ed25519 + AES-GCM/ChaCha20-Poly1305`,
        },
      ],
      lab: {
        title: "Complete a Protocol Security Review",
        steps: [
          "Audit a 4-bullet hypothetical protocol using static DH + unvalidated Weierstrass points + random ECDSA.",
          "Map each flaw to its modern replacement from the recommended stack.",
        ],
        expectedOutcome: "Complete protocol audit and modern replacement plan.",
      },
      check: {
        question: "Which combination represents a modern, misuse-resistant key-exchange and signature stack?",
        options: [
          "Static 1024-bit DH + MD5 + unpadded RSA",
          "X25519 + HKDF-SHA256 + Ed25519 + AEAD",
          "ECB + raw DH without signatures",
          "Custom Weierstrass curve without point validation",
        ],
        correctIndex: 1,
        explanation:
          "X25519, HKDF, Ed25519, and AEAD provide forward secrecy, deterministic signatures, and authenticated encryption.",
      },
    },
  ],
};
