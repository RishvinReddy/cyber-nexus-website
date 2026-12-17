import type { LearningModulePath } from "@/content/learning-modules/types";

export const yourFirstCtf: LearningModulePath = {
  slug: "your-first-ctf",
  title: "Your First CTF",
  level: "beginner",
  category: "Cyber Foundations",
  summary:
    "Understand challenge formats, follow competition rules, and solve your first flag in a controlled lab.",
  description:
    "A practical introduction to Capture The Flag (CTF) competitions. Learn how jeopardy-style challenges are structured, how to read challenge prompts methodically, how to decode common flag encodings, and how to document solutions ethically in authorized sandboxes.",
  prerequisites: [
    "Basic familiarity with opening a terminal or command prompt",
    "Ability to inspect text files and use a web browser",
  ],
  outcomes: [
    "Distinguish jeopardy-style and attack-defense CTF formats",
    "Follow authorized scope, fair-play, and responsible-practice rules",
    "Recognize standard flag formats and decode Base64/Hex/ROT13 encodings",
    "Write concise, reproducible challenge write-ups",
  ],
  labSafety:
    "All exercises apply strictly to local practice files, intentionally vulnerable training labs, or authorized CTF platforms. Never test challenge techniques against unrelated infrastructure.",
  modules: [
    {
      slug: "ctf-orientation",
      title: "CTF Orientation & Ethics",
      description: "How CTF competitions work and the rules that keep practice safe.",
      lessonSlugs: ["what-is-a-ctf", "ctf-rules-and-ethics"],
    },
    {
      slug: "first-solves",
      title: "Solving & Documenting Your First Flags",
      description: "Decoding common representations, inspecting artifacts, and writing write-ups.",
      lessonSlugs: [
        "recognizing-flag-formats",
        "decoding-common-encodings",
        "writing-your-first-writeup",
      ],
    },
  ],
  lessons: [
    {
      slug: "what-is-a-ctf",
      title: "What Is a CTF?",
      summary:
        "Learn how Capture The Flag competitions turn cybersecurity concepts into hands-on puzzles.",
      minutes: 12,
      objectives: [
        "Explain the purpose of Capture The Flag competitions",
        "Contrast Jeopardy-style and Attack-Defense formats",
      ],
      sections: [
        {
          heading: "Learning Security Through Structured Puzzles",
          paragraphs: [
            "A Capture The Flag (CTF) competition is an authorized cybersecurity exercise where participants solve technical challenges to recover a secret string called a flag. Instead of memorizing definitions, you inspect real files, protocols, programs, and web requests to find how a system behaves.",
            "Most beginner and university competitions use the Jeopardy format: challenges are grouped into categories such as Web, Cryptography, Forensics, Reverse Engineering, and Binary Exploitation, with point values reflecting difficulty.",
          ],
          note: "In Attack-Defense CTFs, teams defend their own services while attacking identical services hosted by other teams inside an isolated competition network.",
        },
        {
          heading: "Anatomy of a Challenge",
          paragraphs: [
            "Every Jeopardy challenge provides a title, a short prompt, and either a downloadable artifact (such as a zip archive or binary) or an isolated target address. Reading the prompt carefully often reveals the intended direction and constraints.",
          ],
          code: `Challenge: Warmup Encoded Note
Category:  Foundations (50 pts)
Artifact:  note.txt
Flag Format: CN{...}`,
        },
      ],
      lab: {
        title: "Create a Local CTF Workspace",
        steps: [
          "Open a terminal and create an isolated practice directory: mkdir -p ~/ctf-practice/warmup && cd ~/ctf-practice/warmup",
          "Create a sample flag file: echo 'CN{first_local_workspace}' > flag.txt",
          "Verify its contents with cat flag.txt.",
        ],
        expectedOutcome:
          "You have an organized local workspace directory and confirmed the flag format CN{...}.",
      },
      check: {
        question:
          "Which CTF format organizes independent challenges into categories like Web, Crypto, and Forensics for points?",
        options: [
          "Jeopardy-style CTF",
          "Production Penetration Test",
          "Hardware Burn-in Test",
          "BGP Route Reflection",
        ],
        correctIndex: 0,
        explanation:
          "Jeopardy-style CTFs present standalone challenges grouped by technical category and point value.",
      },
    },
    {
      slug: "ctf-rules-and-ethics",
      title: "CTF Rules, Scope, and Ethics",
      summary:
        "Understand competition boundaries, fair play, and why authorized scope matters.",
      minutes: 10,
      objectives: [
        "Identify prohibited actions on shared CTF infrastructure",
        "Apply the principle of authorized scope outside competitions",
      ],
      sections: [
        {
          heading: "Respecting Competition Infrastructure",
          paragraphs: [
            "Even inside a competition, rules protect the shared scoreboard and other players. Attacking the scoreboard server, sharing flags between teams, or running denial-of-service floods against challenge containers violates competition rules and disrupts learning for everyone.",
            "Always read the event's rules page before launching automated scanners. Many beginner challenges are designed to be solved manually with a browser or a few targeted requests rather than noisy brute-force tools.",
          ],
        },
        {
          heading: "Scope Outside the Lab",
          paragraphs: [
            "Techniques learned in CTFs—such as inspecting HTTP headers, checking source comments, or analyzing binaries—must only be used on systems you own or have explicit written authorization to test. Unauthorized testing on public websites or university networks is unethical and illegal.",
          ],
        },
      ],
      lab: {
        title: "Review an Authorization Checklist",
        steps: [
          "Write down three rules for your local practice folder: (1) Only test local or explicitly authorized targets, (2) Never share active competition flags, (3) Avoid automated brute-force unless explicitly permitted.",
          "Save the checklist as ~/ctf-practice/RULES.md.",
        ],
        expectedOutcome:
          "A clear personal rules checklist that reinforces safe, authorized practice.",
      },
      check: {
        question:
          "Which action is strictly prohibited during a standard Jeopardy CTF?",
        options: [
          "Inspecting a downloaded challenge file locally",
          "Attacking the competition scoreboard or sharing flags with another team",
          "Taking notes on your own solution steps",
          "Reading official protocol documentation",
        ],
        correctIndex: 1,
        explanation:
          "Attacking shared scoring infrastructure or sharing flags violates competition integrity and fair play.",
      },
    },
    {
      slug: "recognizing-flag-formats",
      title: "Recognizing Flag Formats & Clue Trails",
      summary:
        "Spot standard flag wrappers, decode simple prefixes, and avoid rabbit holes.",
      minutes: 12,
      objectives: [
        "Recognize standard CTF flag wrapper patterns",
        "Distinguish real clues from red herrings using methodical checks",
      ],
      sections: [
        {
          heading: "Standard Flag Wrappers",
          paragraphs: [
            "Flags almost always follow a predictable prefix and brace format such as CN{...}, CTF{...}, or picoCTF{...}. Knowing the exact prefix lets you search files, decoded strings, and command output quickly with grep or strings.",
          ],
          code: `# Search a local file or directory for the flag prefix
grep -rn "CN{" ~/ctf-practice/warmup/`,
        },
        {
          heading: "Avoiding Rabbit Holes",
          paragraphs: [
            "When an artifact contains many lines of text, start with the simplest inspection commands—file, strings, head, and grep—before assuming complex cryptography is involved.",
          ],
        },
      ],
      lab: {
        title: "Locate a Flag in Mixed Text",
        steps: [
          "Create a noisy file: printf 'alpha\\nbeta\\nCN{found_with_grep}\\ngamma\\n' > ~/ctf-practice/warmup/mixed.txt",
          "Run grep 'CN{' ~/ctf-practice/warmup/mixed.txt to extract the matching line.",
        ],
        expectedOutcome:
          "grep isolates CN{found_with_grep} immediately from surrounding text.",
      },
      check: {
        question:
          "Why is knowing the competition's flag prefix (such as CN{...}) useful during analysis?",
        options: [
          "It automatically decrypts AES-256 ciphertexts",
          "It lets you search decoded outputs and files quickly for valid flag patterns",
          "It grants administrative access to the scoreboard",
          "It bypasses TLS certificate validation",
        ],
        correctIndex: 1,
        explanation:
          "A known prefix helps you filter large outputs and recognize when a decoding step has succeeded.",
      },
    },
    {
      slug: "decoding-common-encodings",
      title: "Decoding Base64, Hex, and ROT13",
      summary:
        "Recognize and decode the three most common text encodings in beginner challenges.",
      minutes: 15,
      objectives: [
        "Distinguish Base64, hexadecimal, and ROT13 text by their character sets",
        "Decode each representation using standard CLI tools",
      ],
      sections: [
        {
          heading: "Encoding Is Not Encryption",
          paragraphs: [
            "Beginners often confuse encoding with encryption. Encoding (like Base64 or hexadecimal) transforms data into a different alphabet so it can be transported safely—anyone who recognizes the format can reverse it without a secret key.",
            "Hexadecimal uses only 0–9 and a–f (or A–F). Base64 uses A–Z, a–z, 0–9, +, /, and often ends with = or == padding. ROT13 shifts each English letter by 13 positions.",
          ],
          code: `# Base64 decode
echo "Q057YmFzZTY0X2lzX25vdF9lbmNyeXB0aW9ufQ==" | base64 -d

# Hex decode with xxd
echo "434e7b6865785f6465636f6465647d" | xxd -r -p

# ROT13 decode with tr
echo "PA{ebg13_jnezHc}" | tr 'A-Za-z' 'N-ZA-Mn-za-m'`,
        },
      ],
      lab: {
        title: "Decode a Layered Warmup String",
        steps: [
          "Run: echo 'Q057d2FybXVwX2RlY29kZWR9' | base64 -d",
          "Verify the decoded output matches the CN{...} flag format.",
        ],
        expectedOutcome: "The command outputs CN{warmup_decoded}.",
      },
      check: {
        question:
          "Which encoding uses only the characters 0-9 and a-f (or A-F) to represent bytes?",
        options: ["ROT13", "Hexadecimal", "Base64", "Morse code"],
        correctIndex: 1,
        explanation:
          "Hexadecimal represents each byte as two base-16 digits from 0-9 and a-f.",
      },
    },
    {
      slug: "writing-your-first-writeup",
      title: "Documenting Solutions & Write-Ups",
      summary:
        "Turn solved challenges into clear, reproducible engineering notes.",
      minutes: 12,
      objectives: [
        "Structure a concise CTF write-up with goal, steps, and verification",
        "Keep write-ups clean of spoilers during active competitions",
      ],
      sections: [
        {
          heading: "Why Write-Ups Matter",
          paragraphs: [
            "A good write-up records what you observed, why you chose each command or script, and how you verified the result. Writing down your reasoning turns a one-off solve into lasting skill.",
            "Wait until a competition officially ends before publishing write-ups so you do not spoil active challenges for other participants.",
          ],
          code: `# Minimal Write-Up Template
## Challenge: Warmup Encoded Note
- Category: Foundations
- Observation: note.txt contained Base64 text ending in ==
- Command: base64 -d note.txt
- Key Takeaway: Base64 is an encoding, not encryption.`,
        },
      ],
      lab: {
        title: "Author a Local Write-Up",
        steps: [
          "Create ~/ctf-practice/warmup/WRITEUP.md using the template above.",
          "Record the exact command you used in the previous lesson and the lesson learned.",
        ],
        expectedOutcome:
          "A clean markdown write-up documenting your first reproducible solve.",
      },
      check: {
        question:
          "When is the appropriate time to publish a public CTF write-up?",
        options: [
          "Immediately after solving, while the competition is still live",
          "After the competition officially ends",
          "Before downloading the challenge files",
          "Never—write-ups are always prohibited",
        ],
        correctIndex: 1,
        explanation:
          "Publishing write-ups while a competition is active gives away flags; wait until the event concludes.",
      },
    },
  ],
};
