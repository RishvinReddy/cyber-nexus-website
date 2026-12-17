import type { LearningModulePath } from "@/content/learning-modules/types";

export const packetCaptures: LearningModulePath = {
  slug: "packet-captures",
  title: "Packet Captures",
  level: "beginner",
  category: "Networking",
  summary:
    "Investigate real network traffic safely using Wireshark, tshark, and tcpdump—from PCAP structure and display filters to protocol forensics and timeline reconstruction.",
  description:
    "A hands-on network traffic analysis path teaching how to inspect packet captures, isolate protocol conversations, and document evidence-backed investigative findings.",
  prerequisites: [
    "Basic networking concepts (IP addresses, ports, TCP/UDP, DNS) — Network Basics is recommended",
    "Wireshark or tshark/tcpdump installed in a local or virtual lab environment",
    "Sanitized sample PCAP files or locally generated loopback/lab traffic",
  ],
  outcomes: [
    "Distinguish PCAP and PCAPNG formats and capture safely on authorized interfaces",
    "Apply BPF capture filters and Wireshark display filters with precision",
    "Reconstruct DNS, TCP, HTTP, TLS, DHCP, ARP, and ICMP conversations",
    "Produce a timeline-driven, hash-verified PCAP investigation report",
  ],
  labSafety:
    "Only capture or inspect traffic on networks you own or have explicit written authorization to analyze, or use supplied sanitized lab PCAPs. Never intercept third-party communications or expose real credentials found in captures.",
  modules: [
    {
      slug: "packet-analysis-foundations",
      title: "Packet Analysis Foundations",
      description:
        "Understand what packet captures record, how protocol layers nest inside frames, and how PCAP/PCAPNG files work.",
      lessonSlugs: [
        "what-is-packet-analysis",
        "frames-packets-and-protocol-layers",
        "pcap-and-pcapng-file-formats",
        "capture-interfaces-and-traffic-sources",
      ],
    },
    {
      slug: "wireshark-essentials",
      title: "Wireshark Essentials",
      description:
        "Navigate Wireshark panes, contrast capture vs. display filters, and use statistics and stream reconstruction.",
      lessonSlugs: [
        "navigating-the-wireshark-interface",
        "capture-filters-and-display-filters",
        "protocol-hierarchy-and-conversations",
        "endpoints-statistics-and-following-streams",
      ],
    },
    {
      slug: "protocol-investigation",
      title: "Protocol Investigation",
      description:
        "Analyze DNS queries, TCP handshakes, HTTP/HTTPS metadata, and local control protocols (DHCP, ARP, ICMP).",
      lessonSlugs: [
        "analysing-dns-traffic",
        "understanding-tcp-handshakes-and-connections",
        "investigating-http-and-https-traffic",
        "analysing-dhcp-arp-and-icmp",
      ],
    },
    {
      slug: "network-forensic-investigation",
      title: "Network Forensic Investigation",
      description:
        "Detect unusual traffic patterns, build accurate timelines, preserve evidence integrity, and complete a PCAP capstone.",
      lessonSlugs: [
        "identifying-unusual-communication-patterns",
        "reconstructing-network-activity-and-timelines",
        "evidence-documentation-and-investigation-reporting",
        "practical-pcap-investigation-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "what-is-packet-analysis",
      title: "What Is Packet Analysis?",
      summary:
        "Understand why full-packet captures provide ground-truth evidence for troubleshooting and security investigations.",
      minutes: 15,
      objectives: [
        "Define packet analysis and distinguish full-packet capture from flow logs",
        "Identify legitimate defensive and troubleshooting use cases",
        "Apply authorized-use and sensitive-data handling principles",
      ],
      sections: [
        {
          heading: "Ground truth on the wire",
          paragraphs: [
            "Application logs only record what software developers chose to log. Packet analysis captures the actual frames transmitted across a network interface, revealing exact timestamps, headers, flags, and unencrypted payloads.",
            "Engineers rely on packet captures to diagnose dropped connections, verify TLS deployments, and investigate anomalous host behavior.",
          ],
        },
        {
          heading: "Privacy, authorization, and sensitivity",
          paragraphs: [
            "Because packet captures can contain session cookies, cleartext queries, or internal hostnames, treat every capture file as sensitive evidence. Only capture on authorized interfaces and sanitize captures before sharing.",
          ],
          note: "Always verify written authorization before capturing traffic on shared or institutional networks.",
        },
      ],
      lab: {
        title: "Verify CLI packet tools in your lab",
        steps: [
          "Open a terminal and check whether `tshark` or `tcpdump` is installed (`tshark --version` or `tcpdump --version`).",
          "Create an isolated `pcap-lab` directory for storing sanitized sample captures.",
        ],
        expectedOutcome:
          "Your terminal confirms available capture/inspection tools and a dedicated lab folder exists.",
      },
      check: {
        question: "Why do investigators use full-packet captures alongside application logs?",
        options: [
          "Packet captures replace the need for firewalls",
          "Packet captures record exact wire-level headers, timing, and payloads that logs may omit",
          "Application logs cannot record timestamps",
          "Packet captures automatically decrypt all TLS traffic",
        ],
        correctIndex: 1,
        explanation:
          "Full-packet captures preserve exact protocol headers, flags, timing, and payloads as transmitted on the network.",
      },
    },
    {
      slug: "frames-packets-and-protocol-layers",
      title: "Frames, Packets and Protocol Layers",
      summary:
        "Inspect how Ethernet frames encapsulate IP packets, TCP/UDP segments, and application payloads.",
      minutes: 16,
      objectives: [
        "Distinguish Ethernet frames, IP packets, and TCP/UDP segments",
        "Locate source/destination MAC, IP, and port fields in a decoded packet",
        "Understand how Wireshark dissects nested headers",
      ],
      sections: [
        {
          heading: "Nested protocol headers",
          paragraphs: [
            "When a host sends a DNS query, the payload is wrapped in a UDP datagram (ports), inside an IPv4/IPv6 packet (IP addresses), inside an Ethernet frame (MAC addresses).",
            "Wireshark's packet-details tree mirrors this exact encapsulation from top (Frame) to bottom (Application payload).",
          ],
          code: `Frame 12: 74 bytes on wire\n├─ Ethernet II: Src aa:bb:cc:11:22:33 -> Dst ff:ee:dd:44:55:66\n├─ Internet Protocol Version 4: Src 10.0.0.25 -> Dst 10.0.0.10\n├─ User Datagram Protocol: Src Port 51422 -> Dst Port 53\n└─ Domain Name System (query): Standard query A portal.example.internal`,
        },
      ],
      lab: {
        title: "Trace protocol layers in a sample capture",
        steps: [
          "Capture 5 loopback packets locally (`tcpdump -i lo0 -c 5 -w lab.pcap` on macOS or `-i lo` on Linux) while running `ping -c 2 127.0.0.1`.",
          "Inspect the summary with `tshark -r lab.pcap -V` (or open in Wireshark) and identify Link, Network, and Transport/ICMP layers.",
        ],
        expectedOutcome:
          "You can point to each nested header layer inside a captured frame.",
      },
      check: {
        question: "Which layer inside a captured frame contains the source and destination IPv4 addresses?",
        options: [
          "Ethernet II (Data Link)",
          "Internet Protocol Version 4 (Network)",
          "Transmission Control Protocol (Transport)",
          "Frame metadata header",
        ],
        correctIndex: 1,
        explanation:
          "Source and destination IPv4 addresses live in the IPv4 (Layer 3 Network) header.",
      },
    },
    {
      slug: "pcap-and-pcapng-file-formats",
      title: "PCAP and PCAPNG File Formats",
      summary:
        "Compare classic `.pcap` and modern `.pcapng` formats, including multi-interface metadata and annotations.",
      minutes: 15,
      objectives: [
        "Explain the differences between `.pcap` and `.pcapng`",
        "Inspect capture metadata using `capinfos`",
        "Convert between formats safely with `editcap`",
      ],
      sections: [
        {
          heading: "Classic PCAP vs. PCAPNG",
          paragraphs: [
            "Classic `.pcap` stores a global header followed by timestamped packet records for a single link type. It is universally supported by older tools.",
            "`.pcapng` (PCAP Next Generation) is Wireshark's modern default. It supports multiple capture interfaces in one file, nanosecond timestamps, interface drop counters, and analyst comments.",
          ],
          code: `# Inspect capture metadata and SHA-256 hash\ncapinfos lab.pcap\n\n# Convert PCAPNG to classic PCAP for legacy tools\neditcap -F pcap input.pcapng output.pcap`,
        },
      ],
      lab: {
        title: "Inspect capture metadata",
        steps: [
          "Run `capinfos lab.pcap` (or `tshark -r lab.pcap -q -z io,stat,0`) on your local lab file.",
          "Note the packet count, file encapsulation, and capture duration.",
        ],
        expectedOutcome:
          "You verify packet count, link type, and timestamps from file metadata.",
      },
      check: {
        question: "Which feature is supported by `.pcapng` that classic `.pcap` lacks?",
        options: [
          "Storing IPv4 packets",
          "Recording multiple capture interfaces and analyst packet comments in one file",
          "Compressing encrypted TLS payloads",
          "Working with tcpdump",
        ],
        correctIndex: 1,
        explanation:
          "PCAPNG supports multi-interface blocks, drop statistics, and embedded analyst comments.",
      },
    },
    {
      slug: "capture-interfaces-and-traffic-sources",
      title: "Capture Interfaces and Traffic Sources",
      summary:
        "Understand loopback, Ethernet, Wi-Fi, and SPAN/TAP traffic sources and why placement determines visibility.",
      minutes: 16,
      objectives: [
        "List available local capture interfaces with `tshark -D`",
        "Explain why switched networks limit visibility without a TAP or port mirror",
        "Understand snaplen (snapshot length) and full-packet vs. header-only capture",
      ],
      sections: [
        {
          heading: "Where you capture matters",
          paragraphs: [
            "On a modern Ethernet switch, a host only sees traffic destined to its own MAC address, broadcasts, and multicasts. To observe traffic between other lab hosts, defenders use a network TAP or switch SPAN (mirror) port.",
            "For local testing, capturing on loopback (`lo` / `lo0`) or a virtual machine bridge isolates only your own test traffic.",
          ],
          code: `# List capture interfaces safely\ntshark -D\n\n# Capture only full-length packets on loopback\ntcpdump -i lo -s 0 -w local-test.pcap`,
        },
      ],
      lab: {
        title: "Enumerate local interfaces",
        steps: [
          "Run `tshark -D` or `tcpdump -D` to list available interfaces.",
          "Identify your loopback interface (`lo` or `lo0`) and primary network adapter.",
        ],
        expectedOutcome:
          "You can select the exact interface for controlled local captures.",
      },
      check: {
        question: "Why does `tcpdump -s 0` (or default full snaplen) matter in forensic captures?",
        options: [
          "It disables timestamps",
          "It captures the entire packet rather than truncating payloads",
          "It skips DNS packets",
          "It encrypts the output file",
        ],
        correctIndex: 1,
        explanation:
          "A full snapshot length (`-s 0`) ensures headers and payloads are not truncated mid-packet.",
      },
    },
    {
      slug: "navigating-the-wireshark-interface",
      title: "Navigating the Wireshark Interface",
      summary:
        "Use Wireshark's Packet List, Packet Details, and Packet Bytes panes together with custom columns and coloring rules.",
      minutes: 16,
      objectives: [
        "Navigate the three core Wireshark panes efficiently",
        "Add useful custom columns such as source/destination ports or DNS query names",
        "Interpret relative vs. UTC absolute timestamps",
      ],
      sections: [
        {
          heading: "The three-pane workflow",
          paragraphs: [
            "Wireshark displays three synchronized views: the **Packet List** (one line per packet), **Packet Details** (expandable protocol tree), and **Packet Bytes** (raw hex and ASCII).",
            "Switching Time Display Format to `UTC Date and Time of Day` (`View -> Time Display Format`) is essential when correlating PCAPs with server logs.",
          ],
          code: `# Equivalent CLI summary view with tshark\ntshark -r lab.pcap -t ud -T fields -e frame.number -e _ws.col.Time -e ip.src -e ip.dst -e _ws.col.Protocol`,
        },
      ],
      lab: {
        title: "Correlate UTC timestamps",
        steps: [
          "Open your lab capture in Wireshark (or run `tshark -r lab.pcap -t ud`).",
          "Switch time formatting to UTC so timestamps align with standard system logs.",
        ],
        expectedOutcome:
          "Packet timestamps display in UTC date-and-time format.",
      },
      check: {
        question: "Why should forensic analysts switch Wireshark's time display to UTC when investigating incidents?",
        options: [
          "UTC makes files smaller",
          "UTC timestamps correlate accurately with server, firewall, and cloud logs across timezones",
          "Local time hides TCP retransmissions",
          "UTC automatically filters out ICMP",
        ],
        correctIndex: 1,
        explanation:
          "Standardizing on UTC prevents timezone offset errors when correlating packet events against system logs.",
      },
    },
    {
      slug: "capture-filters-and-display-filters",
      title: "Capture Filters and Display Filters",
      summary:
        "Master the critical difference between BPF capture filters (applied before saving) and Wireshark display filters (non-destructive).",
      minutes: 20,
      objectives: [
        "Distinguish BPF capture filters from Wireshark display filters",
        "Write accurate display filters using `==`, `&&`, `||`, and `contains`",
        "Avoid permanently dropping evidence with overly narrow capture filters",
      ],
      sections: [
        {
          heading: "Capture filters vs. display filters",
          paragraphs: [
            "**Capture filters** use Berkeley Packet Filter (BPF) syntax (e.g., `host 10.0.0.5 and port 443`) and discard non-matching packets *before* they are written to disk.",
            "**Display filters** use Wireshark's rich protocol syntax (e.g., `ip.addr == 10.0.0.5 && tcp.port == 443`) and only hide packets in the UI without deleting anything from the file.",
          ],
          code: `# BPF Capture Filter (tcpdump / tshark -f)\ntcpdump -i eth0 "host 10.0.0.5 and tcp port 53"\n\n# Wireshark Display Filter (non-destructive)\nip.addr == 10.0.0.5 && dns\ntcp.flags.syn == 1 && tcp.flags.ack == 0\nhttp.request.method == "POST"`,
          note: "During incident response, capture broadly when storage allows and narrow down with display filters so context is never lost.",
        },
      ],
      lab: {
        title: "Test display filters with tshark -Y",
        steps: [
          "Run `tshark -r lab.pcap -Y \"icmp || dns\"` on your practice capture.",
          "Contrast `-f` (capture filter) vs `-Y` (display filter) in `tshark --help`.",
        ],
        expectedOutcome:
          "You filter matching frames cleanly without modifying the underlying PCAP file.",
      },
      check: {
        question: "Which statement accurately compares capture filters and display filters?",
        options: [
          "Display filters permanently delete non-matching packets from the PCAP file",
          "Capture filters drop non-matching packets before saving; display filters hide packets non-destructively during analysis",
          "Both use identical syntax",
          "Capture filters only work on IPv6",
        ],
        correctIndex: 1,
        explanation:
          "Capture filters (BPF) decide what gets recorded to disk; display filters control what is shown during inspection.",
      },
    },
    {
      slug: "protocol-hierarchy-and-conversations",
      title: "Protocol Hierarchy and Conversations",
      summary:
        "Triage large captures quickly by summarizing protocol distribution and host-to-host conversations.",
      minutes: 17,
      objectives: [
        "Use Protocol Hierarchy to spot unexpected protocols in a capture",
        "Inspect IPv4 and TCP/UDP Conversations sorted by bytes or packets",
        "Identify top talkers before reading individual frames",
      ],
      sections: [
        {
          heading: "Top-down triage before deep inspection",
          paragraphs: [
            "Opening a 50,000-packet capture and reading from Packet 1 wastes time. Start with **Statistics -> Protocol Hierarchy** to see the percentage of DNS, HTTP, TLS, or unknown protocols.",
            "Next, open **Statistics -> Conversations** to see which IP pairs exchanged the most bytes or packets.",
          ],
          code: `# CLI equivalents in tshark:\ntshark -r capture.pcap -q -z io,phs\ntshark -r capture.pcap -q -z conv,tcp`,
        },
      ],
      lab: {
        title: "Generate a protocol hierarchy summary",
        steps: [
          "Run `tshark -r lab.pcap -q -z io,phs` on your practice capture.",
          "Review the percentage of frames and bytes for each protocol layer.",
        ],
        expectedOutcome:
          "A structured protocol breakdown tree prints in the terminal.",
      },
      check: {
        question: "Which Wireshark statistics view shows which two IP addresses exchanged the largest volume of bytes?",
        options: [
          "Packet Bytes pane",
          "Statistics -> Conversations",
          "Capture Options",
          "Export Objects",
        ],
        correctIndex: 1,
        explanation:
          "The Conversations table aggregates packet and byte counts between pairs of communicating endpoints.",
      },
    },
    {
      slug: "endpoints-statistics-and-following-streams",
      title: "Endpoints, Statistics and Following Streams",
      summary:
        "Reassemble complete TCP or UDP conversations into readable application streams and inspect endpoint inventories.",
      minutes: 18,
      objectives: [
        "Enumerate unique MAC and IP endpoints in a capture",
        "Follow a TCP or UDP stream to read full session exchanges",
        "Export unencrypted HTTP objects safely in a lab",
      ],
      sections: [
        {
          heading: "Reassembling streams",
          paragraphs: [
            "Individual TCP packets only show fragments of a session. Right-clicking a packet and choosing **Follow -> TCP Stream** reassembles all payloads in order, color-coding client vs. server bytes.",
          ],
          code: `# Reassemble TCP stream 0 from CLI\ntshark -r capture.pcap -q -z follow,tcp,ascii,0`,
        },
      ],
      lab: {
        title: "Inspect endpoints in a capture",
        steps: [
          "Run `tshark -r lab.pcap -q -z endpoints,ip`.",
          "Verify every unique IPv4 address present in your lab capture.",
        ],
        expectedOutcome:
          "Each participating IP endpoint is listed with transmitted and received packet counts.",
      },
      check: {
        question: "What does 'Follow -> TCP Stream' do in Wireshark?",
        options: [
          "Starts a live capture on port 80",
          "Reassembles the ordered application payload exchanged between client and server for one TCP session",
          "Deletes duplicate ACK packets",
          "Resolves all IP addresses to hostnames",
        ],
        correctIndex: 1,
        explanation:
          "Following a TCP stream stitches together the ordered bidirectional data of a single TCP connection (`tcp.stream eq N`).",
      },
    },
    {
      slug: "analysing-dns-traffic",
      title: "Analysing DNS Traffic",
      summary:
        "Inspect DNS queries, response codes (NOERROR, NXDOMAIN), TTLs, and anomalous query patterns.",
      minutes: 19,
      objectives: [
        "Filter DNS queries and responses in Wireshark (`dns`, `dns.qry.name`)",
        "Interpret DNS response codes such as `NOERROR` and `NXDOMAIN`",
        "Spot unusual DNS indicators like bursts of NXDOMAINs or oversized TXT lookups",
      ],
      sections: [
        {
          heading: "Reading DNS queries and answers",
          paragraphs: [
            "DNS traffic reveals almost every hostname a system tried to contact—even when subsequent connections use HTTPS. Inspecting `dns.qry.name` and `dns.flags.rcode` quickly exposes misconfigured services or suspicious domain lookups.",
          ],
          code: `# Useful DNS display filters\ndns.flags.response == 0          # Queries only\ndns.flags.rcode == 3             # NXDOMAIN (non-existent domain)\ndns.qry.type == 16               # TXT records`,
        },
      ],
      lab: {
        title: "Inspect DNS query fields",
        steps: [
          "In your lab, run `tshark -r capture.pcap -Y dns -T fields -e frame.time_relative -e ip.src -e dns.qry.name -e dns.a` against a test capture.",
          "Identify which queries returned valid A records vs NXDOMAIN (`rcode == 3`).",
        ],
        expectedOutcome:
          "You extract a clean table of queried domains and resolved IPv4 addresses.",
      },
      check: {
        question: "What does a DNS response code of `NXDOMAIN` (`dns.flags.rcode == 3`) mean?",
        options: [
          "The DNS query succeeded and returned an IPv6 address",
          "The queried domain name does not exist",
          "The DNS server refused TLS encryption",
          "The packet was truncated at Layer 2",
        ],
        correctIndex: 1,
        explanation:
          "NXDOMAIN (Non-Existent Domain, rcode 3) indicates the queried hostname could not be found in DNS.",
      },
    },
    {
      slug: "understanding-tcp-handshakes-and-connections",
      title: "Understanding TCP Handshakes and Connections",
      summary:
        "Analyze TCP SYN/SYN-ACK/ACK handshakes, sequence/acknowledgment numbers, resets, and retransmissions.",
      minutes: 20,
      objectives: [
        "Verify complete vs. failed TCP three-way handshakes",
        "Distinguish `RST` (abrupt reset) from `FIN` (graceful close)",
        "Identify retransmissions and duplicate ACKs using `tcp.analysis.flags`",
      ],
      sections: [
        {
          heading: "Handshake and teardown signals",
          paragraphs: [
            "A healthy TCP session opens with `SYN -> SYN, ACK -> ACK` and closes gracefully with `FIN, ACK`. Seeing repeated `SYN` packets without a reply points to packet drops or a silent firewall; seeing `RST, ACK` indicates the port is closed or a firewall actively rejected the connection.",
          ],
          code: `# Wireshark TCP diagnostic filters\ntcp.flags.syn == 1 && tcp.flags.ack == 0   # Initial SYNs\ntcp.flags.reset == 1                       # Abrupt resets\ntcp.analysis.retransmission                # Retransmitted segments`,
        },
      ],
      lab: {
        title: "Filter TCP handshakes and resets",
        steps: [
          "Apply `tcp.flags.syn == 1 || tcp.flags.reset == 1` on a test capture.",
          "Trace one complete `tcp.stream eq 0` from initial `SYN` to `FIN` or `RST`.",
        ],
        expectedOutcome:
          "You distinguish successful handshakes from refused or timed-out connections.",
      },
      check: {
        question: "What does `tcp.analysis.retransmission` indicate when investigating slow network performance?",
        options: [
          "A new DNS zone transfer started",
          "The sender did not receive an acknowledgment in time and had to resend a segment",
          "The connection upgraded to HTTP/3",
          "ARP cache expired normally",
        ],
        correctIndex: 1,
        explanation:
          "Retransmissions occur when segments are lost or delayed and the sender resends them after timeout or duplicate ACKs.",
      },
    },
    {
      slug: "investigating-http-and-https-traffic",
      title: "Investigating HTTP and HTTPS Traffic",
      summary:
        "Inspect cleartext HTTP requests, user agents, and status codes, and analyze TLS SNI and certificates in HTTPS.",
      minutes: 20,
      objectives: [
        "Filter HTTP methods, hosts, URIs, and response codes",
        "Inspect TLS ClientHello SNI (`tls.handshake.extensions_server_name`) and X.509 certificates",
        "Understand what remains visible vs. encrypted in HTTPS traffic",
      ],
      sections: [
        {
          heading: "HTTP vs. HTTPS visibility",
          paragraphs: [
            "In cleartext HTTP, full URLs, headers (`User-Agent`, `Host`), and bodies are visible. In HTTPS (TLS), application payloads and paths are encrypted, but the initial `TLS ClientHello` typically exposes the Server Name Indication (SNI) hostname and server certificate metadata.",
          ],
          code: `# HTTP & TLS inspection filters\nhttp.request || http.response\ntls.handshake.type == 1                    # TLS ClientHello\ntls.handshake.extensions_server_name       # Requested SNI hostname`,
        },
      ],
      lab: {
        title: "Extract TLS SNI hostnames",
        steps: [
          "Use `tshark -r capture.pcap -Y \"tls.handshake.type == 1\" -T fields -e ip.src -e ip.dst -e tls.handshake.extensions_server_name` on a lab capture.",
          "Observe which hostnames were contacted over HTTPS even though payloads are encrypted.",
        ],
        expectedOutcome:
          "You list target hostnames from TLS ClientHello SNI fields.",
      },
      check: {
        question: "Even when HTTPS encrypts the HTTP path and body, what often remains visible in the TLS handshake?",
        options: [
          "The user's plaintext password",
          "The Server Name Indication (SNI) hostname and server certificate details",
          "The HTTP POST form parameters",
          "The browser's saved bookmarks",
        ],
        correctIndex: 1,
        explanation:
          "Standard TLS 1.2/1.3 handshakes expose the requested SNI hostname (unless Encrypted ClientHello is used) and, in TLS 1.2, the server certificate.",
      },
    },
    {
      slug: "analysing-dhcp-arp-and-icmp",
      title: "Analysing DHCP, ARP and ICMP",
      summary:
        "Examine local-network control protocols to identify host IP assignments, MAC mappings, and reachability errors.",
      minutes: 17,
      objectives: [
        "Trace DHCP DORA exchanges (`dhcp` / `bootp`) to map MACs to assigned IPs",
        "Inspect ARP requests/replies for local address resolution",
        "Interpret ICMP error messages (`Destination Unreachable`, `Time Exceeded`)",
      ],
      sections: [
        {
          heading: "Control-plane clues",
          paragraphs: [
            "DHCP captures reveal a device's hostname, MAC address, and leased IP. ARP shows which MAC actually claimed an IP on the LAN. ICMP error packets (`type 3` Unreachable, `type 11` Time Exceeded) explain why packets failed to arrive.",
          ],
          code: `# Wireshark filters for control protocols\ndhcp\narp\nicmp.type == 3 || icmp.type == 11`,
        },
      ],
      lab: {
        title: "Inspect local ICMP traffic",
        steps: [
          "Filter your local `lab.pcap` with `icmp`.",
          "Match each Echo Request (`type 8`) to its corresponding Echo Reply (`type 0`) using the ICMP sequence number.",
        ],
        expectedOutcome:
          "You pair request and reply frames and measure exact wire-level response time.",
      },
      check: {
        question: "Which protocol in a capture helps you find the hostname and MAC address of a device that just joined a LAN?",
        options: ["ICMP", "DHCP", "SSH", "TLS"],
        correctIndex: 1,
        explanation:
          "DHCP Discover and Request messages typically include the client's MAC address and Host Name option.",
      },
    },
    {
      slug: "identifying-unusual-communication-patterns",
      title: "Identifying Unusual Communication Patterns",
      summary:
        "Spot periodic beaconing, port-scan bursts, cleartext credentials, and unexpected outbound destinations.",
      minutes: 20,
      objectives: [
        "Recognize periodic outbound connections (beaconing) in time-delta views",
        "Identify horizontal/vertical port-scan signatures (`SYN` bursts with `RST` replies)",
        "Flag unexpected protocols or unencrypted traffic on sensitive ports",
      ],
      sections: [
        {
          heading: "Separating signal from noise",
          paragraphs: [
            "Anomalous traffic often stands out through **frequency**, **symmetry**, or **protocol mismatch**: e.g., regular connections every 60 seconds to an unfamiliar external IP, hundreds of rapid `SYN` packets across sequential ports, or HTTP traffic running on a non-standard port like `8443`.",
          ],
          code: `# Spot rapid SYN probes or failed connections\ntcp.flags.syn == 1 && tcp.flags.ack == 0\n\n# Inspect non-standard HTTP ports\nhttp && !(tcp.port == 80 || tcp.port == 8080)`,
        },
      ],
      lab: {
        title: "Baseline normal vs. anomalous traffic",
        steps: [
          "Review a capture's Conversations and Protocol Hierarchy.",
          "List three baseline indicators (expected DNS resolver, expected gateway MAC, expected HTTPS ports) you would compare anomalies against.",
        ],
        expectedOutcome:
          "You establish a repeatable baseline checklist before hunting for anomalies.",
      },
      check: {
        question: "Which pattern in a packet capture strongly suggests automated port scanning?",
        options: [
          "A single DNS AAAA query followed by an HTTPS session",
          "Rapid sequential TCP SYN packets from one source to many destination ports, mostly met with RST or no reply",
          "A normal DHCP DORA exchange at boot",
          "A periodic NTP time sync",
        ],
        correctIndex: 1,
        explanation:
          "Port scans generate bursts of SYN probes across many ports/hosts with very few completed handshakes.",
      },
    },
    {
      slug: "reconstructing-network-activity-and-timelines",
      title: "Reconstructing Network Activity and Timelines",
      summary:
        "Correlate DNS lookups, TCP connections, and HTTP/TLS sessions in chronological UTC order to tell the full story.",
      minutes: 20,
      objectives: [
        "Chain events from initial DNS query -> TCP handshake -> application request",
        "Use `tcp.stream` and UTC timestamps to build a chronological event table",
        "Verify causality instead of guessing from isolated packets",
      ],
      sections: [
        {
          heading: "Building a defensible sequence of events",
          paragraphs: [
            "A timeline links related protocols into a narrative: at `14:02:11.104 UTC`, host `10.0.0.25` queried DNS for `updates.example.test`; at `14:02:11.122 UTC`, it opened TCP stream 4 to the resolved IP on port 80; at `14:02:11.140 UTC`, it issued `GET /manifest.json`.",
          ],
          code: `# Export chronological timeline fields with tshark\ntshark -r incident.pcap -t ud -Y "dns || http || tls.handshake.type == 1" \\\n  -T fields -e frame.number -e _ws.col.Time -e ip.src -e ip.dst -e _ws.col.Protocol -e _ws.col.Info`,
        },
      ],
      lab: {
        title: "Build a 5-event mini timeline",
        steps: [
          "Export frame number, UTC timestamp, source IP, destination IP, and summary info from your lab capture using `tshark`.",
          "Arrange the first 5 meaningful events in chronological order.",
        ],
        expectedOutcome:
          "You produce a clean, timestamped sequence linking cause and effect.",
      },
      check: {
        question: "Why should a network timeline include both frame numbers and UTC timestamps?",
        options: [
          "Frame numbers allow exact verification in the PCAP while UTC timestamps align with external logs",
          "Frame numbers encrypt the report",
          "UTC timestamps replace IP addresses",
          "It reduces PCAP file size",
        ],
        correctIndex: 0,
        explanation:
          "Frame numbers let another analyst jump directly to the exact packet, while UTC timestamps correlate across systems.",
      },
    },
    {
      slug: "evidence-documentation-and-investigation-reporting",
      title: "Evidence Documentation and Investigation Reporting",
      summary:
        "Preserve capture integrity with cryptographic hashes and write clear, reproducible technical investigation reports.",
      minutes: 18,
      objectives: [
        "Compute and record SHA-256 hashes of original PCAP evidence before analysis",
        "Work only on verified copies, never modifying the original capture",
        "Structure an objective report separating observed facts from conclusions",
      ],
      sections: [
        {
          heading: "Chain of custody and reproducibility",
          paragraphs: [
            "Before opening an evidentiary capture, compute its SHA-256 digest and store the original read-only. Every finding in your report should cite specific frame numbers, stream IDs, timestamps, and observed IPs/domains.",
          ],
          code: `# Compute SHA-256 integrity hash\nsha256sum evidence.pcap      # Linux\nshasum -a 256 evidence.pcap # macOS`,
        },
      ],
      lab: {
        title: "Hash and verify a capture copy",
        steps: [
          "Compute the SHA-256 hash of `lab.pcap` using `shasum -a 256` or `sha256sum`.",
          "Copy `lab.pcap` to `lab-working.pcap` and verify both hashes match identically.",
        ],
        expectedOutcome:
          "Both files produce identical 64-character SHA-256 digests.",
      },
      check: {
        question: "Why should analysts compute a SHA-256 hash of a PCAP file before beginning an investigation?",
        options: [
          "To speed up Wireshark display filters",
          "To prove evidence integrity and verify the working copy matches the original byte-for-byte",
          "To strip sensitive payloads automatically",
          "To convert PCAPNG to PCAP",
        ],
        correctIndex: 1,
        explanation:
          "A cryptographic hash verifies that the capture has not been altered or corrupted during handling.",
      },
    },
    {
      slug: "practical-pcap-investigation-capstone",
      title: "Practical PCAP Investigation Capstone",
      summary:
        "Investigate a supplied sanitized PCAP scenario, reconstruct the timeline, and write an evidence-backed report.",
      minutes: 25,
      objectives: [
        "Triage protocol hierarchy, endpoints, and conversations systematically",
        "Correlate DNS, TCP, HTTP, and unusual outbound traffic into a UTC timeline",
        "Justify every conclusion with exact frame numbers, stream IDs, and SHA-256 evidence metadata",
      ],
      sections: [
        {
          heading: "Capstone scenario brief",
          paragraphs: [
            "You are given a sanitized lab capture (`campus-lab-04.pcapng`, SHA-256 verified) from an isolated test workstation (`10.20.4.15`). Users reported unexpected background traffic.",
            "Using the workflow from Modules 01–04, triage `io,phs` and `conv,tcp`, inspect DNS queries for unfamiliar domains, follow any cleartext HTTP streams, and check for periodic outbound connections.",
          ],
          code: `# 1. Verify integrity & metadata\nshasum -a 256 campus-lab-04.pcapng\ncapinfos campus-lab-04.pcapng\n\n# 2. Triage protocols & conversations\ntshark -r campus-lab-04.pcapng -q -z io,phs\ntshark -r campus-lab-04.pcapng -q -z conv,tcp\n\n# 3. Extract DNS, HTTP & timeline\ntshark -r campus-lab-04.pcapng -t ud -Y "dns || http"`,
        },
        {
          heading: "Required investigation report structure",
          paragraphs: [
            "1) **Evidence Summary:** Filename, SHA-256 hash, capture window (UTC), and total packets.",
            "2) **Timeline of Key Events:** Chronological table citing Frame #, UTC Time, Source/Dest IP:Port, Protocol, and Observation.",
            "3) **Findings & Justification:** Clearly state what occurred, backed by exact stream IDs and packet fields, plus recommended remediation.",
          ],
        },
      ],
      lab: {
        title: "Complete the capstone investigation workflow",
        steps: [
          "Run the 3-step `tshark` triage workflow on your local practice capture (or supplied lab PCAP).",
          "Draft a 1-page markdown report containing Evidence SHA-256, UTC Timeline, and Packet-Backed Findings.",
        ],
        expectedOutcome:
          "You produce a reproducible, evidence-cited network forensic report.",
      },
      check: {
        question: "Which element is mandatory to make a PCAP investigation report verifiable by another engineer?",
        options: [
          "Speculation about the attacker's identity without packet references",
          "The evidence SHA-256 hash, UTC timestamps, and exact frame numbers or stream IDs supporting each finding",
          "Screenshots of the desktop wallpaper",
          "Removing all DNS records from the timeline",
        ],
        correctIndex: 1,
        explanation:
          "Reproducible forensic reports anchor every claim to an integrity-verified capture, UTC timestamps, and exact frame/stream references.",
      },
    },
  ],
};
