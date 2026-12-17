import type { LearningModulePath } from "@/content/learning-modules/types";

export const networkBasics: LearningModulePath = {
  slug: "network-basics",
  title: "Network Basics",
  level: "beginner",
  category: "Networking",
  summary:
    "Master networking fundamentals, IPv4/IPv6 addressing, CIDR subnetting, core protocols (TCP, UDP, DNS, DHCP, HTTP/S, SSH), and structured connectivity troubleshooting.",
  description:
    "A structured, hands-on networking path covering how packets move across local and global networks, how services communicate, and how to diagnose real connectivity failures safely.",
  prerequisites: [
    "Basic familiarity with using a terminal on Linux, macOS, or Windows",
    "Understanding of binary numbers is helpful (reviewed in Module 02)",
    "Access to a local machine or isolated virtual lab for safe diagnostic commands",
  ],
  outcomes: [
    "Trace how data is encapsulated across the OSI and TCP/IP layers",
    "Calculate IPv4 subnets, network/broadcast addresses, and usable host ranges using CIDR",
    "Distinguish TCP and UDP behavior and explain DNS, DHCP, HTTP/HTTPS, SSH, and routing",
    "Diagnose and document multi-layer connectivity failures in a capstone scenario",
  ],
  labSafety:
    "All diagnostic exercises run against your own loopback/local interfaces or isolated lab environments. Never scan, probe, or capture traffic on networks you do not own or have explicit written authorization to test.",
  modules: [
    {
      slug: "networking-fundamentals",
      title: "Networking Fundamentals",
      description:
        "Understand packet switching, layered models, Ethernet switching, MAC addresses, and ports/sockets.",
      lessonSlugs: [
        "what-is-a-computer-network",
        "osi-and-tcp-ip-models",
        "ethernet-mac-and-switching",
        "ports-sockets-and-sessions",
      ],
    },
    {
      slug: "ip-addressing-and-subnetting",
      title: "IP Addressing & Subnetting",
      description:
        "Learn IPv4/IPv6 addressing, CIDR subnet calculations, routing tables, and default gateways.",
      lessonSlugs: [
        "ipv4-addressing-and-classes",
        "cidr-and-subnet-masks",
        "routing-and-default-gateways",
        "ipv6-fundamentals",
      ],
    },
    {
      slug: "protocols-and-network-services",
      title: "Protocols & Network Services",
      description:
        "Compare TCP and UDP transport and examine DNS, DHCP, HTTP/HTTPS, and SSH.",
      lessonSlugs: [
        "tcp-vs-udp-transport",
        "dns-and-name-resolution",
        "dhcp-and-dynamic-config",
        "http-https-and-ssh",
      ],
    },
    {
      slug: "network-troubleshooting",
      title: "Network Troubleshooting",
      description:
        "Use ping, traceroute, ss, dig, and packet inspection to isolate and document network issues.",
      lessonSlugs: [
        "connectivity-checks-with-ping-and-traceroute",
        "inspecting-sockets-and-dns-tools",
        "reading-packet-captures-safely",
        "capstone-network-troubleshooting-scenario",
      ],
    },
  ],
  lessons: [
    {
      slug: "what-is-a-computer-network",
      title: "What Is a Computer Network?",
      summary:
        "Explore how hosts exchange data via packet switching across LANs and WANs, and distinguish bandwidth from latency.",
      minutes: 14,
      objectives: [
        "Distinguish Local Area Networks (LANs) from Wide Area Networks (WANs)",
        "Explain why modern networks use packet switching instead of dedicated circuits",
        "Differentiate throughput, bandwidth, and round-trip latency",
      ],
      sections: [
        {
          heading: "Packet switching and shared links",
          paragraphs: [
            "A computer network connects independent devices (hosts) so they can exchange data. Rather than reserving a dedicated physical wire between two endpoints, modern IP networks break messages into small, self-contained packets.",
            "Each packet carries addressing metadata so routers and switches can forward it independently across shared links, maximizing link utilization and resilience.",
          ],
          code: `Host A  ──[Packet 1][Packet 2]──►  Switch  ──►  Router  ──►  Host B\nLAN (Local Area Network)                     WAN / Internet`,
        },
        {
          heading: "Bandwidth vs. latency",
          paragraphs: [
            "Bandwidth is the maximum data capacity of a link (measured in Mbps or Gbps). Latency is the time it takes a packet to travel from source to destination (measured in milliseconds, ms).",
            "A high-bandwidth satellite link can still feel sluggish for interactive SSH sessions if its round-trip latency is high.",
          ],
        },
      ],
      lab: {
        title: "Measure local loopback latency",
        steps: [
          "Open a terminal on your own machine.",
          "Run `ping -c 4 127.0.0.1` (Linux/macOS) or `ping -n 4 127.0.0.1` (Windows).",
          "Observe the round-trip time (`rtt` / `time=`) in milliseconds.",
        ],
        expectedOutcome:
          "Four replies return from `127.0.0.1` with sub-millisecond latency and 0% packet loss.",
      },
      check: {
        question: "What does latency measure in a computer network?",
        options: [
          "The total number of devices connected to a switch",
          "The time delay for a packet to travel between endpoints",
          "The maximum bits per second a cable supports",
          "The size of an IPv4 subnet mask",
        ],
        correctIndex: 1,
        explanation:
          "Latency measures travel time (typically in milliseconds), whereas bandwidth measures link capacity (bits per second).",
      },
    },
    {
      slug: "osi-and-tcp-ip-models",
      title: "The OSI and TCP/IP Models",
      summary:
        "Map the 7-layer OSI reference model to the 4-layer TCP/IP stack and trace packet encapsulation.",
      minutes: 18,
      objectives: [
        "Name the 7 layers of the OSI model and their primary responsibilities",
        "Map OSI layers to the 4 layers of the TCP/IP suite",
        "Trace encapsulation as headers are added down the stack",
      ],
      sections: [
        {
          heading: "Layered separation of concerns",
          paragraphs: [
            "Networking stacks divide communication into layers so an application developer does not need to manage Ethernet voltage levels or Wi-Fi radio framing.",
            "The OSI model defines 7 layers (Physical, Data Link, Network, Transport, Session, Presentation, Application), while the practical TCP/IP model groups them into 4 layers: Link, Internet, Transport, and Application.",
          ],
          code: `Application Data   (HTTP / DNS / SSH)\n  + TCP/UDP Header (Layer 4: Transport  -> Segment / Datagram)\n  + IP Header      (Layer 3: Network    -> Packet)\n  + Ethernet Header(Layer 2: Data Link  -> Frame)\n  -> Bits on wire  (Layer 1: Physical)`,
        },
        {
          heading: "Encapsulation and troubleshooting",
          paragraphs: [
            "Understanding layers gives you a systematic troubleshooting order: verify Physical/Link first, then IP addressing (Layer 3), then Transport ports (Layer 4), and finally Application configuration (Layer 7).",
          ],
        },
      ],
      lab: {
        title: "Map real tools to network layers",
        steps: [
          "List three tools you use (`ip link`, `ping`, `curl`) and match each to its primary OSI/TCP-IP layer.",
          "Check your active network interface status with `ip link` (Linux) or `ifconfig` (macOS).",
        ],
        expectedOutcome:
          "You can identify Layer 2 (`ip link`), Layer 3 (`ping`), and Layer 7 (`curl`) responsibilities clearly.",
      },
      check: {
        question: "At which OSI layer do IP addresses and routing operate?",
        options: [
          "Layer 2 (Data Link)",
          "Layer 3 (Network)",
          "Layer 4 (Transport)",
          "Layer 7 (Application)",
        ],
        correctIndex: 1,
        explanation:
          "IP addressing and packet routing between networks occur at Layer 3 (Network / Internet layer).",
      },
    },
    {
      slug: "ethernet-mac-and-switching",
      title: "Ethernet, MAC Addresses, and Switching",
      summary:
        "Learn how Layer 2 switches forward frames using 48-bit MAC addresses and how ARP resolves IP-to-MAC mappings.",
      minutes: 17,
      objectives: [
        "Read a 48-bit MAC address and distinguish OUI from device identifier",
        "Explain how a Layer 2 switch learns and forwards Ethernet frames",
        "Describe how ARP resolves an IPv4 address on a local LAN",
      ],
      sections: [
        {
          heading: "MAC addresses and switch tables",
          paragraphs: [
            "Every network interface has a 48-bit hardware MAC address written in six hex octets, such as `00:1A:2B:3C:4D:5E`. The first three octets identify the vendor (OUI).",
            "A switch inspects the source MAC of incoming frames to learn which port each device sits on, then forwards frames directly to the destination port instead of flooding every port.",
          ],
        },
        {
          heading: "ARP: bridging Layer 3 to Layer 2",
          paragraphs: [
            "Before sending an IPv4 packet on a local Ethernet segment, a host needs the next hop's MAC address. It broadcasts an ARP Request ('Who has 192.168.1.1?') and caches the unicast ARP Reply.",
          ],
          code: `arp -a\n# Example output:\n# ? (192.168.1.1) at aa:bb:cc:dd:ee:ff [ether] on eth0`,
        },
      ],
      lab: {
        title: "Inspect your local ARP/neighbor cache",
        steps: [
          "Run `ip neigh` (Linux) or `arp -a` (macOS/Windows) in your terminal.",
          "Identify your default gateway's IP and corresponding MAC address.",
        ],
        expectedOutcome:
          "You observe cached IP-to-MAC mappings for devices on your local subnet.",
      },
      check: {
        question: "What protocol resolves a local IPv4 address to a Layer 2 MAC address?",
        options: ["DNS", "ARP", "ICMP", "DHCP"],
        correctIndex: 1,
        explanation:
          "ARP (Address Resolution Protocol) maps an IPv4 address to its corresponding MAC address on a local network segment.",
      },
    },
    {
      slug: "ports-sockets-and-sessions",
      title: "Ports, Sockets, and Multiplexing",
      summary:
        "Understand how 16-bit port numbers allow one IP address to serve multiple simultaneous applications.",
      minutes: 15,
      objectives: [
        "Distinguish well-known (0–1023), registered (1024–49151), and ephemeral (49152–65535) ports",
        "Define a socket as an IP address paired with a transport protocol and port",
        "Explain how servers handle concurrent client connections",
      ],
      sections: [
        {
          heading: "From host IP to specific application",
          paragraphs: [
            "An IP address identifies a host on the network, while a 16-bit port number (0–65535) identifies a specific process or service on that host.",
            "Well-known ports include `22` (SSH), `53` (DNS), `80` (HTTP), and `443` (HTTPS). Client applications automatically bind an ephemeral source port so multiple browser tabs never collide.",
          ],
          code: `Client Socket: 192.168.1.42:54318  <--->  Server Socket: 93.184.216.34:443`,
        },
      ],
      lab: {
        title: "List listening sockets locally",
        steps: [
          "Run `ss -tuln` (Linux) or `lsof -i -P -n` (macOS) on your local machine.",
          "Note which ports are bound to `127.0.0.1` (loopback only) vs `0.0.0.0` (all interfaces).",
        ],
        expectedOutcome:
          "You can distinguish local listening ports and see which interfaces they accept connections on.",
      },
      check: {
        question: "Which port range is reserved for well-known system services such as SSH (22) and HTTPS (443)?",
        options: ["0–1023", "1024–49151", "49152–65535", "65536–99999"],
        correctIndex: 0,
        explanation:
          "Ports 0 through 1023 are well-known (privileged) ports assigned to core services like SSH, DNS, HTTP, and HTTPS.",
      },
    },
    {
      slug: "ipv4-addressing-and-classes",
      title: "IPv4 Addressing and Private Ranges",
      summary:
        "Break down 32-bit IPv4 addresses into network and host parts and recognize RFC 1918 private and loopback ranges.",
      minutes: 18,
      objectives: [
        "Read 32-bit IPv4 addresses as four 8-bit octets (0–255)",
        "Identify RFC 1918 private IPv4 ranges and loopback addresses",
        "Understand why NAT is used between private LANs and the public Internet",
      ],
      sections: [
        {
          heading: "Structure of an IPv4 address",
          paragraphs: [
            "An IPv4 address is 32 bits long, written as four decimal octets separated by dots (e.g., `192.168.10.25`). Each octet represents 8 bits (0 to 255).",
            "Part of the address identifies the network; the remaining bits identify the specific host within that network.",
          ],
        },
        {
          heading: "Private, loopback, and link-local ranges",
          paragraphs: [
            "RFC 1918 reserves three private address blocks that are never routed on the public Internet: `10.0.0.0/8`, `172.16.0.0/12`, and `192.168.0.0/16`.",
            "Additionally, `127.0.0.0/8` is reserved for local loopback, and `169.254.0.0/16` is link-local (assigned when DHCP fails).",
          ],
          code: `RFC 1918 Private Ranges:\n  10.0.0.0    - 10.255.255.255   (/8)\n  172.16.0.0  - 172.31.255.255   (/12)\n  192.168.0.0 - 192.168.255.255  (/16)`,
        },
      ],
      lab: {
        title: "Classify local interface addresses",
        steps: [
          "Run `ip -4 addr` (Linux) or `ifconfig` (macOS) to view your IPv4 addresses.",
          "Identify which address is loopback (`127.0.0.1`) and which RFC 1918 private range your LAN uses.",
        ],
        expectedOutcome:
          "You can classify your machine's IPv4 addresses into loopback vs. private LAN ranges.",
      },
      check: {
        question: "Which of the following is a valid RFC 1918 private IPv4 address?",
        options: ["8.8.8.8", "172.20.14.5", "192.169.1.10", "11.0.0.1"],
        correctIndex: 1,
        explanation:
          "`172.20.14.5` falls inside `172.16.0.0/12` (`172.16.0.0` to `172.31.255.255`). `192.169.x.x` is public, not `192.168.0.0/16`.",
      },
    },
    {
      slug: "cidr-and-subnet-masks",
      title: "CIDR Notation and Subnetting Calculations",
      summary:
        "Calculate network addresses, broadcast addresses, and usable host counts using CIDR prefix lengths.",
      minutes: 22,
      objectives: [
        "Convert CIDR prefix lengths (/24, /25, /26, /28) to dotted-decimal subnet masks",
        "Calculate total addresses and usable hosts (`2^h - 2`) for any subnet",
        "Determine the network ID, first usable host, last usable host, and broadcast address",
      ],
      sections: [
        {
          heading: "How CIDR prefix lengths work",
          paragraphs: [
            "CIDR (Classless Inter-Domain Routing) appends `/prefix` to an IP address (for example, `192.168.10.0/24`) to state how many leading bits belong to the network portion.",
            "With 32 total bits in IPv4, a `/26` leaves `32 - 26 = 6` host bits. That yields `2^6 = 64` total addresses, or `64 - 2 = 62` usable host addresses (excluding the network ID and broadcast address).",
          ],
          code: `Example: 192.168.10.64/26\n  Mask:         255.255.255.192  (26 network bits, 6 host bits)\n  Network ID:   192.168.10.64\n  First Host:   192.168.10.65\n  Last Host:    192.168.10.126\n  Broadcast:    192.168.10.127\n  Usable Hosts: 62`,
        },
        {
          heading: "Common subnetting pitfall",
          paragraphs: [
            "If two hosts on the same switch have mismatched subnet masks (e.g., one configured with `/24` and another with `/25`), one host may treat the other as off-subnet and send traffic to the default gateway instead of directly over Layer 2.",
          ],
        },
      ],
      lab: {
        title: "Work through a /27 subnet calculation",
        steps: [
          "Given `10.20.30.32/27`, determine the number of host bits (`32 - 27`).",
          "Compute the block size (`2^5 = 32`), the broadcast address (`10.20.30.63`), and the usable host range (`10.20.30.33` to `10.20.30.62`).",
        ],
        expectedOutcome:
          "You verify 30 usable hosts in `10.20.30.32/27` with network `.32` and broadcast `.63`.",
      },
      check: {
        question: "How many usable host IPv4 addresses are available in a `/26` subnet?",
        options: ["30", "62", "64", "126"],
        correctIndex: 1,
        explanation:
          "A `/26` has 6 host bits (`2^6 = 64` total addresses). Subtracting the network and broadcast addresses leaves 62 usable hosts.",
      },
    },
    {
      slug: "routing-and-default-gateways",
      title: "Routing Tables and Default Gateways",
      summary:
        "Follow how hosts and routers select paths using longest-prefix match and default gateways.",
      minutes: 18,
      objectives: [
        "Explain when a host delivers directly via ARP vs forwarding to its default gateway",
        "Read a local routing table (`ip route` / `netstat -rn`)",
        "Understand longest-prefix match and NAT basics",
      ],
      sections: [
        {
          heading: "Local delivery vs. default gateway",
          paragraphs: [
            "When sending a packet, a host applies its subnet mask to both its own IP and the destination IP. If the network prefixes match, it delivers directly on the LAN. If they differ, it sends the frame to its configured default gateway router.",
          ],
          code: `ip route\n# default via 192.168.1.1 dev eth0\n# 192.168.1.0/24 dev eth0 proto kernel scope link src 192.168.1.42`,
        },
        {
          heading: "Longest-prefix match",
          paragraphs: [
            "Routers compare the destination IP against every route in their table and choose the most specific match (longest `/prefix`). The default route `0.0.0.0/0` is the catch-all when no more specific route exists.",
          ],
        },
      ],
      lab: {
        title: "Inspect your local routing table",
        steps: [
          "Run `ip route` (Linux) or `netstat -rn` (macOS/Windows).",
          "Locate the `default` (`0.0.0.0/0`) route and note the gateway IP and interface.",
        ],
        expectedOutcome:
          "You identify the default gateway responsible for forwarding off-subnet traffic.",
      },
      check: {
        question: "What happens if a host has a valid IP and subnet mask but no default gateway configured?",
        options: [
          "It can still reach local LAN hosts, but cannot reach external subnets",
          "It cannot communicate with any device, including itself",
          "DNS automatically assigns a gateway",
          "It switches to IPv6 automatically",
        ],
        correctIndex: 0,
        explanation:
          "Local subnet communication uses ARP directly, while off-subnet traffic requires a default gateway router.",
      },
    },
    {
      slug: "ipv6-fundamentals",
      title: "IPv6 Addressing Fundamentals",
      summary:
        "Read 128-bit IPv6 addresses, apply zero compression rules, and recognize link-local and global prefixes.",
      minutes: 17,
      objectives: [
        "Read IPv6 hexadecimal notation (8 groups of 16 bits)",
        "Compress and expand `::` shorthand correctly",
        "Recognize loopback (`::1`), link-local (`fe80::/10`), and global unicast (`2000::/3`)",
      ],
      sections: [
        {
          heading: "128-bit hexadecimal format",
          paragraphs: [
            "IPv6 expands address space to 128 bits, written as eight 16-bit hexadecimal groups separated by colons. Leading zeros in any group can be omitted, and one contiguous run of all-zero groups can be compressed to `::`.",
          ],
          code: `Full:       2001:0db8:0000:0000:0000:0000:0000:0001\nCompressed: 2001:db8::1\nLoopback:   ::1`,
          note: "You can use `::` only once per IPv6 address; using it twice makes the address ambiguous.",
        },
      ],
      lab: {
        title: "Inspect IPv6 link-local addresses",
        steps: [
          "Run `ip -6 addr` (Linux) or `ifconfig` (macOS) and look for `inet6` entries.",
          "Identify `::1` (loopback) and any `fe80::` link-local addresses.",
        ],
        expectedOutcome:
          "You observe active IPv6 link-local addressing even on local-only interfaces.",
      },
      check: {
        question: "Which IPv6 address represents the local loopback interface (equivalent to 127.0.0.1)?",
        options: ["fe80::1", "::1", "ff02::1", "2001:db8::1"],
        correctIndex: 1,
        explanation:
          "`::1` (127 zeros followed by 1) is the IPv6 loopback address.",
      },
    },
    {
      slug: "tcp-vs-udp-transport",
      title: "TCP vs. UDP Transport Protocols",
      summary:
        "Contrast TCP's three-way handshake and reliable delivery with UDP's low-overhead stateless datagrams.",
      minutes: 19,
      objectives: [
        "Trace the TCP three-way handshake (SYN, SYN-ACK, ACK)",
        "Explain how TCP ensures ordered, reliable delivery with sequence numbers and ACKs",
        "Identify when UDP is preferred over TCP (DNS queries, real-time media)",
      ],
      sections: [
        {
          heading: "TCP: reliable, connection-oriented streams",
          paragraphs: [
            "Before exchanging application bytes, TCP establishes state with a three-way handshake: the client sends `SYN`, the server replies `SYN-ACK`, and the client confirms with `ACK`.",
            "TCP numbers bytes, retransmits lost segments, and throttles speed when congestion occurs.",
          ],
          code: `Client                Server\n  | ---- SYN --------► |   (Synchronize)\n  | ◄--- SYN-ACK ----- |   (Acknowledge + Synchronize)\n  | ---- ACK --------► |   (Connection Established)`,
        },
        {
          heading: "UDP: lightweight datagrams",
          paragraphs: [
            "UDP skips handshakes and retransmission entirely. It sends discrete datagrams with minimal header overhead, making it ideal for fast request-response lookups like DNS and latency-sensitive voice/video streams.",
          ],
        },
      ],
      lab: {
        title: "Compare TCP and UDP listeners",
        steps: [
          "Run `ss -tulnp` (Linux) or `lsof -i -P -n` (macOS) to inspect both TCP and UDP sockets.",
          "Notice that TCP sockets display connection states (`LISTEN`, `ESTABLISHED`), while UDP sockets are stateless.",
        ],
        expectedOutcome:
          "You observe TCP state tracking vs. stateless UDP sockets on your host.",
      },
      check: {
        question: "What is the correct sequence of flags in a TCP three-way handshake?",
        options: [
          "ACK -> SYN -> FIN",
          "SYN -> SYN-ACK -> ACK",
          "SYN -> ACK -> RST",
          "FIN -> ACK -> SYN",
        ],
        correctIndex: 1,
        explanation:
          "A TCP connection opens with SYN from the client, SYN-ACK from the server, and ACK from the client.",
      },
    },
    {
      slug: "dns-and-name-resolution",
      title: "DNS and Name Resolution",
      summary:
        "Trace how human-readable domain names resolve to IP addresses via recursive resolvers, root servers, and DNS records.",
      minutes: 20,
      objectives: [
        "Explain the roles of recursive resolvers, root, TLD, and authoritative nameservers",
        "Distinguish A, AAAA, CNAME, MX, and TXT record types",
        "Understand how DNS caching and TTL values affect troubleshooting",
      ],
      sections: [
        {
          heading: "The DNS hierarchy",
          paragraphs: [
            "When you visit a domain, your OS checks local hosts/cache and then queries a configured recursive DNS resolver. If uncached, the resolver walks from Root (`.`) to TLD (`.org`/`.edu`) to the domain's authoritative nameserver.",
          ],
          code: `A     -> Maps hostname to IPv4 address\nAAAA  -> Maps hostname to IPv6 address\nCNAME -> Canonical alias to another hostname\nMX    -> Mail exchange server for the domain\nTXT   -> Arbitrary text (SPF, verification tokens)`,
        },
      ],
      lab: {
        title: "Query DNS records with dig or nslookup",
        steps: [
          "Run `dig example.com A +short` or `nslookup example.com` in your terminal.",
          "Query `dig example.com AAAA +short` to inspect its IPv6 record.",
        ],
        expectedOutcome:
          "You retrieve the authoritative A and AAAA records along with query timing.",
      },
      check: {
        question: "Which DNS record type maps a domain name to an IPv6 address?",
        options: ["A", "AAAA", "CNAME", "MX"],
        correctIndex: 1,
        explanation:
          "`A` records map hostnames to 32-bit IPv4 addresses, while `AAAA` records map hostnames to 128-bit IPv6 addresses.",
      },
    },
    {
      slug: "dhcp-and-dynamic-config",
      title: "DHCP and Dynamic Host Configuration",
      summary:
        "Follow the four-step DHCP DORA exchange that automatically assigns IP addresses, subnet masks, gateways, and DNS.",
      minutes: 16,
      objectives: [
        "Trace the DHCP DORA sequence (Discover, Offer, Request, Acknowledge)",
        "List the core network parameters provided in a DHCP lease",
        "Recognize symptoms of DHCP exhaustion or failure (169.254.x.x)",
      ],
      sections: [
        {
          heading: "The DORA handshake",
          paragraphs: [
            "Most client devices do not use static IP configurations. When joining a network, a host broadcasts a DHCP Discover message over UDP ports 67/68.",
            "A DHCP server responds with an Offer containing an available IP, subnet mask, default gateway, DNS servers, and lease duration. The client requests it, and the server acknowledges.",
          ],
          code: `1. Discover  (Client broadcast: "Any DHCP server here?")\n2. Offer     (Server: "Try 192.168.1.50/24 for 24h")\n3. Request   (Client: "I'd like 192.168.1.50 please")\n4. Ack       (Server: "Confirmed, here are gateway & DNS")`,
        },
      ],
      lab: {
        title: "Verify your DNS and gateway configuration",
        steps: [
          "Inspect `/etc/resolv.conf` (Linux) or `scutil --dns` (macOS) to see your assigned DNS resolvers.",
          "Confirm they match a reachable IP on your LAN or configured upstream resolver.",
        ],
        expectedOutcome:
          "You identify the active DNS server addresses configured on your host.",
      },
      check: {
        question: "What does an IPv4 address in `169.254.0.0/16` typically indicate on a client workstation?",
        options: [
          "A high-speed fiber connection",
          "The client failed to obtain an address from a DHCP server",
          "An active VPN tunnel",
          "An IPv6-only network",
        ],
        correctIndex: 1,
        explanation:
          "APIPA (`169.254.0.0/16`) is self-assigned by the OS when no DHCP server responds to Discover broadcasts.",
      },
    },
    {
      slug: "http-https-and-ssh",
      title: "HTTP, HTTPS, and SSH in Practice",
      summary:
        "Examine HTTP request/response semantics, how TLS secures HTTPS, and how SSH authenticates remote sessions.",
      minutes: 20,
      objectives: [
        "Interpret common HTTP methods (GET, POST) and status codes (2xx, 3xx, 4xx, 5xx)",
        "Explain how TLS adds encryption, integrity, and server identity to HTTPS",
        "Contrast SSH password login with asymmetric key-pair authentication",
      ],
      sections: [
        {
          heading: "HTTP and TLS (HTTPS)",
          paragraphs: [
            "HTTP is a plaintext request-response protocol over TCP (port 80). HTTPS wraps HTTP inside a TLS session (port 443), verifying the server's X.509 certificate and encrypting all headers and bodies.",
          ],
          code: `GET / HTTP/1.1\nHost: example.com\n\nHTTP/1.1 200 OK\nContent-Type: text/html; charset=UTF-8`,
        },
        {
          heading: "SSH for encrypted administration",
          paragraphs: [
            "SSH (port 22) replaces insecure plaintext protocols like Telnet. Using Ed25519 public/private key pairs prevents password brute-forcing and verifies server host keys against `~/.ssh/known_hosts`.",
          ],
        },
      ],
      lab: {
        title: "Inspect HTTP headers safely",
        steps: [
          "Run `curl -I https://example.com` in your terminal.",
          "Inspect the status line (`HTTP/2 200`) and security/content headers returned.",
        ],
        expectedOutcome:
          "You observe an HTTPS response status and headers without downloading the full page body.",
      },
      check: {
        question: "Which HTTP status code family indicates a client-side error such as Not Found (404) or Unauthorized (401)?",
        options: ["2xx", "3xx", "4xx", "5xx"],
        correctIndex: 2,
        explanation:
          "4xx status codes represent client errors (e.g., 401 Unauthorized, 403 Forbidden, 404 Not Found), whereas 5xx indicate server errors.",
      },
    },
    {
      slug: "connectivity-checks-with-ping-and-traceroute",
      title: "Connectivity Checks with Ping and Traceroute",
      summary:
        "Use ICMP Echo and TTL-based path tracing to pinpoint where packets drop along a route.",
      minutes: 18,
      objectives: [
        "Explain how ICMP Echo Request/Reply works in `ping`",
        "Describe how `traceroute` uses incremental IP TTL values to reveal hops",
        "Distinguish local link failure from upstream routing or firewall drops",
      ],
      sections: [
        {
          heading: "Layered ping isolation",
          paragraphs: [
            "Troubleshooting works best from the inside out: first ping `127.0.0.1` (local TCP/IP stack), then your own LAN IP, then your default gateway, and finally an external IP (e.g., `1.1.1.1`) before testing DNS names.",
          ],
          code: `1. ping 127.0.0.1      -> Verifies OS TCP/IP stack\n2. ping <gateway-ip>   -> Verifies local LAN & ARP\n3. ping 1.1.1.1        -> Verifies routing beyond gateway\n4. dig example.com     -> Verifies DNS resolution`,
        },
      ],
      lab: {
        title: "Run a layered connectivity check",
        steps: [
          "Ping `127.0.0.1` with 3 packets.",
          "Run `traceroute -n 1.1.1.1` (or `tracert -d 1.1.1.1` on Windows) to view the first few hops without DNS lookups.",
        ],
        expectedOutcome:
          "You observe Hop 1 as your local gateway and subsequent ISP hops.",
      },
      check: {
        question: "If you can ping `1.1.1.1` successfully but `curl https://example.com` fails with 'Could not resolve host', which layer/service is failing?",
        options: [
          "Layer 1 physical cable",
          "Default gateway routing",
          "DNS name resolution",
          "Ethernet MAC addressing",
        ],
        correctIndex: 2,
        explanation:
          "Reaching `1.1.1.1` proves Layer 1–3 routing works; failing to resolve a hostname isolates the issue to DNS.",
      },
    },
    {
      slug: "inspecting-sockets-and-dns-tools",
      title: "Inspecting Sockets, Routes, and DNS Records",
      summary:
        "Combine `ss`, `ip`, and `dig` to verify whether a service is listening, reachable, and resolvable.",
      minutes: 18,
      objectives: [
        "Verify whether a local service is listening on the expected IP and port",
        "Check interface IP/mask and default route configuration",
        "Test specific DNS resolvers directly with `dig @resolver`",
      ],
      sections: [
        {
          heading: "Confirming service bindings",
          paragraphs: [
            "A common failure is a service listening only on `127.0.0.1:8080` when external clients try to connect to the LAN IP. `ss -tlnp` immediately reveals the bound address.",
          ],
          code: `ss -tlnp\n# 127.0.0.1:3000 -> Local machine only\n# 0.0.0.0:443    -> Accessible on all IPv4 interfaces`,
        },
      ],
      lab: {
        title: "Verify socket bindings and DNS resolver",
        steps: [
          "Run `ss -tln` (Linux) or `lsof -iTCP -sTCP:LISTEN -P -n` (macOS).",
          "Query `dig @1.1.1.1 example.com +short` to test an explicit resolver.",
        ],
        expectedOutcome:
          "You confirm active listening sockets and test DNS resolution against a specific resolver.",
      },
      check: {
        question: "A web app is running on `127.0.0.1:8000` on a server. Why can't another host on the LAN connect to `<server-ip>:8000`?",
        options: [
          "Port 8000 is reserved for DNS",
          "The socket is bound only to the loopback interface (`127.0.0.1`), not `0.0.0.0` or the LAN IP",
          "TCP requires UDP for port 8000",
          "HTTP only works on port 80",
        ],
        correctIndex: 1,
        explanation:
          "Binding to `127.0.0.1` restricts connections to the local host itself.",
      },
    },
    {
      slug: "reading-packet-captures-safely",
      title: "Reading Packet Captures Safely",
      summary:
        "Filter and interpret TCP handshakes, DNS queries, and ICMP traffic in authorized PCAP files.",
      minutes: 20,
      objectives: [
        "Apply Wireshark/tcpdump display filters for `tcp`, `udp`, `dns`, and `ip.addr`",
        "Spot failed TCP handshakes (SYN without SYN-ACK or immediate RST)",
        "Distinguish cleartext protocols from encrypted TLS traffic",
      ],
      sections: [
        {
          heading: "Spotting connectivity clues in captures",
          paragraphs: [
            "Packet captures provide ground truth when logs are incomplete. Seeing repeated `TCP SYN` packets with no `SYN-ACK` usually points to a firewall silently dropping packets or a routing issue, whereas an immediate `TCP RST` means the host is reachable but no process is listening on that port.",
          ],
          code: `# Useful Wireshark display filters:\ntcp.flags.syn == 1 && tcp.flags.ack == 0\ndns.qry.name contains "example.com"\nip.addr == 192.168.10.50`,
        },
      ],
      lab: {
        title: "Write targeted capture filters",
        steps: [
          "Review the three Wireshark display filters above.",
          "Write a filter that isolates only TCP traffic on port `443` involving host `10.0.0.12`.",
        ],
        expectedOutcome:
          "Filter expression `ip.addr == 10.0.0.12 && tcp.port == 443` accurately narrows the packet view.",
      },
      check: {
        question: "In a packet capture, a client sends `TCP SYN` to port 443 and immediately receives `TCP RST, ACK`. What does this indicate?",
        options: [
          "The DNS server is offline",
          "The destination host is reachable, but no service is listening on port 443 (or a firewall actively rejected it)",
          "The TLS certificate has expired",
          "The Ethernet cable is unplugged",
        ],
        correctIndex: 1,
        explanation:
          "Receiving `RST, ACK` proves packets reached the target and returned, but port 443 is closed.",
      },
    },
    {
      slug: "capstone-network-troubleshooting-scenario",
      title: "Capstone: Network Troubleshooting Scenario",
      summary:
        "Analyze a multi-symptom network topology, identify addressing and service misconfigurations, and document remediation.",
      minutes: 25,
      objectives: [
        "Correlate symptoms across Layer 2, Layer 3 subnetting, DNS, and firewall rules",
        "Identify root causes from interface configs, routing tables, and packet observations",
        "Document clear, verifiable remediation steps",
      ],
      sections: [
        {
          heading: "Scenario briefing",
          paragraphs: [
            "A student lab network uses subnet `192.168.50.0/24` with gateway `192.168.50.1` and internal DNS server `192.168.50.10`. Two hosts report issues:",
            "Workstation A (`192.168.50.20/24`, gateway `192.168.50.1`, DNS `192.168.50.99`) can ping `192.168.50.1` and `1.1.1.1`, but fails all domain lookups. Workstation B (`192.168.50.140/25`, gateway none) cannot reach `192.168.50.20` or the Internet, and a local web server (`192.168.50.30`) returns `TCP RST` on port `443` while `ss -tln` shows it listening on `127.0.0.1:443`.",
          ],
          code: `Host A: 192.168.50.20/24  GW: 192.168.50.1   DNS: 192.168.50.99 (wrong)\nHost B: 192.168.50.140/25 GW: <none>         (mask /25 splits .140 from .20!)\nWebSrv: 192.168.50.30     Listening: 127.0.0.1:443 (loopback only)`,
        },
        {
          heading: "Structured root-cause documentation",
          paragraphs: [
            "1) Host A has a misconfigured DNS server (`192.168.50.99` instead of `192.168.50.10`).",
            "2) Host B uses `/25` (`192.168.50.128/25`), placing `.140` in a different subnet from `.20`, AND lacks a default gateway (`192.168.50.1`).",
            "3) WebSrv is bound to `127.0.0.1:443` instead of `0.0.0.0:443` or `192.168.50.30:443`.",
          ],
        },
      ],
      lab: {
        title: "Document the troubleshooting report",
        steps: [
          "Write a short 3-bullet incident report listing Symptom, Root Cause, and Fix for Host A, Host B, and WebSrv.",
          "Verify the corrected subnet mask for Host B (`/24` -> `255.255.255.0`) places `.20`, `.30`, and `.140` in the same broadcast domain.",
        ],
        expectedOutcome:
          "All three issues are mapped to exact layers (DNS/L7, Subnetting+Gateway/L3, Socket Binding/L4) with verified fixes.",
      },
      check: {
        question: "Why couldn't Host B (`192.168.50.140/25`) reach Host A (`192.168.50.20/24`) directly?",
        options: [
          "Host B's `/25` mask covers `.128–.255`, so it treats `.20` as off-subnet and has no default gateway",
          "IPv4 does not allow `.140` and `.20` on the same Ethernet switch",
          "DNS must resolve `.20` before ARP can run",
          "Port 443 is blocked on Host A",
        ],
        correctIndex: 0,
        explanation:
          "With a `/25` mask, `192.168.50.140` belongs to `192.168.50.128/25`, making `.20` appear external—and without a default gateway, Host B cannot route it.",
      },
    },
  ],
};
