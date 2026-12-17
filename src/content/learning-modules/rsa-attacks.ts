import type { LearningModulePath } from "@/content/learning-modules/types";

export const rsaAttacks: LearningModulePath = {
  slug: "rsa-attacks",
  title: "RSA Attacks",
  level: "intermediate",
  category: "Cryptography",
  summary:
    "Apply number theory and modular arithmetic to identify weaknesses in poorly configured RSA systems.",
  description:
    "Textbook RSA is rich with mathematical structure—and sharp edges when parameters are chosen poorly. This path builds modular arithmetic fluency and walks through small-e roots, shared primes, Fermat factoring, Wiener's small-d bound, Hastad's broadcast, and OAEP padding.",
  prerequisites: ["Crypto CTF Foundations", "Python Basics"],
  outcomes: [
    "Compute modular inverses, Euler's totient, and CRT in Python",
    "Factor weak RSA moduli with small primes, close primes (Fermat), or shared factors (gcd)",
    "Analyze small public exponent (e=3), Hastad broadcast, and common-modulus setups",
    "Explain why RSA-OAEP and proper key sizes (>= 2048 bits) are mandatory in practice",
  ],
  labSafety:
    "Run all number-theory and RSA parameter-analysis exercises locally in Python on small/synthetic educational moduli.",
  modules: [
    {
      slug: "rsa-number-theory-foundations",
      title: "RSA Number Theory Foundations",
      description:
        "Master modular exponentiation, totient, modular inverses, and key generation.",
      lessonSlugs: [
        "modular-arithmetic-and-pow",
        "euler-totient-and-rsa-keys",
        "crt-and-chinese-remainder",
        "textbook-rsa-malleability",
      ],
    },
    {
      slug: "weak-modulus-factorization",
      title: "Weak Modulus & Factoring Pitfalls",
      description:
        "Detect shared primes, close primes, and small moduli.",
      lessonSlugs: [
        "small-modulus-factoring",
        "common-factor-batch-gcd",
        "fermat-factorization-close-primes",
        "multiprime-and-roca-concepts",
      ],
    },
    {
      slug: "exponent-and-broadcast-attacks",
      title: "Exponent & Broadcast Pitfalls",
      description:
        "Exploit unpadded small-e ciphertexts, broadcast reuse, and common moduli.",
      lessonSlugs: [
        "small-e-no-padding-integer-root",
        "hastads-broadcast-attack",
        "common-modulus-attack",
        "related-message-and-parity-ideas",
      ],
    },
    {
      slug: "private-key-and-padding-defenses",
      title: "Private Exponent Bounds & OAEP Defenses",
      description:
        "Understand Wiener's small-d bound, Bleichenbacher padding risks, and OAEP.",
      lessonSlugs: [
        "small-private-exponent-wiener",
        "lsb-parity-oracle-concept",
        "pkcs1-v15-vs-rsa-oaep",
        "blinding-and-constant-time-rsa",
        "pem-and-der-key-inspection",
        "rsa-audit-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "modular-arithmetic-and-pow",
      title: "Modular Arithmetic & Fast Exponentiation",
      summary:
        "Compute (base ** exp) % mod efficiently using Python's built-in three-argument pow().",
      minutes: 12,
      objectives: [
        "Use pow(base, exp, mod) for fast modular exponentiation",
        "Compute modular inverses with pow(e, -1, phi)",
      ],
      sections: [
        {
          heading: "Never Compute (m ** e) % n Separately",
          paragraphs: [
            "Computing m ** 65537 before taking % n would allocate an impossibly huge integer. Python's three-argument pow(m, e, n) uses square-and-multiply with modular reduction at every step.",
          ],
          code: `p, q = 61, 53\nn = p * q\nphi = (p - 1) * (q - 1)\ne = 17\nd = pow(e, -1, phi)\nm = 42\nc = pow(m, e, n)\nprint("c =", c, "decrypted =", pow(c, d, n))`,
        },
      ],
      lab: {
        title: "Verify Toy RSA Round-Trip",
        steps: [
          "Run the toy RSA snippet above in Python with p=61, q=53, e=17.",
          "Verify pow(c, d, n) == 42.",
        ],
        expectedOutcome: "Exact modular encryption and decryption.",
      },
      check: {
        question: "Why must RSA scripts use pow(m, e, n) instead of (m ** e) % n?",
        options: [
          "pow() uses a different prime",
          "pow(m, e, n) reduces modulo n at each squaring step instead of materializing an astronomical m**e integer",
          "** does not work on integers",
          "pow() automatically pads with OAEP",
        ],
        correctIndex: 1,
        explanation:
          "Square-and-multiply with modular reduction keeps intermediate numbers bounded by n^2.",
      },
    },
    {
      slug: "euler-totient-and-rsa-keys",
      title: "Euler's Totient & RSA Key Equations",
      summary:
        "Connect n = p*q, phi(n) = (p-1)(q-1), and e*d = 1 mod phi(n).",
      minutes: 13,
      objectives: [
        "Verify e * d ≡ 1 (mod phi(n)) and gcd(e, phi(n)) == 1",
        "Show that knowing phi(n) and n immediately factors n via quadratic roots",
      ],
      sections: [
        {
          heading: "Why phi(n) Is Equivalent to Knowing p and q",
          paragraphs: [
            "Since phi(n) = (p - 1)(q - 1) = n - (p + q) + 1, anyone who learns phi(n) also knows p + q = n - phi(n) + 1 and p*q = n, allowing instant recovery of p and q via the quadratic formula.",
          ],
          code: `import math\nn, phi = 3233, 3120\ns = n - phi + 1\ndisc = math.isqrt(s * s - 4 * n)\nprint("p, q =", (s + disc) // 2, (s - disc) // 2)`,
        },
      ],
      lab: {
        title: "Recover p and q From n and phi(n)",
        steps: [
          "Run the quadratic recovery snippet for n=3233, phi=3120.",
          "Verify the recovered primes multiply to 3233.",
        ],
        expectedOutcome: "Primes 61 and 53 recovered from n and phi(n).",
      },
      check: {
        question: "If an attacker learns phi(n) for an RSA modulus n = p*q, what can they compute?",
        options: [
          "Nothing without e",
          "Both p and q immediately via p + q = n - phi(n) + 1",
          "Only the last bit of d",
          "Only SHA-256(n)",
        ],
        correctIndex: 1,
        explanation:
          "Knowing n = p*q and phi(n) gives p + q, turning factoring into a simple quadratic equation.",
      },
    },
    {
      slug: "crt-and-chinese-remainder",
      title: "Chinese Remainder Theorem (CRT) in RSA",
      summary:
        "Combine residues modulo coprime moduli—used both to speed up RSA and in broadcast attacks.",
      minutes: 14,
      objectives: [
        "Explain CRT for two or more pairwise coprime moduli",
        "Implement a clean 2-congruence CRT solver in Python",
      ],
      sections: [
        {
          heading: "Reconstructing x From Modular Remainders",
          paragraphs: [
            "If x ≡ a1 (mod n1) and x ≡ a2 (mod n2) with gcd(n1, n2) == 1, CRT uniquely determines x mod (n1 * n2). RSA implementations use CRT (dp, dq, qinv) to decrypt 4x faster.",
          ],
          code: `def crt2(a1: int, n1: int, a2: int, n2: int) -> int:\n    m1 = pow(n1, -1, n2)\n    k = ((a2 - a1) * m1) % n2\n    return a1 + n1 * k\nprint(crt2(2, 3, 3, 5))  # 8`,
        },
      ],
      lab: {
        title: "Verify CRT Reconstruction",
        steps: [
          "Test crt2(2, 3, 3, 5) and verify 8 % 3 == 2 and 8 % 5 == 3.",
          "Chain crt2 across three congruences.",
        ],
        expectedOutcome: "Working CRT solver in Python.",
      },
      check: {
        question: "What condition must moduli n1 and n2 satisfy for CRT to guarantee a unique solution mod (n1 * n2)?",
        options: ["n1 == n2", "gcd(n1, n2) == 1 (coprime)", "Both must be even", "n1 > n2^2"],
        correctIndex: 1,
        explanation:
          "CRT requires pairwise coprime moduli so modular inverses exist.",
      },
    },
    {
      slug: "textbook-rsa-malleability",
      title: "Multiplicative Malleability of Textbook RSA",
      summary:
        "See why unpadded RSA satisfies Enc(m1) * Enc(m2) = Enc(m1 * m2) mod n.",
      minutes: 13,
      objectives: [
        "Demonstrate homomorphic multiplication on unpadded RSA ciphertexts",
        "Explain why deterministic/unpadded RSA is never semantically secure",
      ],
      sections: [
        {
          heading: "Why Padding Is Mandatory",
          paragraphs: [
            "In textbook RSA, (m1^e mod n) * (m2^e mod n) ≡ (m1 * m2)^e (mod n). An attacker can multiply a ciphertext by 2^e mod n to produce a valid ciphertext for 2*m without knowing m. Randomized OAEP padding destroys this algebraic structure.",
          ],
          code: `n, e = 3233, 17\nm = 42\nc = pow(m, e, n)\nc2 = (c * pow(2, e, n)) % n\n# Decrypting c2 yields (2 * 42) % n = 84`,
        },
      ],
      lab: {
        title: "Verify Multiplicative Homomorphism",
        steps: [
          "Encrypt m=42 with toy key (n=3233, e=17) and multiply by pow(2, 17, 3233) mod n.",
          "Decrypt the modified ciphertext with d=2753 and verify it yields 84.",
        ],
        expectedOutcome: "Observed unpadded RSA malleability.",
      },
      check: {
        question: "What makes textbook (unpadded) RSA ciphertexts malleable?",
        options: [
          "SHA-256 collisions",
          "RSA exponentiation is multiplicatively homomorphic modulo n",
          "e = 65537 is even",
          "AES key reuse",
        ],
        correctIndex: 1,
        explanation:
          "(m1^e)(m2^e) = (m1*m2)^e mod n lets ciphertexts be algebraically combined.",
      },
    },
    {
      slug: "small-modulus-factoring",
      title: "Small Moduli & Trial Division",
      summary:
        "Understand why 512-bit or smaller RSA moduli are obsolete and how small factors fail.",
      minutes: 12,
      objectives: [
        "Explain why modern RSA requires at least 2048-bit moduli",
        "Use math.isqrt() for basic trial factoring of toy moduli",
      ],
      sections: [
        {
          heading: "Key Size Matters",
          paragraphs: [
            "Factoring a 512-bit RSA modulus is feasible on modest cloud hardware, and 1024-bit is deprecated. Current standards mandate 2048-bit or 3072-bit RSA keys.",
          ],
          code: `import math\ndef small_factor(n: int) -> int | None:\n    for d in range(2, min(100000, math.isqrt(n) + 1)):\n        if n % d == 0:\n            return d\n    return None`,
        },
      ],
      lab: {
        title: "Factor a Toy Modulus",
        steps: [
          "Run small_factor(10403) in Python.",
          "Verify 101 * 103 == 10403.",
        ],
        expectedOutcome: "Toy modulus factored cleanly.",
      },
      check: {
        question: "What is the minimum recommended RSA key size for new deployments?",
        options: ["512 bits", "1024 bits", "2048 bits", "256 bits"],
        correctIndex: 2,
        explanation:
          "2048-bit RSA is the baseline modern minimum (3072-bit for longer-term security).",
      },
    },
    {
      slug: "common-factor-batch-gcd",
      title: "Shared Primes & GCD Factoring",
      summary:
        "Factor two RSA moduli instantly with math.gcd(n1, n2) if they share a prime.",
      minutes: 14,
      objectives: [
        "Explain why poor PRNG entropy at boot can cause two keys to share a prime",
        "Use math.gcd(n1, n2) to check for shared prime factors",
      ],
      sections: [
        {
          heading: "One Shared Prime Breaks Both Keys",
          paragraphs: [
            "Factoring one 2048-bit modulus is hard, yet computing math.gcd(n1, n2) across two moduli takes microseconds. If two devices generated keys with low entropy and reused prime p, gcd(n1, n2) reveals p immediately.",
          ],
          code: `import math\nn1, n2 = 61 * 53, 61 * 59\np = math.gcd(n1, n2)\nprint("Shared prime:", p, "q1:", n1 // p, "q2:", n2 // p)`,
        },
      ],
      lab: {
        title: "Recover Primes via GCD",
        steps: [
          "Compute math.gcd(n1, n2) on two synthetic moduli sharing prime 61.",
          "Derive both private keys once p, q1, and q2 are known.",
        ],
        expectedOutcome: "Instant factoring via shared-prime GCD.",
      },
      check: {
        question: "What does math.gcd(n1, n2) > 1 indicate for two distinct RSA moduli n1 and n2?",
        options: [
          "Both keys are 4096-bit",
          "The two moduli share a prime factor, allowing immediate factorization of both",
          "Both keys use e=3",
          "The keys are OAEP-padded",
        ],
        correctIndex: 1,
        explanation:
          "Since RSA moduli are products of two primes, a non-trivial GCD must be their shared prime factor.",
      },
    },
    {
      slug: "fermat-factorization-close-primes",
      title: "Fermat Factorization for Close Primes",
      summary:
        "Factor n = p*q quickly when |p - q| is too small.",
      minutes: 14,
      objectives: [
        "Write n = a^2 - b^2 = (a - b)(a + b) where a = (p + q)/2",
        "Implement Fermat's factoring loop using math.isqrt",
      ],
      sections: [
        {
          heading: "Primes Must Be Independently Chosen",
          paragraphs: [
            "If p and q are close together, a = ceil(sqrt(n)) is very close to (p + q)/2, so a^2 - n becomes a perfect square b^2 in only a few steps.",
          ],
          code: `import math\ndef fermat(n: int):\n    a = math.isqrt(n)\n    if a * a < n: a += 1\n    while True:\n        b2 = a * a - n\n        b = math.isqrt(b2)\n        if b * b == b2:\n            return a - b, a + b\n        a += 1`,
        },
      ],
      lab: {
        title: "Factor Close Primes with Fermat",
        steps: [
          "Compute n = 1000003 * 1000033 and pass it to fermat(n).",
          "Count how few iterations it takes when p and q are close.",
        ],
        expectedOutcome: "Close primes factored in a handful of steps.",
      },
      check: {
        question: "When does Fermat's factorization method succeed rapidly on n = p*q?",
        options: [
          "When e = 65537",
          "When p and q are very close in value (|p - q| is small)",
          "When p is 2",
          "When d is large",
        ],
        correctIndex: 1,
        explanation:
          "Close primes make (p+q)/2 sit right above sqrt(n), so Fermat's search finishes quickly.",
      },
    },
    {
      slug: "multiprime-and-roca-concepts",
      title: "Multi-Prime RSA & Structured Key Risks",
      summary:
        "Understand how multi-prime moduli and non-uniform prime generation weaken RSA.",
      minutes: 12,
      objectives: [
        "Compute phi(n) for multi-prime RSA n = p * q * r",
        "Recognize why primes must be generated uniformly at random, not from biased formulas",
      ],
      sections: [
        {
          heading: "Generalizing phi(n)",
          paragraphs: [
            "For k distinct primes, phi(n) = (p1 - 1)(p2 - 1)...(pk - 1). Meanwhile, real-world flaws like ROCA showed that generating primes from a constrained mathematical form leaks structure that enables specialized factoring.",
          ],
          code: `p, q, r = 11, 13, 17\nphi = (p - 1) * (q - 1) * (r - 1)\nprint("3-prime phi:", phi)`,
        },
      ],
      lab: {
        title: "Verify 3-Prime RSA Decryption",
        steps: [
          "Compute n = 11 * 13 * 17 and d = pow(7, -1, phi).",
          "Encrypt m = 42 and decrypt with d to confirm correctness.",
        ],
        expectedOutcome: "Verified multi-prime totient formula.",
      },
      check: {
        question: "What is phi(n) when n = p * q * r for three distinct primes?",
        options: [
          "p * q * r - 1",
          "(p - 1) * (q - 1) * (r - 1)",
          "(p + q + r) - 3",
          "2 * (p - 1) * (q - 1)",
        ],
        correctIndex: 1,
        explanation:
          "Euler's totient is multiplicative over coprime factors: phi(pqr) = (p-1)(q-1)(r-1).",
      },
    },
    {
      slug: "small-e-no-padding-integer-root",
      title: "Small Public Exponent (e = 3) Without Padding",
      summary:
        "Recover plaintext via integer e-th root when m^e < n.",
      minutes: 14,
      objectives: [
        "Recognize when m^e < n means no modular wrap-around occurred",
        "Compute exact integer k-th roots using binary search in Python",
      ],
      sections: [
        {
          heading: "No Modulo Reduction, No Security",
          paragraphs: [
            "If e = 3 and m is short without randomized padding, m^3 may be smaller than n. Then c = m^3 mod n = m^3 as an ordinary integer, so taking the cube root of c recovers m directly without factoring n.",
          ],
          code: `def iroot(k: int, n: int) -> int:\n    lo, hi = 0, n\n    while lo < hi:\n        mid = (lo + hi + 1) // 2\n        if mid ** k <= n: lo = mid\n        else: hi = mid - 1\n    return lo`,
        },
      ],
      lab: {
        title: "Take an Exact Cube Root",
        steps: [
          "Encrypt m = 12345 with e = 3 and a 1024-bit n (so m^3 < n).",
          "Use iroot(3, c) to recover 12345 directly.",
        ],
        expectedOutcome: "Plaintext recovered via integer cube root.",
      },
      check: {
        question: "When does taking the integer e-th root of c recover m directly?",
        options: [
          "Whenever e = 65537",
          "When m^e < n (no modular wrap-around occurred)",
          "When p and q are close",
          "When OAEP padding is enabled",
        ],
        correctIndex: 1,
        explanation:
          "If m^e < n, c equals m^e exactly over the integers.",
      },
    },
    {
      slug: "hastads-broadcast-attack",
      title: "Hastad's Broadcast Attack (Same Message, e = 3)",
      summary:
        "Combine three ciphertexts of the same message under e = 3 via CRT to recover m.",
      minutes: 15,
      objectives: [
        "Combine c1 mod n1, c2 mod n2, c3 mod n3 with CRT to obtain m^3 mod (n1*n2*n3)",
        "Explain why m^3 < n1*n2*n3 lets you take the cube root",
      ],
      sections: [
        {
          heading: "Broadcasting Unpadded RSA",
          paragraphs: [
            "Even if m^3 >= n_i individually, sending the exact same unpadded message m to 3 recipients with e = 3 gives c_i = m^3 mod n_i. By CRT, combining them yields m^3 mod (n1*n2*n3). Since m < min(n_i), m^3 < n1*n2*n3 always holds, so the cube root recovers m.",
          ],
          code: `# CRT(c1, n1; c2, n2; c3, n3) == m^3 -> iroot(3, combined)`,
        },
      ],
      lab: {
        title: "Simulate Hastad's Broadcast on Toy Moduli",
        steps: [
          "Pick three coprime toy moduli n1, n2, n3 and encrypt m=50 with e=3 under each.",
          "Combine with crt2 twice and take iroot(3, combined) to recover 50.",
        ],
        expectedOutcome: "Exact message recovered from 3 broadcast ciphertexts.",
      },
      check: {
        question: "What stops Hastad's broadcast attack even if e = 3 is used?",
        options: [
          "Using smaller moduli",
          "Randomized padding (like RSA-OAEP) so each recipient receives a differently padded message",
          "Using the same modulus for all recipients",
          "Repeating the same ciphertext",
        ],
        correctIndex: 1,
        explanation:
          "Random OAEP padding makes each encrypted message distinct, preventing CRT combination of m^3.",
      },
    },
    {
      slug: "common-modulus-attack",
      title: "Common Modulus Attack (Same n, Coprime Exponents)",
      summary:
        "Recover m without d when the same message is encrypted under the same n with two coprime e1, e2.",
      minutes: 15,
      objectives: [
        "Use Extended GCD to find integers u, v such that u*e1 + v*e2 = 1",
        "Compute c1^u * c2^v mod n = m",
      ],
      sections: [
        {
          heading: "Never Share One Modulus Across Keys",
          paragraphs: [
            "If two keys share the same modulus n and encrypt the same unpadded m with coprime e1 and e2, Bézout's identity gives u*e1 + v*e2 = 1. Raising c1^u * c2^v mod n (using modular inverse for negative exponents) yields m.",
          ],
          code: `def egcd(a: int, b: int):\n    if b == 0: return a, 1, 0\n    g, x, y = egcd(b, a % b)\n    return g, y, x - (a // b) * y`,
        },
      ],
      lab: {
        title: "Verify Common-Modulus Recovery",
        steps: [
          "Encrypt m=42 with n=3233 under e1=17 and e2=7.",
          "Use egcd(17, 7) and modular inverse for any negative coefficient to recover 42.",
        ],
        expectedOutcome: "Plaintext 42 recovered without factoring n.",
      },
      check: {
        question: "Why must different users NEVER share the same RSA modulus n?",
        options: [
          "It breaks Base64",
          "Sharing n leaks phi(n) to the other user (allowing factoring) and enables common-modulus attacks",
          "n becomes even",
          "e must equal 2",
        ],
        correctIndex: 1,
        explanation:
          "Anyone who knows one (e, d) pair for n can factor n, and two ciphertexts under coprime exponents reveal m.",
      },
    },
    {
      slug: "related-message-and-parity-ideas",
      title: "Related Messages & Franklin-Reiter Concepts",
      summary:
        "Understand why encrypting linearly related messages (m and m + 1) under small e leaks plaintext.",
      minutes: 12,
      objectives: [
        "Explain conceptually how polynomial GCD over Z_n[x] recovers related messages",
        "Reinforce why randomized padding (OAEP) prevents deterministic relationships",
      ],
      sections: [
        {
          heading: "Deterministic Relationships Are Fragile",
          paragraphs: [
            "When two unpadded messages satisfy m2 = m1 + delta with small e, both x^e - c1 and (x + delta)^e - c2 share (x - m1) as a root mod n. Polynomial GCD recovers m1 without factoring n.",
          ],
          code: `# Conceptual defense: fresh random OAEP seed per encryption breaks any linear relation.`,
        },
      ],
      lab: {
        title: "Explain Polynomial GCD Defense",
        steps: [
          "Review why deterministic padding or raw RSA preserves m2 = m1 + 1.",
          "Verify how OAEP's random seed ensures independent ciphertexts.",
        ],
        expectedOutcome: "Clear understanding of why randomized padding is essential.",
      },
      check: {
        question: "Why does Franklin-Reiter related-message attack fail against RSA-OAEP?",
        options: [
          "OAEP uses MD5",
          "OAEP mixes in a fresh random seed per encryption, destroying algebraic relations between plaintexts",
          "OAEP sets e = 1",
          "OAEP removes n",
        ],
        correctIndex: 1,
        explanation:
          "Randomized OAEP padding ensures related plaintexts do not map to algebraically related padded integers.",
      },
    },
    {
      slug: "small-private-exponent-wiener",
      title: "Small Private Exponent (Wiener's Bound)",
      summary:
        "Understand why picking a tiny private exponent d (< n^0.25 / 3) lets continued fractions recover d.",
      minutes: 14,
      objectives: [
        "Explain why shrinking d to speed up decryption is dangerous",
        "Recognize Wiener's threshold d < (1/3) * n^(1/4)",
      ],
      sections: [
        {
          heading: "Don't Optimize d at the Cost of Security",
          paragraphs: [
            "From e*d - k*phi(n) = 1, dividing by d*phi(n) shows e/n is an extremely close rational approximation to k/d. When d is smaller than n^0.25 / 3, continued-fraction convergents of e/n reveal k/d directly. Use standard e = 65537 and CRT instead of small d.",
          ],
          code: `# Safe practice: pick e = 65537 (so d is full-size ~n) and use CRT (dp, dq) for speed.`,
        },
      ],
      lab: {
        title: "Compute Continued Fraction Convergents",
        steps: [
          "Write a 10-line continued-fraction expansion loop for a rational e/n in Python.",
          "Verify how convergents approximate fractions cleanly.",
        ],
        expectedOutcome: "Working continued-fraction helper and understanding of Wiener's bound.",
      },
      check: {
        question: "How should RSA achieve fast decryption without choosing a dangerously small private exponent d?",
        options: [
          "Set e = 1",
          "Keep e = 65537 (large random d) and use Chinese Remainder Theorem (CRT) parameters dp, dq",
          "Use 256-bit primes",
          "Share n across servers",
        ],
        correctIndex: 1,
        explanation:
          "CRT decryption modulo p and q speeds up RSA safely without shrinking d.",
      },
    },
    {
      slug: "lsb-parity-oracle-concept",
      title: "LSB Parity Oracle Concepts",
      summary:
        "See how leaking even 1 bit (odd/even) of decrypted RSA plaintext enables binary search over [0, n).",
      minutes: 13,
      objectives: [
        "Trace how multiplying c by 2^e mod n doubles m mod n",
        "Observe how parity (whether 2m mod n wrapped past n) halves the search interval each query",
      ],
      sections: [
        {
          heading: "One Bit Per Query",
          paragraphs: [
            "Because n = p*q is odd, 2m is always even unless 2m >= n and wraps modulo n (making 2m - n odd). An oracle that reveals even/odd parity of decrypted ciphertexts lets an attacker binary-search m in log2(n) queries.",
          ],
          code: `# Doubling step: c_next = (c * pow(2, e, n)) % n`,
        },
      ],
      lab: {
        title: "Trace Parity Binary Search on a Toy Example",
        steps: [
          "Pick n=3233, m=1200 and trace whether 2*m >= n (odd) vs. 2*m < n (even).",
          "Observe how the interval [0, n) narrows by half each step.",
        ],
        expectedOutcome: "Clear intuition for parity-oracle binary search.",
      },
      check: {
        question: "Why does 2m mod n become odd when 2m wraps past n?",
        options: [
          "2m is odd",
          "2m is even and RSA modulus n is odd, so even - odd = odd",
          "e is odd",
          "Padding adds 1",
        ],
        correctIndex: 1,
        explanation:
          "Since n is a product of two odd primes, n is odd; subtracting odd n from even 2m yields an odd integer.",
      },
    },
    {
      slug: "pkcs1-v15-vs-rsa-oaep",
      title: "PKCS#1 v1.5 Padding Risks vs. RSA-OAEP",
      summary:
        "Understand why Bleichenbacher padding oracles broke PKCS#1 v1.5 and why OAEP is preferred.",
      minutes: 13,
      objectives: [
        "Contrast legacy PKCS#1 v1.5 encryption padding with RSA-OAEP",
        "Choose RSA-OAEP (with SHA-256) for encryption and RSA-PSS for signatures",
      ],
      sections: [
        {
          heading: "Modern RSA Standards",
          paragraphs: [
            "Legacy PKCS#1 v1.5 encryption padding leaked padding-validity oracles (Bleichenbacher's 'million message' attack). Modern standards mandate RSA-OAEP with SHA-256 for encryption and RSA-PSS for digital signatures.",
          ],
          code: `# Encryption: RSA-OAEP (SHA-256)\n# Signatures: RSA-PSS (SHA-256)`,
        },
      ],
      lab: {
        title: "Audit RSA Padding Choices",
        steps: [
          "List the recommended modern RSA padding schemes for encryption vs. signing.",
          "Explain why hybrid encryption (RSA-OAEP wrapping an AES-GCM key) is used for large payloads.",
        ],
        expectedOutcome: "Clear hybrid-encryption and OAEP/PSS selection rules.",
      },
      check: {
        question: "Which padding scheme is recommended for modern RSA encryption?",
        options: ["No padding", "PKCS#1 v1.5", "RSA-OAEP", "ECB"],
        correctIndex: 2,
        explanation:
          "RSA-OAEP provides IND-CCA2 security when properly implemented, replacing legacy PKCS#1 v1.5.",
      },
    },
    {
      slug: "blinding-and-constant-time-rsa",
      title: "RSA Blinding & Side-Channel Defenses",
      summary:
        "Protect private-key modular exponentiation against timing and fault attacks.",
      minutes: 12,
      objectives: [
        "Explain how RSA blinding multiplies ciphertext by r^e mod n before exponentiating with d",
        "Understand why CRT fault attacks require verifying the signature before output",
      ],
      sections: [
        {
          heading: "Hardening Implementations",
          paragraphs: [
            "Even when math is sound, timing differences during square-and-multiply can leak bits of d. Cryptographic libraries blind inputs by multiplying by r^e mod n, decrypting, and dividing by r mod n.",
          ],
          code: `# Blinding: c' = (c * pow(r, e, n)) % n -> m' = pow(c', d, n) -> m = (m' * pow(r, -1, n)) % n`,
        },
      ],
      lab: {
        title: "Verify RSA Blinding Algebra",
        steps: [
          "Test the blinding equation above on toy key (n=3233, e=17, d=2753) with r=7.",
          "Confirm the unblinded result equals pow(c, d, n).",
        ],
        expectedOutcome: "Verified mathematical equivalence of RSA blinding.",
      },
      check: {
        question: "What does RSA blinding protect against?",
        options: [
          "Small modulus n",
          "Timing and power side-channel attacks during private-key exponentiation",
          "Hastad broadcast",
          "Shared primes",
        ],
        correctIndex: 1,
        explanation:
          "Randomizing the input with r decorrelates execution timing from the secret exponent bits.",
      },
    },
    {
      slug: "pem-and-der-key-inspection",
      title: "Inspecting PEM & DER Keys Safely",
      summary:
        "Read ASN.1/PEM public keys with openssl or Python without guessing parameters.",
      minutes: 12,
      objectives: [
        "Inspect RSA modulus bit length and public exponent e using openssl rsa/pkey",
        "Distinguish public keys (PUBLIC KEY) from private keys (PRIVATE KEY)",
      ],
      sections: [
        {
          heading: "Inspecting Real Key Files",
          paragraphs: [
            "In real audits, RSA parameters arrive as PEM/DER files rather than raw integers. Using openssl pkey -pubin -in pub.pem -text -noout displays the exact modulus and exponent e.",
          ],
          code: `openssl pkey -pubin -in pub.pem -text -noout`,
        },
      ],
      lab: {
        title: "Generate and Inspect a Local Test Key",
        steps: [
          "Generate a throwaway 2048-bit keypair in /tmp using openssl genrsa -out /tmp/test.pem 2048.",
          "Inspect its modulus and exponent using openssl rsa -in /tmp/test.pem -text -noout | head -n 10.",
        ],
        expectedOutcome: "Confident inspection of PEM-encoded RSA parameters.",
      },
      check: {
        question: "Which exponent is most commonly seen in standard modern RSA public keys?",
        options: ["e = 2", "e = 3", "e = 65537", "e = 1"],
        correctIndex: 2,
        explanation:
          "65537 (0x10001) balances fast encryption with immunity to small-e broadcast attacks.",
      },
    },
    {
      slug: "rsa-audit-capstone",
      title: "RSA Parameter & Implementation Audit Capstone",
      summary:
        "Run a multi-check diagnostic script against toy RSA parameters (gcd, Fermat, small-e).",
      minutes: 16,
      objectives: [
        "Combine GCD, Fermat, and integer-root checks into one diagnostic script",
        "Document the remediation for every detected weakness",
      ],
      sections: [
        {
          heading: "Systematic RSA Triage",
          paragraphs: [
            "When auditing an RSA setup: check bit length (>= 2048), check e (65537), verify primes are independent and CSPRNG-generated, verify OAEP/PSS padding, and verify hybrid encryption for bulk data.",
          ],
          code: `# Diagnostic order: bit_length -> e -> gcd(n1, n2) -> Fermat -> iroot(e, c)`,
        },
      ],
      lab: {
        title: "Run the Diagnostic Script on Toy Cases",
        steps: [
          "Assemble small_factor, math.gcd, fermat, and iroot checks in one Python script.",
          "Test it against three synthetic weak cases and confirm each triggers the right detector.",
        ],
        expectedOutcome: "Working RSA weakness diagnostic toolkit.",
      },
      check: {
        question: "Which RSA configuration is considered sound for modern encryption?",
        options: [
          "1024-bit n, e=3, no padding",
          "2048+ bit randomly generated primes, e=65537, RSA-OAEP padding",
          "Shared n across users with e1, e2",
          "Close primes p and q with PKCS#1 v1.5",
        ],
        correctIndex: 1,
        explanation:
          "2048+ bit independent primes, e=65537, and OAEP padding avoid every classical RSA pitfall.",
      },
    },
  ],
};
