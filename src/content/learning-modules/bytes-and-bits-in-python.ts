import type { LearningModulePath } from "@/content/learning-modules/types";

export const bytesAndBitsInPython: LearningModulePath = {
  slug: "bytes-and-bits-in-python",
  title: "Bytes and Bits in Python",
  level: "beginner",
  category: "Programming",
  summary:
    "Work with binary data, encodings, bitwise operations, integer representations, and byte sequences.",
  description:
    "Security tools, packet parsers, and cryptographic scripts operate on raw bytes rather than human-readable text. This path teaches Python's bytes, bytearray, integer-to-byte conversions, bitwise operators, struct packing, and encoding schemes.",
  prerequisites: ["Python Basics"],
  outcomes: [
    "Convert cleanly between str, bytes, hex, and base64 representations",
    "Manipulate bitmasks, shifts, and XOR operations in Python",
    "Pack and unpack fixed-width binary headers with struct",
    "Avoid signedness, endianness, and UTF-8 decoding pitfalls",
  ],
  labSafety:
    "Run all byte, struct, and encoding exercises locally in Python 3 using synthetic test buffers.",
  modules: [
    {
      slug: "bytes-text-and-encodings",
      title: "Bytes, Text & Encodings",
      description:
        "Separate human text from raw byte sequences and decode common encodings.",
      lessonSlugs: [
        "str-vs-bytes-mental-model",
        "utf8-ascii-and-latin1",
        "hex-encoding-and-bytes-fromhex",
        "base64-and-url-safe-variants",
      ],
    },
    {
      slug: "integers-endianness-and-bitwise-ops",
      title: "Integers, Endianness & Bitwise Ops",
      description:
        "Inspect bits, apply masks, and convert multi-byte integers safely.",
      lessonSlugs: [
        "binary-octal-and-hex-literals",
        "bitwise-and-or-not",
        "xor-properties-in-python",
        "bit-shifts-and-bitmasks",
        "endianness-and-to-bytes",
      ],
    },
    {
      slug: "structured-binary-parsing",
      title: "Structured Binary Parsing",
      description:
        "Use bytearray, memoryview, and struct to parse binary records.",
      lessonSlugs: [
        "bytearray-mutable-buffers",
        "struct-pack-and-unpack",
        "parsing-a-binary-header",
        "bytes-and-bits-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "str-vs-bytes-mental-model",
      title: "Strings vs. Bytes in Python 3",
      summary:
        "Understand why Python 3 strictly separates Unicode text (str) from raw octets (bytes).",
      minutes: 12,
      objectives: [
        "Distinguish str (Unicode code points) from bytes (0–255 integers)",
        "Encode and decode explicitly using .encode() and .decode()",
      ],
      sections: [
        {
          heading: "Two Distinct Types",
          paragraphs: [
            "In Python 3, a str is an immutable sequence of Unicode characters, whereas bytes is an immutable sequence of 8-bit integers in the range 0 to 255. Indexing a bytes object like b'ABC'[0] returns the integer 65, not a one-character byte string.",
            "Treating binary files or network payloads as str causes silent corruption or UnicodeDecodeError crashes. Always keep raw I/O in bytes until you intentionally decode a text layer.",
          ],
          code: `text = "Cyber"\nraw = text.encode("utf-8")\nprint(type(raw), raw[0], raw[:2])\nprint(raw.decode("utf-8"))`,
        },
      ],
      lab: {
        title: "Inspect Bytes Indexing",
        steps: [
          "Open python3 in your terminal and create raw = b'NEXUS'.",
          "Print raw[0], list(raw), and raw.decode('ascii') to observe integer elements.",
        ],
        expectedOutcome:
          "Clear mental model that bytes elements are integers 0–255.",
      },
      check: {
        question: "What does b'A'[0] evaluate to in Python 3?",
        options: ["b'A'", "'A'", "65", "0x41 as a string"],
        correctIndex: 2,
        explanation:
          "Indexing a bytes object returns an integer byte value (65 for ASCII 'A').",
      },
    },
    {
      slug: "utf8-ascii-and-latin1",
      title: "ASCII, UTF-8, and Latin-1 Decoding",
      summary:
        "Choose the right text encoding and handle invalid byte sequences without crashing.",
      minutes: 14,
      objectives: [
        "Explain how ASCII fits inside UTF-8 as single-byte code points",
        "Use errors='replace' or latin-1 safely when inspecting unknown payloads",
      ],
      sections: [
        {
          heading: "Multi-Byte Characters vs. Raw 1:1 Mapping",
          paragraphs: [
            "ASCII defines bytes 0x00–0x7F. UTF-8 is backward-compatible with ASCII but uses 2 to 4 bytes for non-ASCII characters, so arbitrary binary data will often fail UTF-8 validation.",
            "When you only need a printable preview of mixed binary data, decode with errors='replace' (substituting U+FFFD) or latin-1 (which maps every byte 0x00–0xFF 1:1 to code points U+0000–U+00FF).",
          ],
          code: `blob = b"OK\\xff\\xfe"\nprint(blob.decode("utf-8", errors="replace"))\nprint(blob.decode("latin-1"))`,
        },
      ],
      lab: {
        title: "Compare Decode Strategies",
        steps: [
          "Test b'test\\x80\\xff'.decode('utf-8') in Python to observe UnicodeDecodeError.",
          "Re-run with errors='replace' and with 'latin-1' and compare the output lengths.",
        ],
        expectedOutcome:
          "Ability to decode mixed payloads safely without losing byte alignment.",
      },
      check: {
        question:
          "Which encoding maps every single byte value 0x00–0xFF directly to Unicode code points without raising UnicodeDecodeError?",
        options: ["ascii", "utf-8", "latin-1", "utf-16"],
        correctIndex: 2,
        explanation:
          "Latin-1 (ISO-8859-1) has a 1:1 mapping for all 256 byte values.",
      },
    },
    {
      slug: "hex-encoding-and-bytes-fromhex",
      title: "Hexadecimal Representation & bytes.fromhex",
      summary:
        "Convert between raw bytes and readable hexadecimal strings cleanly.",
      minutes: 12,
      objectives: [
        "Use .hex() with optional separators to format binary buffers",
        "Parse hex strings back into bytes using bytes.fromhex()",
      ],
      sections: [
        {
          heading: "Readable Binary Inspection",
          paragraphs: [
            "Hexadecimal represents each byte as two characters (00 to ff), making it ideal for logging hashes, keys, and packet headers. Python's bytes.hex() method even accepts a separator argument such as ':' for MAC-style formatting.",
            "bytes.fromhex() ignores ASCII whitespace, so pasted hex dumps with spaces or newlines parse directly into raw bytes.",
          ],
          code: `data = b"\\xde\\xad\\xbe\\xef"\nprint(data.hex())\nprint(data.hex(":", 1))\nprint(bytes.fromhex("de ad be ef"))`,
        },
      ],
      lab: {
        title: "Round-Trip Hex Conversion",
        steps: [
          "Encode b'Woxsen' to hex using .hex(' ').",
          "Pass the spaced hex string into bytes.fromhex() and verify equality.",
        ],
        expectedOutcome: "Fluent round-trip conversion between bytes and hex.",
      },
      check: {
        question: "How does bytes.fromhex('41 42\\n43') behave in Python?",
        options: [
          "Raises ValueError because of whitespace",
          "Returns b'ABC'",
          "Returns '414243'",
          "Includes space bytes 0x20 in the output",
        ],
        correctIndex: 1,
        explanation:
          "bytes.fromhex() skips ASCII whitespace and decodes pairs of hex digits into bytes.",
      },
    },
    {
      slug: "base64-and-url-safe-variants",
      title: "Base64 & URL-Safe Base64",
      summary:
        "Encode and decode binary data for text-only channels, APIs, and tokens.",
      minutes: 14,
      objectives: [
        "Use base64.b64encode and base64.b64decode on bytes objects",
        "Handle URL-safe alphabets (- and _) and missing '=' padding",
      ],
      sections: [
        {
          heading: "Standard vs. URL-Safe Base64",
          paragraphs: [
            "Base64 maps every 3 bytes (24 bits) into 4 ASCII characters from a 64-character alphabet, using '=' for padding. Standard Base64 uses '+' and '/', which can break URLs or filenames.",
            "URL-safe Base64 (used in JWTs and web tokens) replaces '+' with '-' and '/' with '_', and often strips trailing '=' padding. Adding '=' * (-len(s) % 4) restores valid padding before decoding.",
          ],
          code: `import base64\n\npayload = b"{\\"role\\":\\"student\\"}"\ntok = base64.urlsafe_b64encode(payload).rstrip(b"=")\npadded = tok + b"=" * (-len(tok) % 4)\nprint(base64.urlsafe_b64decode(padded))`,
        },
      ],
      lab: {
        title: "Decode Unpadded URL-Safe Base64",
        steps: [
          "Take the unpadded token b'Q3liZXJOZXh1cw' in Python.",
          "Compute the missing padding using (-len(tok) % 4) and decode with base64.urlsafe_b64decode().",
        ],
        expectedOutcome: "Decoded b'CyberNexus' without padding errors.",
      },
      check: {
        question:
          "Which two characters differ between standard Base64 and URL-safe Base64?",
        options: [
          "0 and O",
          "+ / are replaced by - _",
          "= is replaced by !",
          "A–Z become lowercase",
        ],
        correctIndex: 1,
        explanation:
          "URL-safe Base64 substitutes '-' for '+' and '_' for '/' so tokens remain safe in URLs.",
      },
    },
    {
      slug: "binary-octal-and-hex-literals",
      title: "Number Bases & Integer Formatting",
      summary:
        "Write and format binary, octal, decimal, and hexadecimal integers in Python.",
      minutes: 12,
      objectives: [
        "Use 0b, 0o, and 0x integer literals in Python expressions",
        "Format integers with bin(), hex(), and f-string width specifiers",
      ],
      sections: [
        {
          heading: "One Integer Value, Multiple Views",
          paragraphs: [
            "In Python, 42, 0b101010, 0o52, and 0x2a create the exact same int object. Bases are purely input and display conventions.",
            "Using f-strings such as f'{val:08b}' or f'{val:02x}' pads output with leading zeros so bit columns and byte boundaries stay aligned.",
          ],
          code: `val = 0b1010_1100\nprint(val, hex(val), f"{val:08b}", f"{val:02x}")`,
        },
      ],
      lab: {
        title: "Align Bit Columns with F-Strings",
        steps: [
          "Loop over [0, 7, 42, 255] in Python and print each value in 8-bit binary and 2-digit hex.",
          "Verify that underscores like 0b1111_0000 work in literals for readability.",
        ],
        expectedOutcome: "Aligned 8-bit binary and 2-digit hex table.",
      },
      check: {
        question: "What does f'{15:08b}' produce?",
        options: ["'1111'", "'00001111'", "'0f'", "'0b00001111'"],
        correctIndex: 1,
        explanation:
          "The :08b format specifier formats the integer in binary zero-padded to 8 characters without a '0b' prefix.",
      },
    },
    {
      slug: "bitwise-and-or-not",
      title: "Bitwise AND, OR, and Complement",
      summary:
        "Test, set, and clear individual bits using &, |, and ~ with 8-bit masks.",
      minutes: 14,
      objectives: [
        "Test flags with bitwise AND (&) and set flags with bitwise OR (|)",
        "Explain why ~x in Python requires & 0xFF for unsigned 8-bit inversion",
      ],
      sections: [
        {
          heading: "Flag Registers and Arbitrary-Precision Complement",
          paragraphs: [
            "Bitwise AND (&) keeps only bits that are 1 in both operands—ideal for checking whether a permission or TCP flag is set. Bitwise OR (|) turns on target bits without disturbing others.",
            "Because Python integers have arbitrary precision (infinite leading sign bits), ~0b00001111 evaluates to -16, not 0b11110000. Always mask with & 0xFF (or & 0xFFFFFFFF) when emulating fixed-width registers.",
          ],
          code: `flags = 0b0000_0101\nprint(bool(flags & 0b0000_0100))  # test bit 2\ninv_8bit = (~flags) & 0xFF\nprint(f"{inv_8bit:08b}")`,
        },
      ],
      lab: {
        title: "Emulate an 8-Bit Flag Byte",
        steps: [
          "Start with flags = 0b0001_0010, set bit 3 using |= (1 << 3), and clear bit 1 using &= ~(1 << 1).",
          "Print the resulting byte with f'{flags:08b}' and its 8-bit complement (~flags) & 0xFF.",
        ],
        expectedOutcome: "Accurate 8-bit flag manipulation without sign surprises.",
      },
      check: {
        question: "Why does (~0) & 0xFF equal 255 while ~0 equals -1 in Python?",
        options: [
          "Python integers are unsigned 8-bit by default",
          "Python uses arbitrary-precision two's-complement semantics, so ~x equals -(x + 1) until masked",
          "0xFF triggers floating-point conversion",
          "~ is logical negation, not bitwise",
        ],
        correctIndex: 1,
        explanation:
          "Python ints have unbounded width, so ~0 has infinite 1 bits (-1); masking with & 0xFF keeps only the low 8 bits.",
      },
    },
    {
      slug: "xor-properties-in-python",
      title: "XOR Properties & Byte-Stream Masking",
      summary:
        "Use XOR's self-inverse property to combine and recover byte sequences.",
      minutes: 15,
      objectives: [
        "Explain commutativity, associativity, and self-cancellation (A ^ B ^ B == A)",
        "Apply single-byte and repeating-key XOR to bytes objects in Python",
      ],
      sections: [
        {
          heading: "Why XOR Appears Everywhere",
          paragraphs: [
            "Bitwise XOR (^) outputs 1 when two bits differ and 0 when they match. Because x ^ k ^ k == x for any key k, the same operation both masks and unmasks data.",
            "In Python, zip() pairs data bytes with a repeating key using itertools.cycle(key) or key[i % len(key)].",
          ],
          code: `msg = b"NEXUS"\nkey = 0x5A\nmasked = bytes(b ^ key for b in msg)\nrestored = bytes(b ^ key for b in masked)\nprint(masked.hex(), restored)`,
        },
      ],
      lab: {
        title: "Repeating-Key XOR Helper",
        steps: [
          "Write a function xor_bytes(data: bytes, key: bytes) -> bytes using enumerate and key[i % len(key)].",
          "Verify xor_bytes(xor_bytes(b'CyberNexus', b'KEY'), b'KEY') == b'CyberNexus'.",
        ],
        expectedOutcome: "Working reversible repeating-key XOR function.",
      },
      check: {
        question: "What is the result of (0xAB ^ 0x3C) ^ 0x3C?",
        options: ["0x00", "0x3C", "0xAB", "0xFF"],
        correctIndex: 2,
        explanation:
          "XOR is self-inverse: XORing twice with 0x3C cancels out and returns 0xAB.",
      },
    },
    {
      slug: "bit-shifts-and-bitmasks",
      title: "Bit Shifts & Extracting Bitfields",
      summary:
        "Use << and >> with masks to pack and extract sub-byte fields.",
      minutes: 14,
      objectives: [
        "Shift bits left (<<) and right (>>) to align fields",
        "Extract packed fields such as IPv4 version and IHL from a single byte",
      ],
      sections: [
        {
          heading: "Sub-Byte Protocol Fields",
          paragraphs: [
            "Network headers frequently pack multiple small integers into one byte. For example, the first byte of an IPv4 packet (commonly 0x45) stores the 4-bit version in the upper nibble and the 4-bit header length (IHL) in the lower nibble.",
            "Right-shifting by 4 (b >> 4) moves the upper nibble down, and masking with 0x0F isolates the lower nibble.",
          ],
          code: `first_byte = 0x45\nversion = (first_byte >> 4) & 0x0F\nihl = first_byte & 0x0F\nprint(f"IPv{version}, IHL={ihl} ({ihl * 4} bytes)")`,
        },
      ],
      lab: {
        title: "Pack and Unpack Nibbles",
        steps: [
          "Pack version = 4 and ihl = 6 into one byte using (version << 4) | ihl.",
          "Extract both fields back using >> 4 and & 0x0F and confirm they match.",
        ],
        expectedOutcome: "Exact packing and unpacking of 4-bit nibbles.",
      },
      check: {
        question: "How do you extract bits 4–7 (the upper nibble) of byte b?",
        options: ["b & 0x0F", "(b >> 4) & 0x0F", "b << 4", "b ^ 0xF0"],
        correctIndex: 1,
        explanation:
          "Shifting right by 4 moves bits 4–7 into positions 0–3, and & 0x0F masks off anything above 4 bits.",
      },
    },
    {
      slug: "endianness-and-to-bytes",
      title: "Endianness & int.to_bytes / from_bytes",
      summary:
        "Convert multi-byte integers between big-endian network order and little-endian host order.",
      minutes: 15,
      objectives: [
        "Explain big-endian vs. little-endian byte ordering",
        "Use int.to_bytes() and int.from_bytes() with explicit byteorder",
      ],
      sections: [
        {
          heading: "Byte Order Matters",
          paragraphs: [
            "Big-endian stores the most significant byte first (standard in network protocols and cryptographic formats). Little-endian stores the least significant byte first (standard on x86_64 and ARM64 CPUs).",
            "Python's int.to_bytes(length, byteorder) and int.from_bytes(data, byteorder) make byte order explicit so your scripts never guess.",
          ],
          code: `port = 443  # 0x01BB\nprint(port.to_bytes(2, "big").hex())     # 01bb\nprint(port.to_bytes(2, "little").hex())  # bb01\nprint(int.from_bytes(b"\\x01\\xbb", "big"))`,
        },
      ],
      lab: {
        title: "Convert 32-Bit Integers in Both Endiannesses",
        steps: [
          "Convert 0x12345678 to 4 bytes in both 'big' and 'little' order.",
          "Convert b'\\x78\\x56\\x34\\x12' back with int.from_bytes(..., 'little') and verify 0x12345678.",
        ],
        expectedOutcome: "Confident use of big and little endian conversions.",
      },
      check: {
        question:
          "What is (0x0102).to_bytes(2, 'little') in Python?",
        options: ["b'\\x01\\x02'", "b'\\x02\\x01'", "b'\\x01\\x00'", "b'0201'"],
        correctIndex: 1,
        explanation:
          "Little-endian places the least significant byte (0x02) at index 0 and 0x01 at index 1.",
      },
    },
    {
      slug: "bytearray-mutable-buffers",
      title: "Mutable Buffers with bytearray & memoryview",
      summary:
        "Modify binary buffers in place without creating repeated immutable copies.",
      minutes: 13,
      objectives: [
        "Edit slices and indices in place using bytearray",
        "Use memoryview to slice large buffers without extra memory allocation",
      ],
      sections: [
        {
          heading: "In-Place Binary Edits",
          paragraphs: [
            "Because bytes is immutable, modifying one byte in a loop with concatenation creates O(n^2) copies. bytearray supports in-place item assignment and slice replacement.",
            "memoryview wraps a bytes or bytearray buffer so slices share the underlying memory instead of copying.",
          ],
          code: `buf = bytearray(b"HELLO")\nbuf[0] = ord("J")\nview = memoryview(buf)[1:4]\nprint(bytes(buf), bytes(view))`,
        },
      ],
      lab: {
        title: "Patch a Buffer In Place",
        steps: [
          "Create buf = bytearray(b'CNX_0001') and replace the last 4 bytes with b'0002' using slice assignment.",
          "Convert the result back to immutable bytes and print it.",
        ],
        expectedOutcome: "Modified bytearray buffer without reallocation.",
      },
      check: {
        question: "Why choose bytearray over bytes when patching bytes in a loop?",
        options: [
          "bytearray is automatically encrypted",
          "bytearray is mutable and allows in-place updates without copying the entire buffer each step",
          "bytes cannot store values above 127",
          "bytearray only accepts ASCII letters",
        ],
        correctIndex: 1,
        explanation:
          "bytearray allows in-place mutation, avoiding repeated allocations when modifying buffers.",
      },
    },
    {
      slug: "struct-pack-and-unpack",
      title: "Packing & Unpacking with struct",
      summary:
        "Decode multi-field binary headers cleanly using Python's struct format strings.",
      minutes: 16,
      objectives: [
        "Read struct format prefixes (< little-endian, > big-endian, ! network)",
        "Unpack mixed-width fields (B, H, I, Q, s) into Python tuples",
      ],
      sections: [
        {
          heading: "Declarative Binary Layouts",
          paragraphs: [
            "Instead of slicing offsets manually, Python's struct module maps format strings to C-style fields: B (uint8), H (uint16), I (uint32), Q (uint64), and Ns (N-byte string).",
            "Always specify an explicit endianness prefix: '!' or '>' for network/big-endian, '<' for little-endian. Without a prefix, struct uses native alignment and padding.",
          ],
          code: `import struct\n\npacket = struct.pack("!BBH4s", 1, 0, 8080, b"CNX!")\nver, flags, port, tag = struct.unpack("!BBH4s", packet)\nprint(ver, flags, port, tag)`,
        },
      ],
      lab: {
        title: "Pack and Unpack a Mini Header",
        steps: [
          "Use struct.pack('<IHH', 0x434E5831, 2, 1024) to build an 8-byte record.",
          "Unpack it with struct.unpack('<IHH', ...) and verify struct.calcsize('<IHH') == 8.",
        ],
        expectedOutcome: "Clean 8-byte binary record packing and unpacking.",
      },
      check: {
        question: "In struct format strings, what does the '!' prefix specify?",
        options: [
          "Little-endian with native padding",
          "Network (big-endian) byte order with standard sizes and no padding",
          "Boolean negation",
          "Signed 64-bit integers only",
        ],
        correctIndex: 1,
        explanation:
          "'!' selects network (big-endian) byte order and disables native struct alignment padding.",
      },
    },
    {
      slug: "parsing-a-binary-header",
      title: "Parsing Length-Prefixed Binary Records",
      summary:
        "Walk a stream of length-prefixed records safely with bounds checks.",
      minutes: 15,
      objectives: [
        "Parse TLV (Type-Length-Value) records using an advancing offset",
        "Guard against truncated records and out-of-bounds lengths",
      ],
      sections: [
        {
          heading: "Defensive Binary Parsing",
          paragraphs: [
            "Real file formats and protocols chain variable-length records using a fixed header (e.g., 1-byte type + 2-byte big-endian length) followed by N payload bytes.",
            "Before slicing payload bytes, always check that offset + header_size + length <= len(data) so malformed inputs raise a clear ValueError rather than silently returning partial slices.",
          ],
          code: `import struct\n\ndef parse_tlvs(data: bytes):\n    offset = 0\n    records = []\n    while offset < len(data):\n        if offset + 3 > len(data):\n            raise ValueError("Truncated TLV header")\n        rec_type, length = struct.unpack_from("!BH", data, offset)\n        offset += 3\n        if offset + length > len(data):\n            raise ValueError("Truncated TLV payload")\n        records.append((rec_type, data[offset:offset + length]))\n        offset += length\n    return records`,
        },
      ],
      lab: {
        title: "Test TLV Bounds Validation",
        steps: [
          "Build two TLV records with struct.pack('!BH', 1, 3) + b'abc' + struct.pack('!BH', 2, 2) + b'ok'.",
          "Pass both the valid buffer and a truncated copy ([:-1]) into parse_tlvs to confirm clean error handling.",
        ],
        expectedOutcome: "Valid records parsed; truncated input raises ValueError.",
      },
      check: {
        question: "Why use struct.unpack_from(fmt, data, offset) in a parser loop?",
        options: [
          "It automatically writes changes to disk",
          "It reads directly at offset without slicing/copying the entire remaining buffer",
          "It skips bounds checking",
          "It only works on strings",
        ],
        correctIndex: 1,
        explanation:
          "unpack_from reads at a given byte offset in place without allocating intermediate buffer slices.",
      },
    },
    {
      slug: "bytes-and-bits-capstone",
      title: "Binary Telemetry Frame Decoder Capstone",
      summary:
        "Combine hex, XOR, bitwise flags, and struct unpacking to decode a sample telemetry frame.",
      minutes: 18,
      objectives: [
        "Decode a hex-encoded binary frame with header, flags, and XOR-masked payload",
        "Verify a simple 8-bit XOR checksum before returning the decoded message",
      ],
      sections: [
        {
          heading: "Putting It All Together",
          paragraphs: [
            "Binary decoders rarely use just one technique. A realistic workflow starts from a hex or Base64 string, unpacks a fixed header with struct, extracts bitfields from a flags byte, unmasks a payload with XOR, and verifies a checksum.",
            "Structuring each stage as a small pure function makes debugging and unit testing straightforward.",
          ],
          code: `import struct\n\n# Frame: magic(2s) | flags(B) | length(B) | payload | xor_checksum(B)\nraw = bytes.fromhex("434e810513302b382e47")\nmagic, flags, length = struct.unpack_from("!2sBB", raw, 0)\npayload = bytes(b ^ 0x5A for b in raw[4:4 + length])\nchecksum = raw[4 + length]\nprint(magic, bin(flags), payload, checksum)`,
        },
      ],
      lab: {
        title: "Verify Frame Checksum and Flags",
        steps: [
          "Run the sample frame decoder in Python and check whether (flags >> 7) & 1 indicates an active flag.",
          "Compute the XOR of all decoded payload bytes and verify whether it matches checksum.",
        ],
        expectedOutcome:
          "Decoded magic, flag bit, payload bytes, and verified checksum.",
      },
      check: {
        question:
          "In the capstone order of operations, what should happen before trusting a decoded payload?",
        options: [
          "Convert the raw bytes to latin-1 first",
          "Validate header magic, length bounds, and checksum/integrity",
          "Skip length checks to improve speed",
          "Ignore endianness",
        ],
        correctIndex: 1,
        explanation:
          "Validating magic bytes, length bounds, and checksums prevents processing corrupted or truncated frames.",
      },
    },
  ],
};
