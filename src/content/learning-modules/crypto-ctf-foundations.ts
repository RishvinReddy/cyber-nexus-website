import type { LearningModulePath } from "@/content/learning-modules/types";

export const cryptoCtfFoundations: LearningModulePath = {
  slug: "crypto-ctf-foundations",
  title: "Crypto CTF Foundations",
  level: "beginner",
  category: "Cryptography",
  summary:
    "Recognize common cryptographic artifacts, distinguish encoding from encryption, and solve basic XOR exercises.",
  description:
    "Before diving into number theory or block ciphers, you need to tell encodings apart from ciphers, spot common cryptographic formats (PEM, hex, Base64), and understand why XOR is the building block of symmetric cryptography.",
  prerequisites: ["Python Basics"],
  outcomes: [
    "Distinguish encoding, hashing, and encryption clearly",
    "Identify Base64, hex, and PEM/DER cryptographic artifacts",
    "Solve single-byte and known-plaintext XOR puzzles in Python",
  ],
  labSafety:
    "Run all cryptographic decoding and XOR exercises locally in Python on synthetic challenge strings.",
  modules: [
    {
      slug: "encoding-vs-encryption",
      title: "Encoding, Hashing & Encryption",
      description:
        "Separate reversible encodings from keyed encryption and one-way hashes.",
      lessonSlugs: [
        "encoding-hashing-encryption-triage",
        "identifying-crypto-formats",
        "ascii-hex-and-big-integers",
      ],
    },
    {
      slug: "xor-foundations",
      title: "XOR Foundations & Cribs",
      description:
        "Use XOR properties and known-plaintext cribs to recover short keys.",
      lessonSlugs: [
        "single-byte-xor-scoring",
        "known-plaintext-xor-crib",
        "crypto-foundations-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "encoding-hashing-encryption-triage",
      title: "Encoding vs. Hashing vs. Encryption",
      summary:
        "Know whether an artifact needs a decoder, a verification check, or a secret key.",
      minutes: 12,
      objectives: [
        "Distinguish encoding (no key), hashing (one-way digest), and encryption (keyed)",
        "Avoid calling Base64 'encryption'",
      ],
      sections: [
        {
          heading: "Three Very Different Primitives",
          paragraphs: [
            "Encoding (Base64, Hex, URL encoding) transforms representation for transport with no secret key—anyone can reverse it. Hashing (SHA-256) produces a fixed-length one-way fingerprint for integrity. Encryption (AES, ChaCha20) uses a secret key to provide confidentiality.",
          ],
          code: `import base64, hashlib\nmsg = b"CyberNexus"\nprint("Base64:", base64.b64encode(msg).decode())\nprint("SHA256:", hashlib.sha256(msg).hexdigest())`,
        },
      ],
      lab: {
        title: "Compare Encoding and Hashing Outputs",
        steps: [
          "Run Base64 encoding and SHA-256 hashing on b'A' and b'A' * 100 in Python.",
          "Observe that Base64 grows with input length while SHA-256 stays 64 hex characters.",
        ],
        expectedOutcome: "Observed length-preserving encoding vs. fixed-length digest.",
      },
      check: {
        question: "Which operation requires a secret key to reverse?",
        options: ["Base64 encoding", "Hex encoding", "Symmetric encryption", "URL percent-encoding"],
        correctIndex: 2,
        explanation:
          "Encryption relies on a secret key; encodings are public reversible representations.",
      },
    },
    {
      slug: "identifying-crypto-formats",
      title: "Recognizing PEM, Hex, Base64 & Modular Artifacts",
      summary:
        "Read headers, character sets, and lengths to triage unknown crypto blobs.",
      minutes: 13,
      objectives: [
        "Recognize PEM armor headers (-----BEGIN PUBLIC KEY-----)",
        "Spot Base64 padding (=), hex strings (0-9a-f), and 64-hex-char SHA-256 digests",
      ],
      sections: [
        {
          heading: "Format Clues",
          paragraphs: [
            "Character set and length narrow down an artifact fast: 32 hex chars = 128 bits (MD5/AES-128 key), 64 hex chars = 256 bits (SHA-256), Base64 with '=' padding often wraps DER/ASN.1 keys or ciphertexts, and PEM files start with -----BEGIN ...-----.",
          ],
          code: `sample = "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8"\nprint("Hex digits:", len(sample), "Bits:", len(sample) * 4)`,
        },
      ],
      lab: {
        title: "Classify Three Sample Artifacts",
        steps: [
          "Measure the character set and bit length of a 64-char hex string and a Base64 string.",
          "Verify whether bytes.fromhex() or base64.b64decode() succeeds on each.",
        ],
        expectedOutcome: "Accurate format classification before attempting decryption.",
      },
      check: {
        question: "How many bits does a 64-character hexadecimal string represent?",
        options: ["64 bits", "128 bits", "256 bits", "512 bits"],
        correctIndex: 2,
        explanation: "Each hex character represents 4 bits, so 64 * 4 = 256 bits.",
      },
    },
    {
      slug: "ascii-hex-and-big-integers",
      title: "Text, Bytes, Hex & Big Integers",
      summary:
        "Convert human messages to large integers and back for math-based crypto.",
      minutes: 12,
      objectives: [
        "Convert bytes to a big-endian integer using int.from_bytes(b, 'big')",
        "Convert an integer back to readable bytes using n.to_bytes((n.bit_length() + 7) // 8, 'big')",
      ],
      sections: [
        {
          heading: "Bridging Text and Number Theory",
          paragraphs: [
            "Public-key cryptosystems like RSA operate on large integers rather than byte arrays. Converting bytes to a big-endian integer and back is an essential helper in every crypto script.",
          ],
          code: `msg = b"CNX"\nnum = int.from_bytes(msg, "big")\nback = num.to_bytes((num.bit_length() + 7) // 8, "big")\nprint(num, back)`,
        },
      ],
      lab: {
        title: "Round-Trip Text to Integer",
        steps: [
          "Convert b'Woxsen' to an integer using int.from_bytes(..., 'big').",
          "Recover the bytes using .to_bytes((n.bit_length() + 7) // 8, 'big').",
        ],
        expectedOutcome: "Exact byte recovery from big integer.",
      },
      check: {
        question: "Why compute (n.bit_length() + 7) // 8 when calling n.to_bytes()?",
        options: [
          "To convert bits to Base64",
          "To calculate the minimum number of bytes needed to hold integer n",
          "To pad to 1024 bits",
          "To switch to little-endian",
        ],
        correctIndex: 1,
        explanation:
          "Adding 7 before integer division by 8 rounds bit_length() up to whole bytes.",
      },
    },
    {
      slug: "single-byte-xor-scoring",
      title: "Single-Byte XOR & English Frequency Scoring",
      summary:
        "Recover a 1-byte XOR key by scoring all 256 candidates for printable English text.",
      minutes: 15,
      objectives: [
        "Iterate over all 256 possible byte keys",
        "Rank candidate plaintexts using printable ASCII and letter-frequency scoring",
      ],
      sections: [
        {
          heading: "256 Possibilities Is Tiny",
          paragraphs: [
            "A single-byte XOR key has only 256 possible values (0x00–0xFF). Trying all 256 and scoring outputs by how many common English characters (letters and spaces) appear recovers the plaintext instantly.",
          ],
          code: `ct = bytes.fromhex("1b37373331363f78151b7f2b783431333d78397828372d363c78373e783a393b3736")\ndef score(bs: bytes) -> int:\n    return sum(chr(b) in "etaoin shrdluETAOINSHRDLU" for b in bs)\nbest = max(range(256), key=lambda k: score(bytes(b ^ k for b in ct)))\nprint(hex(best), bytes(b ^ best for b in ct))`,
        },
      ],
      lab: {
        title: "Solve a Single-Byte XOR Ciphertext",
        steps: [
          "Run the 256-key scorer on the sample hex ciphertext above in Python.",
          "Inspect the winning key byte and decoded English sentence.",
        ],
        expectedOutcome: "Recovered key byte and plaintext sentence.",
      },
      check: {
        question: "How many possible keys exist for single-byte XOR?",
        options: ["26", "128", "256", "65536"],
        correctIndex: 2,
        explanation: "One byte has 2^8 = 256 possible values (0–255).",
      },
    },
    {
      slug: "known-plaintext-xor-crib",
      title: "Known-Plaintext XOR Cribs",
      summary:
        "Recover key bytes whenever you know a prefix like 'CNX{' or a file header.",
      minutes: 14,
      objectives: [
        "Use key = ciphertext ^ known_plaintext to reveal key bytes",
        "Apply a recovered repeating key across the entire ciphertext",
      ],
      sections: [
        {
          heading: "Key Recovery From a Known Prefix",
          paragraphs: [
            "Because C = P ^ K implies K = C ^ P, knowing even a few bytes of plaintext (such as a flag prefix, 'HTTP/', or PNG magic bytes) directly reveals the corresponding key bytes.",
          ],
          code: `ct = bytes([ord(a) ^ ord(b) for a, b in zip("CNX{test}", "KEYKEYKEY")])\ncrib = b"CNX{"\nkey_prefix = bytes(c ^ p for c, p in zip(ct, crib))\nprint("Recovered key prefix:", key_prefix)`,
        },
      ],
      lab: {
        title: "Recover a Key From a 4-Byte Crib",
        steps: [
          "XOR a sample ciphertext with b'CNX{' to recover the first 4 key bytes.",
          "Check whether the key repeats and decrypt the rest of the message.",
        ],
        expectedOutcome: "Key prefix recovered directly from crib.",
      },
      check: {
        question: "If C = P ^ K, how do you compute K when you know P and C?",
        options: ["K = P + C", "K = C ^ P", "K = C // P", "K = ~P"],
        correctIndex: 1,
        explanation: "XORing both sides with P cancels P on the right, giving K = C ^ P.",
      },
    },
    {
      slug: "crypto-foundations-capstone",
      title: "Layered Encoding & XOR Triage Capstone",
      summary:
        "Decode a multi-layer Base64 -> Hex -> Single-Byte XOR puzzle step by step.",
      minutes: 16,
      objectives: [
        "Strip outer transport encodings cleanly in order",
        "Recover the inner XOR-masked message using frequency scoring",
      ],
      sections: [
        {
          heading: "Peeling the Onion",
          paragraphs: [
            "Introductory crypto challenges often layer Base64 or hex around a simple XOR cipher. Always inspect the character set at each step, decode one layer, and verify before proceeding.",
          ],
          code: `import base64\n# Outer Base64 -> inner hex -> single-byte XOR\nstep1 = base64.b64decode("MTkzYjNkM2Q2ZjI0MjUyZDIz")\nprint(step1)`,
        },
      ],
      lab: {
        title: "Decode a Multi-Layer Challenge",
        steps: [
          "Base64-decode 'MTkzYjNkM2Q2ZjI0MjUyZDIz' to get a hex string, then bytes.fromhex().",
          "Brute-force the 256 single-byte XOR keys to reveal the readable ASCII word.",
        ],
        expectedOutcome: "Cleanly peeled layers revealing readable ASCII plaintext.",
      },
      check: {
        question: "What is the first step when triaging an unknown crypto challenge string?",
        options: [
          "Guess an RSA modulus immediately",
          "Inspect its character set, length, and headers to identify any outer encodings",
          "Run SHA-256 on it",
          "Delete whitespace randomly",
        ],
        correctIndex: 1,
        explanation:
          "Triage starts by identifying format clues (PEM, Base64, hex, length) before applying cryptanalysis.",
      },
    },
  ],
};
