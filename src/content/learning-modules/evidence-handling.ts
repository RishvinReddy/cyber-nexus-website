import type { LearningModulePath } from "@/content/learning-modules/types";

export const evidenceHandling: LearningModulePath = {
  slug: "evidence-handling",
  title: "Evidence Handling",
  level: "beginner",
  category: "Digital Forensics",
  summary:
    "Preserve evidence integrity, document acquisition, verify forensic images, and examine disk artifacts.",
  description:
    "Sound forensic findings depend on preserving evidence unchanged from first response through analysis. This path covers order of volatility, chain of custody, write blockers, cryptographic hashing, disk imaging formats (raw/E01), partition tables, and read-only filesystem examination.",
  prerequisites: ["Linux System Basics"],
  outcomes: [
    "Apply order of volatility and maintain unbroken chain-of-custody documentation",
    "Verify forensic image integrity with SHA-256 hashes before and after acquisition",
    "Inspect MBR/GPT partition layouts and mount forensic images read-only",
    "Examine deleted entries, unallocated space, and file carving fundamentals",
  ],
  labSafety:
    "Practice all imaging, mounting, and Sleuth Kit exercises on synthetic disk images inside an isolated lab directory.",
  modules: [
    {
      slug: "forensic-principles-and-custody",
      title: "Forensic Principles & Chain of Custody",
      description:
        "Preserve volatile state, document every handoff, and prevent accidental evidence mutation.",
      lessonSlugs: [
        "forensic-integrity-and-repeatability",
        "order-of-volatility",
        "chain-of-custody-logging",
        "write-blockers-hardware-and-software",
        "cryptographic-hash-verification",
      ],
    },
    {
      slug: "acquisition-and-image-formats",
      title: "Disk Acquisition & Image Formats",
      description:
        "Compare raw dd, E01, and AFF4 images and acquire synthetic volumes cleanly.",
      lessonSlugs: [
        "logical-vs-physical-acquisition",
        "raw-dd-and-dc3dd-imaging",
        "expert-witness-e01-and-aff4",
        "handling-sparse-and-bad-sectors",
        "verifying-acquisition-logs",
      ],
    },
    {
      slug: "partitions-and-readonly-mounting",
      title: "Partitions & Read-Only Mounting",
      description:
        "Parse MBR/GPT layouts and mount volumes without modifying timestamps.",
      lessonSlugs: [
        "mbr-vs-gpt-partition-tables",
        "calculating-partition-byte-offsets",
        "loopback-readonly-mounting",
        "filesystem-metadata-and-macb-times",
        "deleted-inodes-and-unallocated-space",
      ],
    },
    {
      slug: "triage-carving-and-capstone",
      title: "Artifact Triage, Carving & Capstone",
      description:
        "Recover fragmented files by magic headers and produce a defensible acquisition report.",
      lessonSlugs: [
        "sleuth-kit-fls-and-icat",
        "file-signatures-and-header-carving",
        "slack-space-and-alternate-streams",
        "avoiding-atime-and-mount-pitfalls",
        "evidence-handling-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "forensic-integrity-and-repeatability",
      title: "Forensic Integrity & Repeatability",
      summary:
        "Work strictly on verified copies so original media remains untouched and findings are reproducible.",
      minutes: 12,
      objectives: [
        "Explain why analysis never runs directly on original evidence media",
        "Document every tool, command, and timestamp for independent repeatability",
      ],
      sections: [
        {
          heading: "Preserve First, Analyze a Copy",
          paragraphs: [
            "Every write to a live or seized disk can overwrite deleted data or shift filesystem timestamps. Investigators capture a verified forensic image, store the original safely, and run all tools against a working copy.",
          ],
          code: `# Golden rule: Original -> Verified Image (hash) -> Working Copy (analyze)`,
        },
      ],
      lab: {
        title: "Create a Working-Copy Workflow",
        steps: [
          "Create a small synthetic 1 MB test file /tmp/evidence.img with dd if=/dev/zero bs=1M count=1.",
          "Copy it to /tmp/work.img and verify both share the same SHA-256 digest before touching work.img.",
        ],
        expectedOutcome: "Original image untouched while working copy is verified.",
      },
      check: {
        question: "Why should forensic tools never run directly against original seized storage?",
        options: [
          "Original disks are too slow",
          "Analysis tools or OS mounts can alter timestamps, journals, or overwrite unallocated space",
          "SHA-256 only works on copies",
          "Original disks cannot be read in Linux",
        ],
        correctIndex: 1,
        explanation:
          "Working on a hash-verified copy protects the original evidence from accidental modification.",
      },
    },
    {
      slug: "order-of-volatility",
      title: "Order of Volatility (RFC 3227)",
      summary:
        "Collect the most ephemeral state (registers, RAM, network sockets) before stable disk storage.",
      minutes: 13,
      objectives: [
        "Rank evidence sources from most volatile (CPU/RAM) to least volatile (disk/backups)",
        "Explain why pulling the power plug destroys memory-only artifacts",
      ],
      sections: [
        {
          heading: "Collect Ephemeral Data Before It Vanishes",
          paragraphs: [
            "RFC 3227 orders collection from fastest-disappearing to most persistent: CPU registers/cache -> RAM & active network connections -> running processes -> temporary filesystems -> local disk -> remote logs & backups.",
          ],
          code: `# Volatile first: RAM & network state -> temporary files -> disk image -> archival media`,
        },
      ],
      lab: {
        title: "Sort Five Evidence Sources by Volatility",
        steps: [
          "Order these 5 items: SSD partition, active TCP socket table, RAM dump, remote syslog archive, /tmp tmpfs.",
          "Justify why RAM and active sockets precede disk imaging.",
        ],
        expectedOutcome: "Accurate RFC 3227 volatility ordering.",
      },
      check: {
        question: "According to RFC 3227, which source should generally be collected FIRST from a live system?",
        options: [
          "Offline backup tapes",
          "Volatile memory (RAM) and active network/process state",
          "Optical archives",
          "BIOS firmware",
        ],
        correctIndex: 1,
        explanation:
          "RAM and live kernel tables vanish on reboot or power loss, so they are collected before disk.",
      },
    },
    {
      slug: "chain-of-custody-logging",
      title: "Chain of Custody Documentation",
      summary:
        "Record who collected, transferred, stored, or accessed every evidence item and when.",
      minutes: 12,
      objectives: [
        "List mandatory fields in a chain-of-custody log (ID, serial, hash, timestamp, handler)",
        "Explain why unexplained custody gaps undermine legal or incident credibility",
      ],
      sections: [
        {
          heading: "Accountability at Every Handoff",
          paragraphs: [
            "A chain-of-custody record proves evidence was neither tampered with nor substituted. Each transfer logs item identifier, hardware serial number, SHA-256 hash, UTC timestamp, releasing person, receiving person, and storage location.",
          ],
          code: `item_id: EV-2026-001 | sha256: <64-hex> | action: acquired_utc 2026-01-10T09:15Z`,
        },
      ],
      lab: {
        title: "Draft a Chain-of-Custody Entry",
        steps: [
          "Write a structured JSON or text custody entry for /tmp/evidence.img with UTC timestamp and SHA-256.",
          "Add a second handoff entry transferring the working copy for analysis.",
        ],
        expectedOutcome: "Complete two-entry custody log in UTC.",
      },
      check: {
        question: "Which timestamp standard should chain-of-custody logs always record?",
        options: ["Local 12-hour time without AM/PM", "UTC (with explicit timezone)", "System uptime seconds", "File inode number"],
        correctIndex: 1,
        explanation:
          "UTC eliminates daylight-saving and multi-timezone ambiguity across systems.",
      },
    },
    {
      slug: "write-blockers-hardware-and-software",
      title: "Hardware & Software Write Blockers",
      summary:
        "Prevent OS auto-mounting and journal replay from writing to source media.",
      minutes: 13,
      objectives: [
        "Distinguish hardware write blockers from OS read-only mount options",
        "Explain why standard 'mount -o ro' on ext4/XFS can still replay a dirty journal without 'noload'",
      ],
      sections: [
        {
          heading: "Blocking Writes Before They Happen",
          paragraphs: [
            "A hardware write blocker sits physically between the source drive and the acquisition workstation, dropping any write commands at the bus level.",
            "In Linux software workflows, blockdev --setro marks a device read-only, and mounting ext4 requires '-o ro,noload' (or norecovery on XFS) so the kernel does not replay dirty journals.",
          ],
          code: `# Linux read-only mount without journal replay:\n# mount -o ro,noload,noexec,nodev /dev/loop0 /mnt/evidence`,
        },
      ],
      lab: {
        title: "Inspect Read-Only Loop Flags",
        steps: [
          "Review 'man mount' or 'mount --help' for the ro, noload, and noexec options.",
          "Document why a hardware write blocker is preferred for physical drives.",
        ],
        expectedOutcome: "Clear grasp of hardware vs. software write-blocking.",
      },
      check: {
        question: "Why add 'noload' alongside 'ro' when mounting an ext4 forensic image?",
        options: [
          "It speeds up compression",
          "It prevents the kernel from replaying the filesystem journal and altering image state",
          "It enables write access",
          "It decrypts LUKS volumes",
        ],
        correctIndex: 1,
        explanation:
          "Without noload, Linux may attempt journal recovery even on a read-only mount.",
      },
    },
    {
      slug: "cryptographic-hash-verification",
      title: "Cryptographic Hash Verification",
      summary:
        "Compute and compare SHA-256 digests to prove bit-for-bit image fidelity.",
      minutes: 12,
      objectives: [
        "Generate SHA-256 checksums with sha256sum and verify with sha256sum -c",
        "Explain why MD5 alone is no longer sufficient as sole integrity proof",
      ],
      sections: [
        {
          heading: "Bit-for-Bit Proof",
          paragraphs: [
            "If even one bit flips during imaging or transfer, SHA-256 changes completely. Save sha256sum output to a .sha256 manifest right after acquisition and re-verify with sha256sum -c before starting analysis.",
          ],
          code: `sha256sum /tmp/evidence.img > /tmp/evidence.img.sha256\nsha256sum -c /tmp/evidence.img.sha256`,
        },
      ],
      lab: {
        title: "Verify a Checksum Manifest",
        steps: [
          "Run sha256sum /tmp/evidence.img > /tmp/evidence.img.sha256 (or shasum -a 256 on macOS).",
          "Verify with -c and confirm it reports OK.",
        ],
        expectedOutcome: "Verified SHA-256 manifest.",
      },
      check: {
        question: "What does 'sha256sum -c manifest.sha256' verify?",
        options: [
          "That the file is a valid ZIP",
          "That the current file bytes match the recorded SHA-256 digest bit for bit",
          "That the file is encrypted",
          "That the disk has no partitions",
        ],
        correctIndex: 1,
        explanation:
          "-c recomputes the digest and compares it to the stored manifest.",
      },
    },
    {
      slug: "logical-vs-physical-acquisition",
      title: "Logical vs. Physical Acquisition",
      summary:
        "Know when to capture a whole physical drive versus a single mounted partition or file collection.",
      minutes: 13,
      objectives: [
        "Contrast physical disk images (including MBR/GPT + unallocated) with logical volume images",
        "Explain when targeted logical triage is appropriate on massive cloud/enterprise hosts",
      ],
      sections: [
        {
          heading: "Scope of Capture",
          paragraphs: [
            "A physical acquisition captures every sector from LBA 0 to the end, preserving partition tables, unallocated space, and slack space. A logical acquisition captures a single filesystem or targeted artifacts (event logs, registry hives) when full multi-terabyte imaging is impractical.",
          ],
          code: `# Physical: /dev/sdb (includes partition table + unallocated)\n# Logical:  /dev/sdb1 (single partition) or targeted artifact bundle`,
        },
      ],
      lab: {
        title: "Compare Acquisition Scopes",
        steps: [
          "List two artifacts present in a physical image that are missing from a file-copy archive (tar/zip).",
          "Describe one scenario where targeted logical collection is preferred.",
        ],
        expectedOutcome: "Clear criteria for physical vs. logical acquisition.",
      },
      check: {
        question: "Which acquisition type preserves partition tables and unallocated disk space between partitions?",
        options: ["File-level tar archive", "Physical disk image", "Logical folder copy", "Browser history export"],
        correctIndex: 1,
        explanation:
          "Physical sector-by-sector imaging captures the entire raw disk layout including unallocated regions.",
      },
    },
    {
      slug: "raw-dd-and-dc3dd-imaging",
      title: "Raw Imaging with dd & dc3dd",
      summary:
        "Understand sector-level raw imaging, block sizes, and inline hashing.",
      minutes: 13,
      objectives: [
        "Read dd parameters (if=, of=, bs=, conv=noerror,sync)",
        "Explain why forensic variants like dc3dd add inline hashing and audit logs",
      ],
      sections: [
        {
          heading: "Sector-Exact Raw Images",
          paragraphs: [
            "Plain dd copies raw bytes without metadata or built-in hashing, whereas dc3dd/dcfldd compute SHA-256 hashes on the fly, log bad sectors, and split output files cleanly.",
          ],
          code: `# Example synthetic raw image creation:\ndd if=/dev/zero of=/tmp/disk.raw bs=512 count=2048 status=progress`,
        },
      ],
      lab: {
        title: "Create a 1 MiB Synthetic Raw Image",
        steps: [
          "Run dd if=/dev/zero of=/tmp/disk.raw bs=512 count=2048.",
          "Verify its exact byte size is 1,048,576 bytes.",
        ],
        expectedOutcome: "Exact 2048-sector raw image created.",
      },
      check: {
        question: "Why do forensic examiners prefer dc3dd or ewfacquire over plain dd?",
        options: [
          "Plain dd compresses files",
          "Forensic imagers provide inline hashing, progress/error logging, and integrity metadata",
          "Plain dd cannot read 512-byte sectors",
          "dc3dd skips bad sectors silently without padding",
        ],
        correctIndex: 1,
        explanation:
          "Forensic acquisition tools hash during read and produce verifiable audit logs.",
      },
    },
    {
      slug: "expert-witness-e01-and-aff4",
      title: "Forensic Containers: E01 & AFF4",
      summary:
        "Understand compressed, self-verifying forensic image formats with embedded case metadata.",
      minutes: 12,
      objectives: [
        "Compare raw (.dd/.raw) images with Expert Witness (E01) and AFF4 containers",
        "Explain how chunked CRCs and embedded hashes detect corruption inside E01/AFF4",
      ],
      sections: [
        {
          heading: "Containers With Built-In Verification",
          paragraphs: [
            "Unlike raw files, E01 and AFF4 store compression, case/examiner metadata, per-chunk CRCs, and whole-image hashes inside the container itself, saving disk space while preserving verifiable sector fidelity.",
          ],
          code: `# Raw (.dd): uncompressed exact byte stream\n# E01 / AFF4: compressed chunks + CRCs + case metadata + embedded hash`,
        },
      ],
      lab: {
        title: "Compare Container Trade-Offs",
        steps: [
          "List one advantage of raw (.dd) images (universal tool compatibility, direct offset math).",
          "List two advantages of E01/AFF4 (compression and embedded metadata/checksums).",
        ],
        expectedOutcome: "Balanced comparison of raw vs. E01/AFF4.",
      },
      check: {
        question: "What advantage do E01 and AFF4 have over plain raw (.dd) files?",
        options: [
          "They automatically decrypt BitLocker",
          "They support compression, embedded case metadata, and built-in chunk/image integrity checks",
          "They only store deleted files",
          "They modify timestamps to save space",
        ],
        correctIndex: 1,
        explanation:
          "E01 and AFF4 wrap raw sectors with compression, metadata, and integrity checksums.",
      },
    },
    {
      slug: "handling-sparse-and-bad-sectors",
      title: "Handling Bad Sectors & Alignment",
      summary:
        "Preserve sector offsets when failing drives return read errors.",
      minutes: 12,
      objectives: [
        "Explain why unreadable sectors must be zero-padded rather than skipped",
        "Understand conv=noerror,sync in dd and ddrescue two-pass recovery",
      ],
      sections: [
        {
          heading: "Never Shift Sector Offsets",
          paragraphs: [
            "If sector 500 fails to read and an imager simply skips it, every subsequent sector shifts by 512 bytes, corrupting partition offsets and filesystem structures. Padding unreadable sectors with zeros preserves exact LBA alignment.",
          ],
          code: `# Preserve alignment on read errors: pad unreadable sectors with zeros`,
        },
      ],
      lab: {
        title: "Trace Offset Shift Impact",
        steps: [
          "Calculate how skipping 1 bad 512-byte sector shifts an ext4 superblock at byte 1024.",
          "Explain why zero-padding preserves filesystem parsing.",
        ],
        expectedOutcome: "Clear understanding of sector-offset preservation.",
      },
      check: {
        question: "Why must unreadable sectors be padded with zeros rather than omitted during imaging?",
        options: [
          "Zeros compress better",
          "Omitting sectors shifts all subsequent byte offsets and breaks partition/filesystem alignment",
          "Linux requires odd file sizes",
          "Padding repairs the physical platter",
        ],
        correctIndex: 1,
        explanation:
          "Every filesystem structure relies on exact sector offsets from the start of the volume.",
      },
    },
    {
      slug: "verifying-acquisition-logs",
      title: "Auditing Acquisition Logs",
      summary:
        "Review tool output for sector counts, read errors, and matching acquisition/verification hashes.",
      minutes: 11,
      objectives: [
        "Confirm expected disk sector count matches imaged sector count",
        "Verify acquisition hash == post-copy verification hash",
      ],
      sections: [
        {
          heading: "Trust, Then Verify",
          paragraphs: [
            "An acquisition is incomplete until the verification log confirms zero unexpected truncation and identical source-to-image hashes.",
          ],
          code: `# Check: Sectors Expected == Sectors Acquired AND Source Hash == Image Hash`,
        },
      ],
      lab: {
        title: "Validate a Sample Acquisition Summary",
        steps: [
          "Check sector count * 512 against total byte size of /tmp/disk.raw.",
          "Verify its SHA-256 matches across two consecutive reads.",
        ],
        expectedOutcome: "Verified sector count and hash consistency.",
      },
      check: {
        question: "What confirms an acquisition completed without silent truncation?",
        options: [
          "The filename ends in .img",
          "Imaged sector/byte count matches the source device and the verification hash matches",
          "The file opens in a text editor",
          "The timestamp is recent",
        ],
        correctIndex: 1,
        explanation:
          "Matching sector counts and cryptographic hashes confirm complete, faithful capture.",
      },
    },
    {
      slug: "mbr-vs-gpt-partition-tables",
      title: "MBR vs. GPT Partition Tables",
      summary:
        "Read Master Boot Record and GUID Partition Table structures to locate filesystems.",
      minutes: 14,
      objectives: [
        "Recognize the 512-byte MBR layout (4 primary entries + 0x55AA signature)",
        "Recognize GPT protective MBR, primary header at LBA 1, and backup header at disk end",
      ],
      sections: [
        {
          heading: "Finding Where Volumes Start",
          paragraphs: [
            "A raw disk image is not a single filesystem—it starts with a partition table. Legacy MBR stores up to 4 primary partition entries at bytes 446–509 ending with 0x55AA. Modern GPT uses LBA 1 for its header and supports 128+ partitions with CRC32 checksums.",
          ],
          code: `# mmls /tmp/disk.img   (Sleuth Kit partition listing)\n# parted /tmp/disk.img unit B print`,
        },
      ],
      lab: {
        title: "Inspect MBR Signature Bytes",
        steps: [
          "Check how the last two bytes of sector 0 (offset 510–511) hold 0x55 0xAA in MBR/protective MBR.",
          "Use Python to inspect offsets 446–512 of a sample MBR sector.",
        ],
        expectedOutcome: "Familiarity with MBR/GPT layout.",
      },
      check: {
        question: "Which two-byte signature appears at bytes 510–511 of a valid MBR sector?",
        options: ["0x4D 0x5A", "0x55 0xAA", "0x89 0x50", "0x7F 0x45"],
        correctIndex: 1,
        explanation: "0x55 0xAA is the standard boot/MBR signature at the end of sector 0.",
      },
    },
    {
      slug: "calculating-partition-byte-offsets",
      title: "Calculating Partition Byte Offsets",
      summary:
        "Convert starting LBA sector numbers into byte offsets for mounting and Sleuth Kit tools.",
      minutes: 13,
      objectives: [
        "Compute byte_offset = start_sector * sector_size (typically 512 or 4096)",
        "Pass -o offset to mount or Sleuth Kit tools like fls",
      ],
      sections: [
        {
          heading: "Offset Math",
          paragraphs: [
            "If partition 1 starts at sector 2048 with 512-byte sectors, its byte offset is 2048 * 512 = 1,048,576 bytes. Passing -o 2048 (sector offset for fls) or offset=1048576 (byte offset for mount -o loop,ro,offset=...) targets that partition directly.",
          ],
          code: `start_sector = 2048\nsector_size = 512\nprint("Byte offset:", start_sector * sector_size)`,
        },
      ],
      lab: {
        title: "Compute Offsets for Multi-Partition Layouts",
        steps: [
          "Calculate byte offsets for start sectors 2048 and 1050624 at 512 bytes/sector.",
          "Verify what changes if a modern drive uses 4096-byte logical sectors.",
        ],
        expectedOutcome: "Accurate sector-to-byte offset conversion.",
      },
      check: {
        question: "What is the byte offset of a partition starting at sector 2048 with 512-byte sectors?",
        options: ["2048 bytes", "4096 bytes", "1,048,576 bytes", "524,288 bytes"],
        correctIndex: 2,
        explanation: "2048 * 512 = 1,048,576 bytes (1 MiB).",
      },
    },
    {
      slug: "loopback-readonly-mounting",
      title: "Read-Only Loopback Mounting",
      summary:
        "Attach a disk image partition safely on Linux without altering a single byte.",
      minutes: 12,
      objectives: [
        "Use losetup --read-only --partscan or mount -o ro,loop,offset=...",
        "Verify image hash remains identical after unmounting",
      ],
      sections: [
        {
          heading: "Safe Read-Only Inspection",
          paragraphs: [
            "Combining -o ro,noload,noexec,nodev,nosuid prevents both accidental writes and accidental execution of binaries from an untrusted image.",
          ],
          code: `# mount -o ro,loop,noload,noexec,nodev,offset=1048576 disk.raw /mnt/ev`,
        },
      ],
      lab: {
        title: "Review Safe Mount Flags",
        steps: [
          "Explain the purpose of each flag in: ro,loop,noload,noexec,nodev,nosuid.",
          "Confirm why unmounting and re-hashing verifies zero mutation.",
        ],
        expectedOutcome: "Safe mount flag checklist.",
      },
      check: {
        question: "Why include 'noexec' when mounting a forensic disk image?",
        options: [
          "To speed up file listing",
          "To prevent binaries inside the evidence image from being executed on the analyst workstation",
          "To enable compression",
          "To hide deleted files",
        ],
        correctIndex: 1,
        explanation:
          "noexec blocks executing untrusted binaries stored inside the mounted evidence.",
      },
    },
    {
      slug: "filesystem-metadata-and-macb-times",
      title: "Filesystem Metadata & MACB Timestamps",
      summary:
        "Interpret Modified, Accessed, Created/Changed, and Born timestamps across NTFS and ext4.",
      minutes: 14,
      objectives: [
        "Distinguish M (content modified), A (accessed), C (metadata/MFT changed), and B (birth/created)",
        "Recognize why 'timestomping' can alter user-facing $STANDARD_INFORMATION while $FILE_NAME lags",
      ],
      sections: [
        {
          heading: "Reading Timelines Carefully",
          paragraphs: [
            "In Linux ext4, 'ctime' means inode/metadata change time (not creation time—'crtime'/'Birth' is creation). In Windows NTFS, $STANDARD_INFORMATION timestamps can be modified by user-mode APIs, whereas $FILE_NAME timestamps are updated only by the kernel.",
          ],
          code: `stat /etc/hosts  # Observe Access, Modify, Change, Birth`,
        },
      ],
      lab: {
        title: "Inspect MACB Timestamps with stat",
        steps: [
          "Run stat /tmp/evidence.img and observe Access, Modify, Change, and Birth fields.",
          "Touch a temporary copy and note which timestamps update.",
        ],
        expectedOutcome: "Clear distinction between mtime, atime, ctime, and birth time.",
      },
      check: {
        question: "On Linux filesystems, what does 'ctime' represent?",
        options: [
          "File creation time",
          "Inode/metadata status change time (e.g., chmod, chown, rename)",
          "CPU time",
          "Compression time",
        ],
        correctIndex: 1,
        explanation:
          "In POSIX/Linux, ctime tracks metadata changes; Birth/crtime tracks creation.",
      },
    },
    {
      slug: "deleted-inodes-and-unallocated-space",
      title: "Deleted Entries & Unallocated Space",
      summary:
        "Understand why deleting a file unlinks metadata rather than immediately zeroing data blocks.",
      minutes: 13,
      objectives: [
        "Explain what happens to directory entries, inodes/MFT records, and data clusters on delete",
        "Know why TRIM on SSDs changes recovery expectations compared to HDDs",
      ],
      sections: [
        {
          heading: "Unlinked != Erased (Until Overwritten or TRIMmed)",
          paragraphs: [
            "Deleting a file marks its directory entry/inode or MFT record as free and returns its blocks to the unallocated pool. Until new writes or SSD TRIM commands overwrite those blocks, the file's content remains recoverable.",
          ],
          code: `# Deleted entries appear with (*) in Sleuth Kit fls output`,
        },
      ],
      lab: {
        title: "Compare HDD vs. SSD Deletion Behavior",
        steps: [
          "Summarize the difference between unlinking on HDDs and TRIM/garbage collection on SSDs.",
          "Explain why fast acquisition matters on live SSD-backed hosts.",
        ],
        expectedOutcome: "Realistic expectations for deleted-file recovery.",
      },
      check: {
        question: "Why is deleted-file recovery often harder on modern SSDs than on traditional HDDs?",
        options: [
          "SSDs do not use filesystems",
          "OS TRIM commands allow SSD controllers to erase unallocated blocks in the background",
          "SSDs store files in RAM only",
          "SSDs use 128-byte sectors",
        ],
        correctIndex: 1,
        explanation:
          "TRIM notifies the SSD controller that deleted blocks are no longer in use, leading to physical erasure.",
      },
    },
    {
      slug: "sleuth-kit-fls-and-icat",
      title: "The Sleuth Kit: fls, istat & icat",
      summary:
        "List deleted files and extract file contents by inode/MFT number without mounting.",
      minutes: 14,
      objectives: [
        "Use mmls to inspect partitions, fls to list files/deleted entries, and icat to extract by inode",
        "Understand why parsing an image without mounting avoids OS filesystem side effects",
      ],
      sections: [
        {
          heading: "User-Space Image Parsing",
          paragraphs: [
            "The Sleuth Kit (TSK) reads raw or E01 images directly in user space without asking the OS kernel to mount anything. fls -r -p -o <offset> lists active and deleted paths alongside their inode/MFT IDs, and icat extracts exact file bytes.",
          ],
          code: `# mmls disk.raw\n# fls -r -p -o 2048 disk.raw\n# icat -o 2048 disk.raw 12 > recovered.bin`,
        },
      ],
      lab: {
        title: "Map TSK Commands to Investigation Tasks",
        steps: [
          "Match mmls, fsstat, fls, istat, and icat to their exact roles.",
          "Explain why icat works on unmounted images.",
        ],
        expectedOutcome: "Fluent command reference for TSK user-space analysis.",
      },
      check: {
        question: "Which Sleuth Kit tool extracts the raw data of a file given its inode or MFT entry number?",
        options: ["mmls", "fls", "icat", "blkls"],
        correctIndex: 2,
        explanation: "icat outputs the contents of a file referenced by its metadata address.",
      },
    },
    {
      slug: "file-signatures-and-header-carving",
      title: "File Signatures & Header/Footer Carving",
      summary:
        "Recover intact files from unallocated space using magic headers and footers.",
      minutes: 14,
      objectives: [
        "Recognize PNG, JPEG, PDF, and ZIP magic headers and footers",
        "Understand why fragmented files cannot be recovered by simple contiguous carving",
      ],
      sections: [
        {
          heading: "Carving Without Filesystem Metadata",
          paragraphs: [
            "When directory metadata is gone, carving scans unallocated bytes for known headers (e.g., FF D8 FF for JPEG, 25 50 44 46 for %PDF) and extracts up to a matching footer (FF D9 or %%EOF).",
          ],
          code: `SIGNATURES = {\n    "png": (b"\\x89PNG\\r\\n\\x1a\\n", b"IEND\\xaeB\\x60\\x82"),\n    "jpg": (b"\\xff\\xd8\\xff", b"\\xff\\xd9"),\n}`,
        },
      ],
      lab: {
        title: "Carve an Embedded PNG in Python",
        steps: [
          "Embed a tiny PNG header+footer inside random padding bytes in Python.",
          "Write a 6-line script using .find(header) and .find(footer, start) to carve it out.",
        ],
        expectedOutcome: "Working Python magic-byte carver on contiguous data.",
      },
      check: {
        question: "When does simple header-to-footer file carving fail?",
        options: [
          "When the file is larger than 1 KB",
          "When the file's clusters were fragmented across non-contiguous disk regions",
          "When the filename had spaces",
          "When SHA-256 is enabled",
        ],
        correctIndex: 1,
        explanation:
          "Header-to-footer carving assumes contiguous bytes and fails if clusters are fragmented.",
      },
    },
    {
      slug: "slack-space-and-alternate-streams",
      title: "Slack Space & NTFS Alternate Data Streams",
      summary:
        "Understand file slack within fixed clusters and hidden NTFS ADS forks.",
      minutes: 13,
      objectives: [
        "Explain RAM slack vs. residual file slack inside a 4096-byte cluster",
        "Identify NTFS Alternate Data Streams (file.txt:stream) such as Zone.Identifier",
      ],
      sections: [
        {
          heading: "Sub-Cluster and Multi-Stream Artifacts",
          paragraphs: [
            "Filesystems allocate space in fixed clusters (commonly 4096 bytes). A 100-byte file still consumes a 4096-byte cluster, leaving 3996 bytes of residual slack that may hold remnants of prior deleted files.",
            "On NTFS, Alternate Data Streams (ADS) attach extra named data streams to a file—most famously Zone.Identifier, which records where a browser downloaded a file.",
          ],
          code: `# PowerShell ADS inspection:\n# Get-Item -Path .\\sample.exe -Stream *`,
        },
      ],
      lab: {
        title: "Calculate Cluster Slack",
        steps: [
          "Compute how many bytes of slack remain for a 5,000-byte file on a 4,096-byte cluster volume.",
          "Note what metadata Zone.Identifier stores on downloaded Windows files.",
        ],
        expectedOutcome: "Accurate cluster-slack calculation (3,192 bytes) and ADS awareness.",
      },
      check: {
        question: "What does the Zone.Identifier Alternate Data Stream commonly record on Windows?",
        options: [
          "User passwords",
          "The security zone and download URL/referrer of a file downloaded from the internet",
          "CPU temperature",
          "Linux inode numbers",
        ],
        correctIndex: 1,
        explanation:
          "Browsers write Zone.Identifier ADS metadata marking downloaded files with origin zone and source URL.",
      },
    },
    {
      slug: "avoiding-atime-and-mount-pitfalls",
      title: "Avoiding Analysis Contamination",
      summary:
        "Prevent host OS indexing, thumbnailers, and antivirus from altering working images.",
      minutes: 11,
      objectives: [
        "Configure read-only mounts with noatime and disable desktop thumbnailing on evidence paths",
        "Keep analysis in an isolated lab VM separate from personal host files",
      ],
      sections: [
        {
          heading: "Clean Lab Hygiene",
          paragraphs: [
            "Desktop file managers automatically generate thumbnails and Spotlight/search indexes when folders open. Always mount evidence read-only inside an isolated lab environment.",
          ],
          code: `# Keep evidence in /mnt/ev (ro,noatime,noload,noexec)`,
        },
      ],
      lab: {
        title: "Create an Analyst Lab Checklist",
        steps: [
          "List 3 host-OS behaviors that can contaminate mounted media if not read-only.",
          "Verify your mount options prevent all writes.",
        ],
        expectedOutcome: "Contamination-free forensic workflow.",
      },
      check: {
        question: "Why analyze untrusted forensic disk images inside an isolated lab environment?",
        options: [
          "To make sha256sum run faster",
          "To prevent host OS indexers from touching evidence and isolate any malicious files",
          "Because raw images only work in VMs",
          "To bypass GPT headers",
        ],
        correctIndex: 1,
        explanation:
          "Isolation protects both evidence integrity and the analyst's primary workstation.",
      },
    },
    {
      slug: "evidence-handling-capstone",
      title: "Forensic Acquisition & Triage Report Capstone",
      summary:
        "Combine custody logging, SHA-256 verification, offset calculation, and carving into a mini case report.",
      minutes: 16,
      objectives: [
        "Produce a complete acquisition + verification record with UTC timestamps and SHA-256",
        "Document partition offsets and carved artifact hashes cleanly",
      ],
      sections: [
        {
          heading: "Defensible Documentation",
          paragraphs: [
            "A technical finding is only as strong as its documentation. Every report pairs the tool command, exact byte offset or inode, and SHA-256 hash of both the source image and any extracted artifact.",
          ],
          code: `# Report fields: Case ID | Source Hash | Offset/Inode | Tool & Version | Extracted Artifact Hash`,
        },
      ],
      lab: {
        title: "Assemble a Mini Forensic Case Note",
        steps: [
          "Hash /tmp/evidence.img, document a simulated partition offset, and record a carved sample's SHA-256.",
          "Verify all timestamps are recorded in UTC.",
        ],
        expectedOutcome: "Complete, reproducible forensic evidence note.",
      },
      check: {
        question: "Which two items should accompany every extracted forensic artifact in a case report?",
        options: [
          "A guess of the author's name and local time",
          "Its source location (offset/inode/path) and its cryptographic hash (SHA-256)",
          "Only its file extension",
          "A screenshot without hashes",
        ],
        correctIndex: 1,
        explanation:
          "Provenance (where it came from) and cryptographic hash (exact integrity) make findings verifiable.",
      },
    },
  ],
};
