import type { LearningModulePath } from "@/content/learning-modules/types";

export const steganography: LearningModulePath = {
  slug: "steganography",
  title: "Steganography",
  level: "beginner",
  category: "Cyber Foundations",
  summary:
    "Explore methods for discovering concealed information in images, audio, and text.",
  description:
    "Understand how data can be hidden inside ordinary media files without altering their outward appearance. Cover appended payloads, PNG chunk inspection, least-significant-bit (LSB) encoding, color-plane analysis, audio spectrograms, and whitespace steganography.",
  prerequisites: [
    "Completion of Files and Hidden Data",
    "Basic Python or command-line familiarity",
  ],
  outcomes: [
    "Distinguish cryptography from steganography",
    "Detect trailing data appended after image end-of-file markers",
    "Inspect PNG chunks, color channels, and LSB bit planes",
    "Identify hidden patterns in audio spectrograms and text whitespace",
  ],
  labSafety:
    "Practice only on self-created media files or authorized training challenges. Do not extract or execute unknown embedded payloads outside an isolated sandbox.",
  modules: [
    {
      slug: "stego-foundations",
      title: "Steganography Foundations",
      description: "Concealing presence vs encrypting content, and EOF-appended payloads.",
      lessonSlugs: [
        "what-is-steganography",
        "trailing-data-after-eof",
        "png-chunks-and-ihdr",
      ],
    },
    {
      slug: "visual-steganography",
      title: "Image & Bit-Plane Analysis",
      description: "Inspecting LSB encoding, color channels, and palette anomalies.",
      lessonSlugs: [
        "least-significant-bit-lsb",
        "color-channels-and-bit-planes",
        "palette-and-alpha-anomalies",
      ],
    },
    {
      slug: "audio-and-text-stego",
      title: "Audio, Text & Structural Stego",
      description: "Spectrograms, whitespace encoding, and systematic workflows.",
      lessonSlugs: [
        "audio-spectrogram-basics",
        "whitespace-and-unicode-stego",
        "steganography-triage-workflow",
      ],
    },
  ],
  lessons: [
    {
      slug: "what-is-steganography",
      title: "What Is Steganography?",
      summary:
        "Contrast hiding the existence of a message (steganography) with scrambling its meaning (cryptography).",
      minutes: 12,
      objectives: [
        "Define steganography and contrast it with encryption",
        "Identify common cover media types (images, audio, text)",
      ],
      sections: [
        {
          heading: "Hiding in Plain Sight",
          paragraphs: [
            "Cryptography scrambles a message so unauthorized readers cannot understand it, but anyone looking at ciphertext knows a secret is present. Steganography hides the very existence of the message inside an innocent-looking cover file such as a photograph, audio clip, or text document.",
            "In practice, security analysts check file structure, size anomalies, and statistical patterns to detect whether extra data is embedded.",
          ],
        },
      ],
      lab: {
        title: "Compare Cover vs Payload Concept",
        steps: [
          "List three cover media types in your notes: PNG/JPEG images, WAV audio files, and UTF-8 text.",
          "Note one way each can carry hidden bits without visibly breaking playback or display.",
        ],
        expectedOutcome:
          "Clear mental model separating cover medium, embedded payload, and extraction method.",
      },
      check: {
        question: "How does steganography differ from encryption?",
        options: [
          "Steganography hides the existence of a message inside a cover file; encryption scrambles content",
          "Steganography always requires a 256-bit key",
          "Encryption only works on PNG images",
          "They are identical terms",
        ],
        correctIndex: 0,
        explanation:
          "Steganography conceals the presence of data inside another medium, whereas encryption transforms plaintext into unreadable ciphertext.",
      },
    },
    {
      slug: "trailing-data-after-eof",
      title: "Trailing Data After End-of-File Markers",
      summary:
        "Detect files or archives appended right after a JPEG or PNG end marker.",
      minutes: 14,
      objectives: [
        "Recognize JPEG (FF D9) and PNG (IEND) end-of-file markers",
        "Detect and carve appended data using binwalk or Python",
      ],
      sections: [
        {
          heading: "Polyglots and Appended Payloads",
          paragraphs: [
            "Most image viewers stop reading a JPEG when they encounter the EOI marker FF D9, or a PNG when they reach the IEND chunk. Any bytes appended after that marker are ignored by image viewers—making it a classic place to append a ZIP archive or text note.",
          ],
          code: `# Scan for embedded file signatures inside an image
binwalk suspect.png`,
        },
      ],
      lab: {
        title: "Append and Detect a Benign Text Note",
        steps: [
          "In ~/ctf-practice, create a dummy file ending in IEND and append a note: printf 'PNG...IEND\\xaeB`\\x82CN{after_iend}' > ~/ctf-practice/trailing.bin",
          "Inspect the end of the file with xxd ~/ctf-practice/trailing.bin.",
        ],
        expectedOutcome:
          "You observe readable bytes sitting directly after the IEND marker bytes.",
      },
      check: {
        question:
          "Why do image viewers still display an image normally when a ZIP file is appended after its IEND chunk?",
        options: [
          "Image viewers automatically unzip trailing data",
          "Image decoders stop parsing once they reach the format's end-of-image marker",
          "ZIP files are valid PNG chunks",
          "The OS strips trailing bytes on open",
        ],
        correctIndex: 1,
        explanation:
          "Decoders stop reading pixel data at IEND (PNG) or FF D9 (JPEG), ignoring any appended bytes.",
      },
    },
    {
      slug: "png-chunks-and-ihdr",
      title: "PNG Chunks and IHDR Dimensions",
      summary:
        "Inspect PNG chunk structure (IHDR, IDAT, tEXt, IEND) to spot hidden text or cropped dimensions.",
      minutes: 15,
      objectives: [
        "Explain the purpose of IHDR, IDAT, tEXt, and IEND chunks",
        "Recognize how reduced IHDR height hides bottom pixels",
      ],
      sections: [
        {
          heading: "Inside a PNG File",
          paragraphs: [
            "A PNG file is a sequence of tagged chunks. IHDR stores width and height, IDAT stores compressed pixel rows, tEXt/zTXt store optional text comments, and IEND marks the end.",
            "If someone edits the height value in IHDR to be smaller than the actual IDAT rows, image viewers display only the top portion—hiding anything drawn at the bottom until height is restored and CRC is recalculated.",
          ],
          code: `# Check PNG chunk structure and CRC errors
pngcheck -v image.png`,
        },
      ],
      lab: {
        title: "Verify PNG Chunk Ordering",
        steps: [
          "Run python3 -c \"import struct; print('IHDR' in open('/dev/null','rb').read().decode('latin1'))\" or inspect a local PNG header with xxd -l 48.",
          "Identify the 8-byte PNG signature (89 50 4E 47 0D 0A 1A 0A) followed by IHDR.",
        ],
        expectedOutcome:
          "You can locate the PNG signature and the IHDR chunk in raw hex.",
      },
      check: {
        question:
          "Which PNG chunk stores the image's width and height?",
        options: ["IDAT", "IEND", "IHDR", "tEXt"],
        correctIndex: 2,
        explanation:
          "IHDR (Image Header) is the first chunk in a PNG and defines width, height, bit depth, and color type.",
      },
    },
    {
      slug: "least-significant-bit-lsb",
      title: "Least Significant Bit (LSB) Steganography",
      summary:
        "Understand how modifying the lowest bit of pixel bytes embeds hidden data invisibly.",
      minutes: 16,
      objectives: [
        "Explain why changing the least significant bit of an 8-bit color channel is visually imperceptible",
        "Extract LSB bits from pixel bytes with Python",
      ],
      sections: [
        {
          heading: "Why 1 Bit Per Byte Is Invisible",
          paragraphs: [
            "Each pixel in a 24-bit RGB image uses three 8-bit bytes (0–255). Changing the least significant bit (bit 0) alters a channel value by at most 1—for example, 142 (10001110) becomes 143 (10001111). The human eye cannot distinguish that difference.",
            "Note that LSB steganography requires lossless formats like PNG or BMP; lossy JPEG compression alters pixel values and destroys LSB payloads.",
          ],
          code: `# Extract the least significant bit of each byte
bits = [b & 1 for b in channel_bytes]`,
        },
      ],
      lab: {
        title: "Decode an LSB Byte in Python",
        steps: [
          "Run: python3 -c \"vals=[0b01000011,0b01001110]; print(vals[0]&1, vals[1]&1)\"",
          "Experiment with masking the lowest bit (& 1) across 8 sample integers to reconstruct an ASCII character.",
        ],
        expectedOutcome:
          "Understanding how bit masking (& 1) extracts hidden bits from pixel bytes.",
      },
      check: {
        question:
          "Why does classic spatial LSB steganography fail if the image is re-saved as a lossy JPEG?",
        options: [
          "JPEG does not support RGB",
          "Lossy DCT compression alters exact pixel values, destroying the least significant bits",
          "JPEG files have no IEND marker",
          "Browsers refuse to load JPEG LSB images",
        ],
        correctIndex: 1,
        explanation:
          "Lossy compression quantizes frequency coefficients and modifies individual pixel values when decoded.",
      },
    },
    {
      slug: "color-channels-and-bit-planes",
      title: "Color Channels & Bit-Plane Inspection",
      summary:
        "Isolate Red, Green, Blue, and individual bit planes to reveal hidden visual messages.",
      minutes: 14,
      objectives: [
        "Separate RGB color channels",
        "Inspect bit plane 0 (LSB plane) visually for hidden text or QR codes",
      ],
      sections: [
        {
          heading: "Seeing Invisible Contrast",
          paragraphs: [
            "Sometimes hidden text is drawn in a color that is only 1 intensity unit brighter than the background—invisible normally, but stark black-and-white when you amplify bit plane 0 or isolate a single color channel.",
          ],
          code: `# Amplify bit 0 of every pixel (0 -> 0, 1 -> 255)
plane0 = [(v & 1) * 255 for v in red_channel]`,
        },
      ],
      lab: {
        title: "Test Bit-Plane Amplification Logic",
        steps: [
          "Run: python3 -c \"px=[100,101,100,101]; print([(v&1)*255 for v in px])\"",
          "Observe how subtle +1 differences become high-contrast 0 and 255 values.",
        ],
        expectedOutcome: "Output is [0, 255, 0, 255].",
      },
      check: {
        question:
          "What does multiplying bit plane 0 (v & 1) by 255 accomplish during visual steganography analysis?",
        options: [
          "It blurs the image",
          "It turns 1-bit pixel differences into pure black (0) and white (255) so hidden shapes stand out",
          "It compresses the PNG",
          "It converts RGB to CMYK",
        ],
        correctIndex: 1,
        explanation:
          "Amplifying bit 0 to 0/255 reveals shapes or text hidden in the least significant bit plane.",
      },
    },
    {
      slug: "palette-and-alpha-anomalies",
      title: "Palette & Alpha Channel Anomalies",
      summary:
        "Check indexed PNG palettes and alpha transparency channels for hidden information.",
      minutes: 13,
      objectives: [
        "Understand how the alpha (transparency) channel can hide solid-color images",
        "Recognize palette-order steganography in indexed PNGs",
      ],
      sections: [
        {
          heading: "The Fourth Channel (RGBA)",
          paragraphs: [
            "In RGBA images, if RGB pixels are all white (255, 255, 255) or all black, and only the Alpha channel varies slightly (for instance 254 vs 255), the image looks completely blank until you inspect the alpha channel independently.",
          ],
        },
      ],
      lab: {
        title: "Inspect RGBA Channel Separation",
        steps: [
          "Verify in Python how a 4-tuple pixel (R, G, B, A) stores alpha at index 3.",
          "Note that inspecting channel 3 independently reveals alpha-only drawings.",
        ],
        expectedOutcome: "Clear understanding of RGBA alpha-channel inspection.",
      },
      check: {
        question:
          "Where can a hidden drawing reside in an RGBA PNG that appears completely solid white?",
        options: [
          "Only in the filename",
          "In the Alpha (transparency) channel",
          "Only in the IEND chunk",
          "In TCP window scaling",
        ],
        correctIndex: 1,
        explanation:
          "Variations in the Alpha channel (e.g., alpha 254 vs 255) are visually invisible over a matching background.",
      },
    },
    {
      slug: "audio-spectrogram-basics",
      title: "Audio Spectrogram Analysis",
      summary:
        "Visualize frequency over time in WAV/FLAC audio to spot images or text drawn in frequencies.",
      minutes: 14,
      objectives: [
        "Explain what a spectrogram displays (time vs frequency vs amplitude)",
        "Recognize why lossy MP3 encoding degrades high-frequency audio stego",
      ],
      sections: [
        {
          heading: "Seeing Sound",
          paragraphs: [
            "A spectrogram plots time on the horizontal axis, frequency on the vertical axis, and intensity as brightness. Tools like Sonic Visualiser or Audacity can reveal letters or QR patterns encoded into upper audio frequencies (often 15–20 kHz) that are hard to notice by ear.",
          ],
          code: `# Generate a spectrogram PNG using sox
sox challenge.wav -n spectrogram -o spec.png`,
        },
      ],
      lab: {
        title: "Document Audio Triage Steps",
        steps: [
          "Record the standard audio triage sequence: (1) file & exiftool, (2) strings, (3) spectrogram view, (4) LSB check on uncompressed WAV samples.",
          "Inspect a local WAV sample with file and strings -n 6 to verify header tags before plotting frequencies.",
        ],
        expectedOutcome: "A repeatable 4-step audio steganography checklist.",
      },
      check: {
        question: "What are the two axes of a standard audio spectrogram?",
        options: [
          "Latitude and Longitude",
          "Time (horizontal) and Frequency (vertical)",
          "Red and Blue",
          "Source IP and Destination Port",
        ],
        correctIndex: 1,
        explanation:
          "A spectrogram plots frequency over time, with color/brightness representing amplitude.",
      },
    },
    {
      slug: "whitespace-and-unicode-stego",
      title: "Whitespace and Zero-Width Unicode Stego",
      summary:
        "Reveal hidden bits encoded with trailing spaces, tabs, or invisible Unicode characters.",
      minutes: 13,
      objectives: [
        "Detect trailing spaces/tabs using cat -A or xxd",
        "Identify zero-width Unicode characters (U+200B, U+200C, U+200D)",
      ],
      sections: [
        {
          heading: "Invisible Characters in Plain Text",
          paragraphs: [
            "Text files can encode binary 0s and 1s using trailing spaces vs tabs at the end of lines, or by inserting zero-width Unicode characters (like U+200B Zero Width Space) between visible words.",
          ],
          code: `# Reveal tabs (^I), line endings ($), and non-printing bytes
cat -A suspicious.txt`,
        },
      ],
      lab: {
        title: "Reveal Hidden Whitespace with cat -A",
        steps: [
          "Create a line with trailing tab and spaces: printf 'hello \\t \\n' > ~/ctf-practice/ws.txt",
          "Run cat -A ~/ctf-practice/ws.txt and observe ^I for tab and $ for newline.",
        ],
        expectedOutcome: "cat -A displays hello ^I $ clearly.",
      },
      check: {
        question:
          "Which command displays tabs as ^I and line endings as $ to reveal whitespace steganography?",
        options: ["ls -l", "cat -A", "head -n 1", "wc -l"],
        correctIndex: 1,
        explanation:
          "cat -A (equivalent to -vET) prints non-printing characters, tabs (^I), and end-of-line markers ($).",
      },
    },
    {
      slug: "steganography-triage-workflow",
      title: "Systematic Steganography Triage",
      summary:
        "Follow an ordered checklist from quick metadata/EOF checks to bit-plane and frequency analysis.",
      minutes: 12,
      objectives: [
        "Apply a fast-to-deep steganography triage order",
        "Avoid wasting time on brute-force tools before checking basic structure",
      ],
      sections: [
        {
          heading: "Ordered Triage Saves Time",
          paragraphs: [
            "Start with fast, deterministic checks before attempting brute-force or complex transforms: (1) file & size, (2) exiftool metadata, (3) strings, (4) binwalk/EOF trailing data, (5) format structure (pngcheck), (6) channel/LSB/spectrogram analysis.",
          ],
        },
      ],
      lab: {
        title: "Run a Complete Local Triage",
        steps: [
          "Pick ~/ctf-practice/blob.bin and run file, ls -la, strings, and xxd -l 32 in sequence.",
          "Record each output in your practice notes.",
        ],
        expectedOutcome:
          "Habitual fast-to-deep triage workflow ready for forensics and CTF labs.",
      },
      check: {
        question:
          "Which check should come FIRST when triaging an unknown steganography file?",
        options: [
          "Running a 10-hour password dictionary attack",
          "Checking true file type (file), metadata (exiftool), and readable strings",
          "Re-encoding the image as a low-quality JPEG",
          "Deleting the file header",
        ],
        correctIndex: 1,
        explanation:
          "Fast structural checks (file, exiftool, strings) catch most clues immediately without destroying data.",
      },
    },
  ],
};
