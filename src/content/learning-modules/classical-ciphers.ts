import type { LearningModulePath } from "@/content/learning-modules/types";

export const classicalCiphers: LearningModulePath = {
  slug: "classical-ciphers",
  title: "Classical Ciphers",
  level: "beginner",
  category: "Cryptography",
  summary:
    "Understand substitution and transposition ciphers and recover messages using cryptanalysis fundamentals.",
  description:
    "Classical ciphers are insecure for modern communication, yet studying them builds essential intuition for frequency analysis, keyspace size, modular arithmetic, and why diffusion and confusion matter in modern cryptography.",
  prerequisites: ["Crypto CTF Foundations"],
  outcomes: [
    "Break Caesar, Affine, and monoalphabetic substitution ciphers",
    "Recover Vigenere keys using Index of Coincidence and Kasiski ideas",
    "Analyze transposition ciphers such as Rail Fence and columnar",
    "Explain why classical ciphers fail against modern statistical attacks",
  ],
  labSafety:
    "Implement and test all classical cipher solvers locally in Python on synthetic challenge texts.",
  modules: [
    {
      slug: "monoalphabetic-ciphers",
      title: "Shift, Affine & Substitution Ciphers",
      description:
        "Break single-alphabet ciphers with brute force and letter frequencies.",
      lessonSlugs: [
        "caesar-and-rot13",
        "affine-cipher-modular-inverse",
        "monoalphabetic-frequency-analysis",
        "english-digrams-and-chi-squared",
      ],
    },
    {
      slug: "polyalphabetic-ciphers",
      title: "Polyalphabetic Ciphers",
      description:
        "Flatten frequency spikes and recover repeating Vigenere keys.",
      lessonSlugs: [
        "vigenere-cipher-mechanics",
        "index-of-coincidence-key-length",
        "breaking-vigenere-per-column",
      ],
    },
    {
      slug: "transposition-and-capstone",
      title: "Transposition & Cryptanalysis Capstone",
      description:
        "Reorder scrambled characters and combine classical techniques.",
      lessonSlugs: [
        "rail-fence-transposition",
        "columnar-transposition",
        "classical-cryptanalysis-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "caesar-and-rot13",
      title: "Caesar Shift & ROT13",
      summary:
        "Implement modular alphabet shifts and test all 26 rotations in Python.",
      minutes: 12,
      objectives: [
        "Shift letters modulo 26 while preserving case and punctuation",
        "Recognize ROT13 as a self-inverse shift of 13",
      ],
      sections: [
        {
          heading: "Only 26 Keys",
          paragraphs: [
            "A Caesar cipher shifts each letter by k positions modulo 26. Because there are only 26 possible shifts, brute-forcing every shift takes microseconds.",
          ],
          code: `def caesar(text: str, shift: int) -> str:\n    out = []\n    for ch in text:\n        if "a" <= ch <= "z":\n            out.append(chr((ord(ch) - 97 + shift) % 26 + 97))\n        elif "A" <= ch <= "Z":\n            out.append(chr((ord(ch) - 65 + shift) % 26 + 65))\n        else:\n            out.append(ch)\n    return "".join(out)`,
        },
      ],
      lab: {
        title: "Brute-Force All 26 Caesar Shifts",
        steps: [
          "Write a loop for k in range(26) calling caesar('Plore Arkhf', k).",
          "Identify the readable shift (k=13 -> 'Cyber Nexus').",
        ],
        expectedOutcome: "Readable plaintext found via 26-shift scan.",
      },
      check: {
        question: "Why is ROT13 its own inverse?",
        options: [
          "13 is a prime number",
          "13 + 13 = 26, which is 0 mod 26",
          "ROT13 uses XOR",
          "It reverses the string",
        ],
        correctIndex: 1,
        explanation:
          "Applying a shift of 13 twice shifts by 26, returning every letter to its original position.",
      },
    },
    {
      slug: "affine-cipher-modular-inverse",
      title: "Affine Cipher & Modular Inverses",
      summary:
        "Understand E(x) = (ax + b) mod 26 and why gcd(a, 26) must equal 1.",
      minutes: 14,
      objectives: [
        "Explain why multiplier 'a' must be coprime to 26",
        "Invert an affine cipher in Python 3 using pow(a, -1, 26)",
      ],
      sections: [
        {
          heading: "Invertible Linear Maps Mod 26",
          paragraphs: [
            "An affine cipher maps x -> (a*x + b) mod 26. To decrypt uniquely, 'a' must have a modular inverse modulo 26, which exists if and only if gcd(a, 26) == 1 (only 12 valid choices of a).",
            "In Python 3.8+, pow(a, -1, 26) computes the modular inverse directly.",
          ],
          code: `a_inv = pow(5, -1, 26)\nprint("5^-1 mod 26 =", a_inv, "| check:", (5 * a_inv) % 26)`,
        },
      ],
      lab: {
        title: "Decrypt an Affine Cipher",
        steps: [
          "List all valid multipliers a in range(1, 26) where math.gcd(a, 26) == 1.",
          "Use pow(a, -1, 26) to invert (a*x + b) mod 26 on a sample word.",
        ],
        expectedOutcome: "Working affine decryption using pow(a, -1, 26).",
      },
      check: {
        question: "Why is a = 2 invalid as an Affine cipher multiplier mod 26?",
        options: [
          "2 is too small",
          "gcd(2, 26) = 2 != 1, so two different letters map to the same output and no inverse exists",
          "pow(2, -1, 26) returns 13",
          "2 only works on uppercase letters",
        ],
        correctIndex: 1,
        explanation:
          "Since 2 shares a factor with 26, multiplication by 2 mod 26 is not one-to-one and cannot be inverted.",
      },
    },
    {
      slug: "monoalphabetic-frequency-analysis",
      title: "Monoalphabetic Substitution & Frequency Analysis",
      summary:
        "Break arbitrary 26-letter permutations using letter frequencies and word patterns.",
      minutes: 15,
      objectives: [
        "Explain why 26! keys still fall to frequency analysis",
        "Use single-letter frequencies (E, T, A, O, I, N) and short words to map letters",
      ],
      sections: [
        {
          heading: "Structure Leaks Through",
          paragraphs: [
            "Even though 26! (~4e26) keys is far too large to brute-force, a fixed letter-to-letter mapping preserves letter counts, double letters (ee, ll, tt), and common 1- or 3-letter words ('a', 'I', 'the').",
          ],
          code: `from collections import Counter\nct = "ZHOFRPH WR FBEHU QHAXV"\nprint(Counter(c for c in ct if c.isalpha()).most_common(5))`,
        },
      ],
      lab: {
        title: "Rank Letter Frequencies",
        steps: [
          "Count letter frequencies in a paragraph-length substitution ciphertext using Counter.",
          "Compare the top 3 ciphertext letters against English ETAOIN.",
        ],
        expectedOutcome: "Ranked letter frequency profile.",
      },
      check: {
        question: "Why does monoalphabetic substitution remain weak despite having 26! possible keys?",
        options: [
          "All keys produce the same ciphertext",
          "Each plaintext letter always maps to the same ciphertext letter, preserving statistical frequencies",
          "Computers can test 26! keys in 1 second",
          "Spaces are always encrypted to 'Z'",
        ],
        correctIndex: 1,
        explanation:
          "1:1 letter replacement leaves letter, digram, and word-shape statistics intact.",
      },
    },
    {
      slug: "english-digrams-and-chi-squared",
      title: "Chi-Squared Scoring for Automated Substitution",
      summary:
        "Score candidate decryptions mathematically against expected English letter frequencies.",
      minutes: 14,
      objectives: [
        "Explain what the chi-squared statistic measures between observed and expected counts",
        "Use lower chi-squared scores to rank candidate keys automatically",
      ],
      sections: [
        {
          heading: "Quantitative Plaintext Scoring",
          paragraphs: [
            "Instead of eyeballing 26 outputs, compute sum((observed - expected)^2 / expected) across A–Z using standard English letter percentages. Lower chi-squared means closer match to English.",
          ],
          code: `ENG = {"E": 12.7, "T": 9.1, "A": 8.2, "O": 7.5, "I": 7.0, "N": 6.7}\n# Lower chi-squared distance indicates closer match to English frequencies`,
        },
      ],
      lab: {
        title: "Compare Chi-Squared Scores",
        steps: [
          "Compute a simplified frequency score on an English sentence vs. a random string.",
          "Verify the English sentence scores significantly closer to expected frequencies.",
        ],
        expectedOutcome: "Automated scoring distinguishes English from scrambled text.",
      },
      check: {
        question: "In chi-squared frequency scoring, what does a LOWER score indicate?",
        options: [
          "The text is shorter",
          "Observed letter frequencies closely match expected English frequencies",
          "The key length is 1",
          "The ciphertext is Base64",
        ],
        correctIndex: 1,
        explanation:
          "Smaller squared differences between observed and expected counts yield a lower chi-squared score.",
      },
    },
    {
      slug: "vigenere-cipher-mechanics",
      title: "Vigenere Cipher Mechanics",
      summary:
        "See how a repeating keyword shifts letters by varying amounts.",
      minutes: 13,
      objectives: [
        "Encrypt and decrypt Vigenere text using a repeating keyword",
        "Explain how polyalphabetic shifts flatten single-letter frequency peaks",
      ],
      sections: [
        {
          heading: "Repeating Key Shifts",
          paragraphs: [
            "Vigenere applies Caesar shift key[i % len(key)] to the i-th alphabetic character. Because 'E' at different positions maps to different ciphertext letters, naive whole-text frequency analysis no longer points directly to 'E'.",
          ],
          code: `def vigenere_decrypt(ct: str, key: str) -> str:\n    shifts = [ord(k.upper()) - 65 for k in key]\n    out, idx = [], 0\n    for ch in ct:\n        if ch.isalpha():\n            base = 65 if ch.isupper() else 97\n            out.append(chr((ord(ch) - base - shifts[idx % len(shifts)]) % 26 + base))\n            idx += 1\n        else:\n            out.append(ch)\n    return "".join(out)`,
        },
      ],
      lab: {
        title: "Encrypt and Decrypt with a Keyword",
        steps: [
          "Test vigenere_decrypt on a short message encrypted with key 'NEXUS'.",
          "Verify non-alphabetic characters do not advance the key index.",
        ],
        expectedOutcome: "Clean Vigenere decryption preserving punctuation.",
      },
      check: {
        question: "Why is Vigenere stronger than a simple Caesar cipher?",
        options: [
          "It uses 256-bit AES rounds",
          "Different positions use different shifts from a repeating keyword, flattening single-letter frequencies",
          "It deletes vowels",
          "It only encrypts numbers",
        ],
        correctIndex: 1,
        explanation:
          "Polyalphabetic shifts map the same plaintext letter to multiple ciphertext letters.",
      },
    },
    {
      slug: "index-of-coincidence-key-length",
      title: "Finding Vigenere Key Length via Index of Coincidence",
      summary:
        "Estimate repeating key length by measuring letter coincidence within column slices.",
      minutes: 15,
      objectives: [
        "Compute Index of Coincidence (IoC) for a sequence of letters",
        "Recognize English-like IoC (~0.067) vs. uniform random IoC (~0.038)",
      ],
      sections: [
        {
          heading: "Columns Behave Like Caesar",
          paragraphs: [
            "Every K-th letter of a Vigenere ciphertext (with key length K) was shifted by the exact same Caesar key. Therefore, slicing the ciphertext into K columns and averaging their Index of Coincidence peaks near ~0.067 when K is a multiple of the true key length.",
          ],
          code: `from collections import Counter\n\ndef ioc(text: str) -> float:\n    n = len(text)\n    if n < 2: return 0.0\n    counts = Counter(text)\n    return sum(c * (c - 1) for c in counts.values()) / (n * (n - 1))`,
        },
      ],
      lab: {
        title: "Compute IoC Across Candidate Key Lengths",
        steps: [
          "Take a 200+ letter Vigenere ciphertext and test key lengths k = 1..10.",
          "Compute average IoC of text[i::k] slices and observe the spike at the true key length.",
        ],
        expectedOutcome: "IoC peak identifies the repeating key length.",
      },
      check: {
        question: "Approximately what Index of Coincidence does standard English text have?",
        options: ["0.001", "0.038", "0.067", "0.500"],
        correctIndex: 2,
        explanation:
          "English text has an IoC near 0.067, while uniform 26-letter random text is near 1/26 (~0.0385).",
      },
    },
    {
      slug: "breaking-vigenere-per-column",
      title: "Breaking Vigenere Column by Column",
      summary:
        "Once key length K is known, solve K independent Caesar ciphers with chi-squared scoring.",
      minutes: 14,
      objectives: [
        "Split ciphertext into K Caesar-shifted columns",
        "Recover each key letter independently to reconstruct the full keyword",
      ],
      sections: [
        {
          heading: "Divide and Conquer",
          paragraphs: [
            "With key length K determined, each slice text[i::K] is just a Caesar cipher. Scoring all 26 shifts per slice recovers each character of the keyword in milliseconds.",
          ],
          code: `def slice_columns(text: str, k: int) -> list[str]:\n    return [text[i::k] for i in range(k)]`,
        },
      ],
      lab: {
        title: "Reconstruct a Keyword From Slices",
        steps: [
          "Slice a sample Vigenere ciphertext by its known key length.",
          "Score each slice's 26 Caesar shifts and assemble the recovered keyword.",
        ],
        expectedOutcome: "Full Vigenere keyword recovered automatically.",
      },
      check: {
        question: "Once you know a Vigenere key has length K, what does each slice text[i::K] reduce to?",
        options: [
          "An RSA modulus",
          "A single-shift Caesar cipher",
          "A Rail Fence cipher",
          "A SHA-256 hash",
        ],
        correctIndex: 1,
        explanation:
          "Every K-th character uses the same key letter, reducing each slice to a Caesar cipher.",
      },
    },
    {
      slug: "rail-fence-transposition",
      title: "Rail Fence Transposition",
      summary:
        "Understand transposition ciphers that reorder characters without changing their values.",
      minutes: 13,
      objectives: [
        "Distinguish transposition (permutation) from substitution",
        "Reconstruct a zigzag Rail Fence grid for a given number of rails",
      ],
      sections: [
        {
          heading: "Same Letters, Different Order",
          paragraphs: [
            "Transposition ciphers leave letter frequencies completely unchanged—an 'E' stays an 'E', just moved elsewhere. In a Rail Fence cipher with R rails, characters are written diagonally down and up across R rows, then read row by row.",
          ],
          code: `def rail_pattern(n: int, rails: int) -> list[int]:\n    r, step, out = 0, 1, []\n    for _ in range(n):\n        out.append(r)\n        if r == 0: step = 1\n        elif r == rails - 1: step = -1\n        r += step\n    return out`,
        },
      ],
      lab: {
        title: "Verify Rail Fence Index Mapping",
        steps: [
          "Run rail_pattern(12, 3) in Python to see the zigzag row sequence.",
          "Group indices by row to see how characters reorder during encryption.",
        ],
        expectedOutcome: "Exact index permutation for Rail Fence decryption.",
      },
      check: {
        question: "How can you quickly suspect a transposition cipher rather than a substitution cipher?",
        options: [
          "The ciphertext contains only digits",
          "The letter frequencies already match normal English (e.g., E, T, A, O dominate) despite unreadable order",
          "The string ends with '=='",
          "Every word is reversed",
        ],
        correctIndex: 1,
        explanation:
          "Transposition permutes positions without altering individual letter identities or frequencies.",
      },
    },
    {
      slug: "columnar-transposition",
      title: "Columnar Transposition",
      summary:
        "Write text into fixed-width rows and permute columns by keyword order.",
      minutes: 13,
      objectives: [
        "Model columnar transposition as a grid of width len(key)",
        "Decrypt by inverting the column permutation",
      ],
      sections: [
        {
          heading: "Grid-Based Permutation",
          paragraphs: [
            "Columnar transposition writes plaintext left-to-right into a grid of W columns, then reads down columns in alphabetical order of a keyword. Even short grids can be solved by testing candidate widths W and checking bigram plausibility.",
          ],
          code: `key = "CYBER"\norder = sorted(range(len(key)), key=lambda i: key[i])\nprint("Column read order:", order)`,
        },
      ],
      lab: {
        title: "Compute Column Read Order",
        steps: [
          "Compute the alphabetical column order for keyword 'NEXUS' in Python.",
          "Explain how ragged last rows affect column lengths when length % W != 0.",
        ],
        expectedOutcome: "Accurate column permutation and length handling.",
      },
      check: {
        question: "In columnar transposition, what determines the order in which columns are read?",
        options: [
          "The ASCII sum of the plaintext",
          "The alphabetical order of the characters in the keyword",
          "The file size",
          "Random coin flips per row",
        ],
        correctIndex: 1,
        explanation:
          "Columns are numbered and read out according to the sorted order of the keyword's letters.",
      },
    },
    {
      slug: "classical-cryptanalysis-capstone",
      title: "Classical Cipher Triage Capstone",
      summary:
        "Classify and break an unknown classical ciphertext using IoC and frequency checks.",
      minutes: 16,
      objectives: [
        "Use IoC and letter frequencies to distinguish Caesar, Vigenere, and transposition",
        "Recover plaintext cleanly in Python",
      ],
      sections: [
        {
          heading: "Diagnostic Decision Tree",
          paragraphs: [
            "Measure IoC and single-letter frequencies first: normal English frequencies + IoC ~0.067 points to transposition; shifted English frequencies + IoC ~0.067 points to Caesar/monoalphabetic; flat frequencies + lower IoC points to Vigenere.",
          ],
          code: `# Triage workflow:\n# 1. Check IoC -> ~0.067 (mono/transposition) vs lower (polyalphabetic)\n# 2. If mono -> test Caesar 26 shifts first, then frequency/chi-squared\n# 3. If poly -> find K via sliced IoC, solve K Caesar slices`,
        },
      ],
      lab: {
        title: "Triage and Solve a Sample Ciphertext",
        steps: [
          "Compute IoC on a provided sample string and classify it using the decision tree.",
          "Apply the matching solver (Caesar, Vigenere, or Rail Fence) to recover English text.",
        ],
        expectedOutcome: "Correct cipher family identification and plaintext recovery.",
      },
      check: {
        question: "Why does Index of Coincidence help separate Caesar from Vigenere before you even know the key?",
        options: [
          "Caesar preserves English IoC (~0.067) while Vigenere lowers IoC toward uniform random",
          "IoC only works on Vigenere",
          "Caesar always has IoC = 1.0",
          "Vigenere doubles the string length",
        ],
        correctIndex: 0,
        explanation:
          "Monoalphabetic shifts preserve letter frequency variance (IoC ~0.067), whereas polyalphabetic shifts flatten it.",
      },
    },
  ],
};
