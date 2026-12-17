import type { LearningModulePath } from "@/content/learning-modules/types";

export const serviceDiscovery: LearningModulePath = {
  slug: "service-discovery",
  title: "Service Discovery",
  level: "intermediate",
  category: "Networking",
  summary:
    "Identify listening network services, open ports, banners, and protocol behaviors in authorized lab environments.",
  description:
    "Learn how hosts expose services on TCP and UDP ports, how port states (open, closed, filtered) behave at the packet level, and how to inspect listening services locally and in authorized lab networks using ss, nc, and nmap.",
  prerequisites: [
    "Completion of Network Basics",
    "Familiarity with TCP, UDP, and Linux CLI",
  ],
  outcomes: [
    "Inspect local listening sockets with ss and netstat",
    "Distinguish open, closed, and filtered port responses",
    "Understand TCP connect vs SYN scan mechanics and UDP scanning limits",
    "Read service banners and interpret TLS/HTTP/SSH metadata safely",
  ],
  labSafety:
    "Active port and service scanning must only be performed against localhost (127.0.0.1), your own lab VMs, or explicitly authorized training networks.",
  modules: [
    {
      slug: "ports-and-sockets",
      title: "Listening Ports & Socket Inspection",
      description: "Inspecting what is listening on a host and understanding port states.",
      lessonSlugs: [
        "listening-sockets-and-loopback",
        "port-states-open-closed-filtered",
        "tcp-connect-vs-syn-mechanics",
        "udp-discovery-challenges",
      ],
    },
    {
      slug: "service-fingerprinting",
      title: "Service & Version Fingerprinting",
      description: "Banner grabbing, protocol probes, and interpreting scan output.",
      lessonSlugs: [
        "banner-grabbing-basics",
        "protocol-probes-and-versioning",
        "http-and-ssh-fingerprints",
        "dns-and-tls-service-clues",
      ],
    },
    {
      slug: "lab-discovery-workflows",
      title: "Authorized Lab Discovery Workflows",
      description: "Scoping, rate control, and documenting discovered attack surface.",
      lessonSlugs: [
        "scoping-and-rate-control",
        "reading-nmap-output-carefully",
        "service-discovery-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "listening-sockets-and-loopback",
      title: "Listening Sockets and Loopback Binding",
      summary:
        "Use ss to inspect local TCP/UDP listeners and distinguish 127.0.0.1 from 0.0.0.0.",
      minutes: 14,
      objectives: [
        "List listening TCP and UDP sockets with ss -tulnp",
        "Explain the security difference between binding to 127.0.0.1 vs 0.0.0.0",
      ],
      sections: [
        {
          heading: "Loopback vs All Interfaces",
          paragraphs: [
            "A service bound to 127.0.0.1 (localhost) accepts connections only from the same host. A service bound to 0.0.0.0 (or ::) listens on every network interface, exposing it to external networks unless a firewall blocks it.",
          ],
          code: `# Inspect listening TCP/UDP sockets on Linux
ss -tulnp`,
        },
      ],
      lab: {
        title: "Inspect Local Listeners",
        steps: [
          "Run ss -tuln (Linux) or lsof -iTCP -sTCP:LISTEN -P -n (macOS) on your local machine.",
          "Note which ports bind to 127.0.0.1 vs * / 0.0.0.0.",
        ],
        expectedOutcome:
          "Clear inventory of local listening ports and their bind addresses.",
      },
      check: {
        question:
          "What does a local address of 127.0.0.1:5432 in ss output indicate?",
        options: [
          "The service is exposed to the entire Internet",
          "The service is bound only to the loopback interface and unreachable from remote hosts",
          "The port is closed",
          "The service uses UDP only",
        ],
        correctIndex: 1,
        explanation:
          "127.0.0.1 is the IPv4 loopback address; external hosts cannot connect directly to loopback-bound sockets.",
      },
    },
    {
      slug: "port-states-open-closed-filtered",
      title: "Open, Closed, and Filtered Port States",
      summary:
        "Interpret SYN-ACK, RST, and silent drop/ICMP unreachable responses at the TCP layer.",
      minutes: 15,
      objectives: [
        "Map TCP SYN-ACK, RST, and timeout/ICMP responses to open, closed, and filtered states",
        "Explain why firewalls cause filtered states",
      ],
      sections: [
        {
          heading: "How Scanners Classify Ports",
          paragraphs: [
            "When a client sends a TCP SYN packet to a port: an open port replies with SYN-ACK; a closed port replies with RST (Reset); a filtered port either drops the packet silently (causing a timeout) or returns an ICMP administratively-prohibited message.",
          ],
        },
      ],
      lab: {
        title: "Observe Closed Port Behavior Locally",
        steps: [
          "Run nc -vz 127.0.0.1 65432 (an unused local port) to observe an immediate Connection refused (RST) response.",
          "Compare that immediate refusal with a filtered firewall drop that waits until timeout.",
        ],
        expectedOutcome:
          "Immediate connection refusal demonstrating a closed-port TCP RST.",
      },
      check: {
        question:
          "Which TCP flag combination indicates that a destination port is actively listening and accepting connections?",
        options: ["RST", "FIN", "SYN-ACK", "ICMP Type 3 Code 13"],
        correctIndex: 2,
        explanation:
          "A listening TCP socket responds to a client SYN with SYN-ACK as step 2 of the three-way handshake.",
      },
    },
    {
      slug: "tcp-connect-vs-syn-mechanics",
      title: "TCP Connect vs Half-Open SYN Mechanics",
      summary:
        "Compare full OS connect() handshakes with raw-socket SYN probing.",
      minutes: 14,
      objectives: [
        "Contrast TCP connect (-sT) and SYN (-sS) probing",
        "Explain why SYN probing requires raw socket privileges",
      ],
      sections: [
        {
          heading: "Handshake Completion",
          paragraphs: [
            "A TCP connect scan uses the operating system's standard connect() system call, completing the full three-way handshake before closing. A SYN scan sends a raw SYN and tears down the connection with RST immediately after receiving SYN-ACK, which requires elevated packet-crafting privileges.",
          ],
        },
      ],
      lab: {
        title: "Compare Unprivileged Connect Check",
        steps: [
          "Start a temporary local listener: python3 -m http.server 8099 --bind 127.0.0.1 &",
          "Probe it with nc -vz 127.0.0.1 8099, then stop the background server with kill %1.",
        ],
        expectedOutcome:
          "Successful connection to 127.0.0.1:8099 followed by clean shutdown.",
      },
      check: {
        question:
          "Why does a SYN scan (-sS) typically require root or CAP_NET_RAW privileges?",
        options: [
          "It opens too many browser tabs",
          "It crafts raw TCP packets instead of using the OS connect() syscall",
          "It modifies DNS root servers",
          "It requires kernel compilation",
        ],
        correctIndex: 1,
        explanation:
          "Sending raw TCP headers without letting the OS complete the handshake requires raw socket permissions.",
      },
    },
    {
      slug: "udp-discovery-challenges",
      title: "Why UDP Discovery Is Slower",
      summary:
        "Understand connectionless UDP probing, ICMP Port Unreachable, and rate-limiting.",
      minutes: 14,
      objectives: [
        "Explain why open UDP ports often send no reply to empty probes",
        "Identify common UDP services (DNS 53, NTP 123, SNMP 161)",
      ],
      sections: [
        {
          heading: "No Handshake, Less Feedback",
          paragraphs: [
            "UDP has no SYN/SYN-ACK handshake. A closed UDP port usually returns ICMP Type 3 Code 3 (Port Unreachable), while an open UDP port may silently ignore an empty or malformed datagram—making open and filtered states harder to distinguish.",
            "Additionally, operating systems rate-limit ICMP Port Unreachable replies, so UDP scans take much longer than TCP scans.",
          ],
        },
      ],
      lab: {
        title: "Review Common UDP Ports",
        steps: [
          "List five standard UDP services from /etc/services using grep -E '^(domain|ntp|bootps|snmp|syslog)/' /etc/services || true.",
          "Note which port numbers (53, 123, 161) are commonly queried in local lab setups.",
        ],
        expectedOutcome:
          "Familiarity with standard UDP port assignments.",
      },
      check: {
        question:
          "Which ICMP message typically indicates that a probed UDP port is closed?",
        options: [
          "ICMP Echo Reply",
          "ICMP Type 3 Code 3 (Destination Port Unreachable)",
          "TCP RST-ACK",
          "DNS NXDOMAIN",
        ],
        correctIndex: 1,
        explanation:
          "Hosts return ICMP Port Unreachable (Type 3, Code 3) when no socket is bound to a destination UDP port.",
      },
    },
    {
      slug: "banner-grabbing-basics",
      title: "Service Banner Grabbing",
      summary:
        "Read initial server greetings on text-based protocols like SSH, SMTP, and FTP.",
      minutes: 13,
      objectives: [
        "Capture a service banner safely in an authorized lab",
        "Recognize why banners can be spoofed or hidden",
      ],
      sections: [
        {
          heading: "Reading Initial Protocol Greetings",
          paragraphs: [
            "Some protocols—like SSH, SMTP, and FTP—immediately send a plain-text banner upon TCP connection (for example, SSH-2.0-OpenSSH_9.6). Other protocols like HTTP wait for the client to send a request first.",
          ],
          code: `# Send a minimal HTTP HEAD request to a local test server
printf "HEAD / HTTP/1.1\\r\\nHost: localhost\\r\\nConnection: close\\r\\n\\r\\n" | nc 127.0.0.1 8099`,
        },
      ],
      lab: {
        title: "Grab a Header from a Local Python Server",
        steps: [
          "Start python3 -m http.server 8099 --bind 127.0.0.1 &",
          "Run curl -I http://127.0.0.1:8099 and inspect the Server header.",
          "Stop the server with kill %1.",
        ],
        expectedOutcome:
          "curl -I displays the HTTP status line and Server: SimpleHTTP/... header.",
      },
      check: {
        question:
          "Which protocol sends an identification banner immediately upon TCP connection without waiting for client input?",
        options: ["HTTP/1.1", "SSH", "DNS over UDP", "ICMP"],
        correctIndex: 1,
        explanation:
          "SSH servers immediately transmit their protocol version string (e.g., SSH-2.0-...) after the TCP handshake.",
      },
    },
    {
      slug: "protocol-probes-and-versioning",
      title: "Protocol Probes & Service Detection",
      summary:
        "Understand how tools match non-standard ports to actual protocols using probe payloads.",
      minutes: 14,
      objectives: [
        "Explain why port numbers alone do not guarantee the running protocol",
        "Describe how version probes identify services on non-standard ports",
      ],
      sections: [
        {
          heading: "Ports Are Conventions, Not Guarantees",
          paragraphs: [
            "An administrator can run SSH on port 2222 or an internal HTTP API on port 8443. Service detection sends targeted protocol probes (like an HTTP GET or TLS ClientHello) and matches responses against known signatures.",
          ],
        },
      ],
      lab: {
        title: "Test a Non-Standard Local Port",
        steps: [
          "Run python3 -m http.server 9443 --bind 127.0.0.1 &",
          "Verify with curl -I http://127.0.0.1:9443 that HTTP works on port 9443.",
          "Clean up with kill %1.",
        ],
        expectedOutcome:
          "Confirmation that protocol behavior depends on the listening daemon, not the port number.",
      },
      check: {
        question:
          "Why can a port scan listing only '8080/tcp open' be misleading without service probing?",
        options: [
          "Port 8080 is reserved for ICMP",
          "Any TCP service—HTTP, a custom proxy, or a debug console—could be bound to port 8080",
          "TCP ports cannot carry HTTP",
          "Port numbers change every second",
        ],
        correctIndex: 1,
        explanation:
          "Port numbers are conventions; service probing verifies which protocol and software actually respond.",
      },
    },
    {
      slug: "http-and-ssh-fingerprints",
      title: "Interpreting HTTP & SSH Service Clues",
      summary:
        "Analyze HTTP response headers and SSH host-key algorithms for system clues.",
      minutes: 14,
      objectives: [
        "Identify informative HTTP headers (Server, X-Powered-By, Strict-Transport-Security)",
        "Inspect SSH protocol version and supported algorithms safely",
      ],
      sections: [
        {
          heading: "What Headers Reveal",
          paragraphs: [
            "Defenders review Server headers, redirects, and security headers to verify whether reverse proxies hide internal software versions and enforce HTTPS.",
          ],
          code: `# Inspect headers without downloading the full response body
curl -sI http://127.0.0.1:8099`,
        },
      ],
      lab: {
        title: "Audit Local HTTP Response Headers",
        steps: [
          "Start a temporary local server on 127.0.0.1:8099, run curl -sI http://127.0.0.1:8099, and check which headers are present or missing.",
          "Stop the server cleanly.",
        ],
        expectedOutcome:
          "List of response headers returned by the local test server.",
      },
      check: {
        question:
          "Why do defensive hardening guides often recommend minimizing detailed Server or X-Powered-By headers?",
        options: [
          "They break TLS encryption",
          "They advertise exact framework/server versions that help attackers look up known CVEs",
          "Browsers reject responses with Server headers",
          "They double network bandwidth",
        ],
        correctIndex: 1,
        explanation:
          "Exposing exact software versions makes reconnaissance easier when known vulnerabilities exist.",
      },
    },
    {
      slug: "dns-and-tls-service-clues",
      title: "DNS & TLS Certificate Discovery Clues",
      summary:
        "Use SANs and DNS records in authorized scopes to understand hosted services.",
      minutes: 14,
      objectives: [
        "Read Subject Alternative Names (SANs) from a TLS certificate",
        "Relate DNS SRV/A/AAAA records to service discovery",
      ],
      sections: [
        {
          heading: "Certificates as Service Maps",
          paragraphs: [
            "TLS certificates list the hostnames they protect in the Subject Alternative Name (SAN) extension. Inspecting a server's certificate during authorized assessments reveals virtual hosts served on that IP.",
          ],
          code: `# Inspect TLS certificate SANs on an authorized host
openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -text | grep -A1 "Subject Alternative Name"`,
        },
      ],
      lab: {
        title: "Generate and Inspect a Self-Signed Test Cert",
        steps: [
          "Generate a throwaway local cert: openssl req -x509 -newkey rsa:2048 -keyout /tmp/k.pem -out /tmp/c.pem -days 1 -nodes -subj '/CN=lab.local'",
          "Inspect it with openssl x509 -in /tmp/c.pem -noout -subject -dates, then remove /tmp/k.pem /tmp/c.pem.",
        ],
        expectedOutcome:
          "Clean inspection of Subject and validity dates on a local test certificate.",
      },
      check: {
        question:
          "Which X.509 extension lists the DNS hostnames and IP addresses covered by a TLS certificate?",
        options: [
          "Basic Constraints",
          "Subject Alternative Name (SAN)",
          "Key Usage",
          "Serial Number",
        ],
        correctIndex: 1,
        explanation:
          "Modern browsers and TLS clients validate hostnames against the Subject Alternative Name (SAN) extension.",
      },
    },
    {
      slug: "scoping-and-rate-control",
      title: "Authorized Scoping & Rate Control",
      summary:
        "Avoid disrupting fragile devices or violating scope during service discovery.",
      minutes: 12,
      objectives: [
        "Verify IP/CIDR boundaries before scanning an authorized lab",
        "Control scan timing to avoid overwhelming embedded or lab hosts",
      ],
      sections: [
        {
          heading: "Precision Over Noise",
          paragraphs: [
            "Aggressive high-rate scans can crash fragile IoT devices, trigger IDS blocks, or drop packets and produce false negatives. Always double-check target IPs and keep timing conservative.",
          ],
        },
      ],
      lab: {
        title: "Write a Pre-Scan Scope Check",
        steps: [
          "Confirm your local lab subnet (e.g., 127.0.0.1/32) and verify target ownership before any discovery command.",
          "Set conservative timing flags and record your scope boundaries in your lab notes.",
        ],
        expectedOutcome: "Written pre-scan verification habit.",
      },
      check: {
        question:
          "What is a major technical risk of running maximum-speed port scans against embedded or IoT lab devices?",
        options: [
          "It improves battery life",
          "Packet loss and resource exhaustion can crash the device or miss open ports",
          "It upgrades firmware automatically",
          "It converts UDP to TCP",
        ],
        correctIndex: 1,
        explanation:
          "Constrained devices can drop packets or lock up under heavy packet floods, yielding inaccurate results.",
      },
    },
    {
      slug: "reading-nmap-output-carefully",
      title: "Reading Scan Output & Saving Reports",
      summary:
        "Interpret port tables, reasons, and machine-readable output formats.",
      minutes: 13,
      objectives: [
        "Read PORT, STATE, SERVICE, and VERSION columns accurately",
        "Understand why saving output (-oN, -oX, -oG) aids documentation",
      ],
      sections: [
        {
          heading: "Structured Evidence",
          paragraphs: [
            "Saving scan output in structured formats lets you compare baselines over time—for instance, verifying that a firewall rule change actually closed an unintended port.",
          ],
          code: `# Example localhost baseline command (when nmap is installed)
nmap -sV -p 8000-8100 127.0.0.1`,
        },
      ],
      lab: {
        title: "Compare Before/After Port Baselines",
        steps: [
          "Capture ss -tuln > /tmp/before.txt, start a temporary local HTTP server on 8099, capture ss -tuln > /tmp/after.txt, and run diff /tmp/before.txt /tmp/after.txt.",
          "Stop the server and remove /tmp/before.txt /tmp/after.txt.",
        ],
        expectedOutcome:
          "diff clearly highlights the newly opened 127.0.0.1:8099 socket.",
      },
      check: {
        question:
          "Why is baseline diffing of listening sockets valuable for system defenders?",
        options: [
          "It speeds up CPU clock rates",
          "It immediately highlights newly opened or unexpected services compared to a known-good state",
          "It disables TLS",
          "It encrypts local logs",
        ],
        correctIndex: 1,
        explanation:
          "Comparing current listening sockets against a known-good baseline reveals unauthorized or misconfigured services.",
      },
    },
    {
      slug: "service-discovery-capstone",
      title: "Authorized Local Service Audit Capstone",
      summary:
        "Inventory local services, verify bind addresses, inspect banners, and write a brief findings summary.",
      minutes: 18,
      objectives: [
        "Combine socket inspection, header checking, and baseline diffing",
        "Produce a concise, accurate local exposure report",
      ],
      sections: [
        {
          heading: "Capstone Scenario",
          paragraphs: [
            "Launch two temporary Python HTTP servers on 127.0.0.1 (ports 8091 and 8092), inventory them using ss/lsof and curl -I, document their bind address and headers, and verify they are stopped cleanly afterward.",
          ],
        },
      ],
      lab: {
        title: "Complete Local Service Audit",
        steps: [
          "Start two temporary servers on 127.0.0.1:8091 and 127.0.0.1:8092.",
          "Verify both appear in ss/lsof output and respond to curl -sI.",
          "Stop both servers and confirm neither port remains listening.",
        ],
        expectedOutcome:
          "Reproducible local service inventory and clean post-lab verification.",
      },
      check: {
        question:
          "What is the final step after completing a temporary local service-discovery lab?",
        options: [
          "Leave test servers running on 0.0.0.0",
          "Stop temporary test services and verify the ports are closed",
          "Delete /etc/services",
          "Disable localhost",
        ],
        correctIndex: 1,
        explanation:
          "Cleaning up temporary lab services prevents unintended exposure and restores the baseline.",
      },
    },
  ],
};
