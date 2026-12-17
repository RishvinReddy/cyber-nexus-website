import type { LearningModulePath } from "@/content/learning-modules/types";

export const filesAndHiddenData: LearningModulePath = {
  slug: "files-and-hidden-data",
  title: "Files and Hidden Data",
  level: "beginner",
  category: "Cyber Foundations",
  summary:
    "Inspect file signatures, metadata, archives, and digital artifacts to identify useful evidence.",
  description:
    "Learn why file extensions cannot be trusted blindly. Inspect magic bytes, extract readable strings, examine embedded metadata, and work safely with nested archives in an isolated local directory.",
  prerequisites: [
    "Completion of Your First CTF or basic CLI familiarity",
  ],
  outcomes: [
    "Identify true file types using magic bytes and the file command",
    "Extract human-readable ASCII/UTF-8 strings from binary files",
    "Inspect file metadata and hidden archive entries safely",
  ],
  labSafety:
    "Always inspect unknown archives and binaries in a dedicated scratch directory. Never run untrusted executables directly on your host OS.",
  modules: [
    {
      slug: "file-signatures-and-strings",
      title: "File Signatures & Strings",
      description: "Verifying what a file actually is beyond its filename extension.",
      lessonSlugs: [
        "magic-bytes-and-file-types",
        "extracting-readable-strings",
      ],
    },
    {
      slug: "metadata-and-archives",
      title: "Metadata, Hidden Files & Archives",
      description: "Inspecting embedded metadata, dotfiles, and nested archives.",
      lessonSlugs: [
        "dotfiles-and-hidden-streams",
        "inspecting-file-metadata",
        "navigating-nested-archives",
      ],
    },
  ],
  lessons: [
    {
      slug: "magic-bytes-and-file-types",
      title: "Magic Bytes and True File Types",
      summary:
        "Use file signatures instead of filename extensions to identify what a file actually contains.",
      minutes: 14,
      objectives: [
        "Explain what magic bytes (file headers) are",
        "Identify mismatched extensions using file and xxd",
      ],
      sections: [
        {
          heading: "Extensions Are Just Labels",
          paragraphs: [
            "Renaming secret.zip to secret.jpg does not turn an archive into a photograph. Operating systems and analysis tools inspect the first few bytes of a file—known as magic bytes or the file signature—to determine its real format.",
            "For example, PNG images begin with 89 50 4E 47, PDFs begin with 25 50 44 46 (%PDF), and ZIP archives begin with 50 4B 03 04 (PK).",
          ],
          code: `# Identify actual file type regardless of extension
file mystery.dat

# Inspect the first 32 bytes in hex
xxd -l 32 mystery.dat`,
        },
      ],
      lab: {
        title: "Detect a Renamed File",
        steps: [
          "Create a text file and rename it with a .png extension: echo 'CN{magic_bytes_matter}' > ~/ctf-practice/fake.png",
          "Run file ~/ctf-practice/fake.png and observe that it reports ASCII text, not PNG image data.",
        ],
        expectedOutcome:
          "The file utility reports ASCII text despite the .png extension.",
      },
      check: {
        question:
          "What do the leading bytes 50 4B 03 04 (PK) at offset 0 typically indicate?",
        options: [
          "A PNG image",
          "A ZIP-formatted archive",
          "A plain UTF-8 text document",
          "An ELF executable",
        ],
        correctIndex: 1,
        explanation:
          "PK (50 4B 03 04) is the standard magic-byte signature for ZIP archives (and ZIP-based formats like DOCX).",
      },
    },
    {
      slug: "extracting-readable-strings",
      title: "Extracting Readable Strings",
      summary:
        "Use strings and encoding flags to surface text embedded inside binaries and blobs.",
      minutes: 12,
      objectives: [
        "Extract ASCII strings from binary files",
        "Filter string output for specific patterns",
      ],
      sections: [
        {
          heading: "Finding Text Inside Binary Artifacts",
          paragraphs: [
            "Compiled programs, disk images, and raw data blobs often contain embedded human-readable labels, URLs, or comments. The strings command scans a file for sequences of printable characters (by default 4 or more characters long).",
          ],
          code: `# Print printable strings of length >= 6 and filter
strings -n 6 artifact.bin | grep -i "CN{"`,
          note: "Some Windows binaries store text as UTF-16 little-endian; use strings -e l artifact.bin to capture wide characters.",
        },
      ],
      lab: {
        title: "Search Binary Padding for a Flag",
        steps: [
          "Create a binary blob with embedded text: printf '\\x00\\x01\\x02CN{strings_found_it}\\x00\\xff' > ~/ctf-practice/blob.bin",
          "Run strings ~/ctf-practice/blob.bin to extract the embedded string.",
        ],
        expectedOutcome: "strings prints CN{strings_found_it}.",
      },
      check: {
        question:
          "Which strings flag extracts UTF-16 little-endian text commonly found in Windows binaries?",
        options: ["-n 4", "-e l", "-r", "-a"],
        correctIndex: 1,
        explanation:
          "In GNU strings, -e l selects 16-bit little-endian character encoding.",
      },
    },
    {
      slug: "dotfiles-and-hidden-streams",
      title: "Dotfiles and Hidden Directory Entries",
      summary:
        "Spot hidden files in Unix-like directories and archives before missing key evidence.",
      minutes: 10,
      objectives: [
        "List hidden dotfiles with ls -la",
        "Locate deeply nested hidden files using find",
      ],
      sections: [
        {
          heading: "Why Plain ls Hides Evidence",
          paragraphs: [
            "On Linux and macOS, any filename starting with a dot (.) is hidden from a plain ls listing. Challenge archives frequently place notes or keys inside .hidden directories.",
          ],
          code: `# List all files including hidden entries
ls -la

# Find all files recursively, including dotfiles
find . -maxdepth 4 -ls`,
        },
      ],
      lab: {
        title: "Find a Hidden Dotfile",
        steps: [
          "Create a hidden file: echo 'CN{always_use_ls_la}' > ~/ctf-practice/.secret_note",
          "Run ls ~/ctf-practice (notice it is hidden), then run ls -la ~/ctf-practice.",
        ],
        expectedOutcome:
          "ls -la reveals .secret_note while plain ls omits it.",
      },
      check: {
        question:
          "Which command lists hidden files whose names begin with a dot (.)?",
        options: ["ls -l", "ls -la", "cat *", "pwd -a"],
        correctIndex: 1,
        explanation:
          "The -a flag tells ls to include directory entries whose names begin with a dot.",
      },
    },
    {
      slug: "inspecting-file-metadata",
      title: "Inspecting File Metadata",
      summary:
        "Examine EXIF, PDF, and document metadata fields for author notes and comments.",
      minutes: 14,
      objectives: [
        "Explain what file metadata is and where it lives",
        "Inspect metadata safely using exiftool or pdfinfo",
      ],
      sections: [
        {
          heading: "Information Beyond the Visible Content",
          paragraphs: [
            "Images, PDFs, and office documents carry structured metadata headers alongside their visible pixels or text. Fields like Author, Comment, Software, Description, or GPS coordinates can reveal how a file was created.",
          ],
          code: `# Inspect all metadata tags in an image or PDF
exiftool sample.jpg`,
          note: "Never upload sensitive personal or organizational documents to untrusted online metadata viewers—inspect files locally.",
        },
      ],
      lab: {
        title: "Check Local Document Headers",
        steps: [
          "If exiftool is installed, run exiftool on a local sample image or use strings -n 8 sample.jpg | head -n 20.",
          "Observe header strings such as JFIF, Exif, or software tags.",
        ],
        expectedOutcome:
          "You identify structured header metadata distinct from raw pixel data.",
      },
      check: {
        question:
          "Why should you avoid uploading sensitive files to random online metadata-viewer websites?",
        options: [
          "Online tools cannot read EXIF tags",
          "Uploading exposes potentially private file contents and metadata to third-party servers",
          "Browsers block all JPEG downloads",
          "Local tools delete the original file",
        ],
        correctIndex: 1,
        explanation:
          "Third-party web tools receive and may retain uploaded files; local tools like exiftool keep data on your machine.",
      },
    },
    {
      slug: "navigating-nested-archives",
      title: "Inspecting Nested Archives Safely",
      summary:
        "List archive contents before extracting and handle zip, tar, and gzip formats.",
      minutes: 14,
      objectives: [
        "List archive contents without extracting blind files",
        "Avoid path-traversal and zip-bomb risks when handling unknown archives",
      ],
      sections: [
        {
          heading: "Look Before You Extract",
          paragraphs: [
            "Before extracting an archive, inspect its entry list and uncompressed sizes. Malicious archives can contain thousands of files, huge decompression ratios (zip bombs), or ../ path-traversal filenames.",
          ],
          code: `# List ZIP contents without extracting
unzip -l challenge.zip

# List tar.gz contents without extracting
tar -tzvf archive.tar.gz`,
        },
      ],
      lab: {
        title: "Inspect a Local ZIP Listing",
        steps: [
          "Create a small zip in ~/ctf-practice: zip ~/ctf-practice/sample.zip ~/ctf-practice/blob.bin",
          "Run unzip -l ~/ctf-practice/sample.zip to view filenames and sizes without extracting.",
        ],
        expectedOutcome:
          "unzip -l lists blob.bin, its uncompressed size, and timestamp cleanly.",
      },
      check: {
        question:
          "Why is it good practice to run unzip -l or tar -tzvf before extracting an unfamiliar archive?",
        options: [
          "It automatically cracks ZIP passwords",
          "It lets you inspect filenames and uncompressed sizes before writing files to disk",
          "It converts tar archives into PNG images",
          "It disables file permissions on the host",
        ],
        correctIndex: 1,
        explanation:
          "Listing contents first reveals unexpected paths, hidden dotfiles, or oversized entries before extraction.",
      },
    },
  ],
};
