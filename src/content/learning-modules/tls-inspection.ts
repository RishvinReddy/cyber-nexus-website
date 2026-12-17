import type { LearningModulePath } from "@/content/learning-modules/types";

export const tlsInspection: LearningModulePath = {
  slug: "tls-inspection",
  title: "TLS Inspection",
  level: "intermediate",
  category: "Networking",
  summary:
    "Examine TLS handshakes, X.509 certificates, cipher suites, and encrypted traffic troubleshooting.",
  description:
    "Understand how Transport Layer Security (TLS 1.2 and TLS 1.3) establishes confidentiality, integrity, and server authentication over TCP. Learn to inspect handshakes, validate certificate chains, understand SNI and ALPN, and diagnose common TLS failures safely.",
  prerequisites: [
    "Completion of Network Basics and Packet Captures",
    "Familiarity with TCP handshakes and DNS",
  ],
  outcomes: [
    "Explain the purpose and sequence of TLS 1.2 and TLS 1.3 handshakes",
    "Inspect X.509 certificate chains, validity dates, and SANs with OpenSSL",
    "Understand SNI, ALPN, cipher suites, and forward secrecy",
    "Diagnose expired, untrusted, or hostname-mismatched certificates",
  ],
  labSafety:
    "Never install untrusted root CA certificates on your primary OS or intercept traffic you are not authorized to inspect. Practice with self-signed certificates in local /tmp labs.",
  modules: [
    {
      slug: "tls-handshake-and-versions",
      title: "TLS Architecture & Handshake",
      description: "How TLS 1.2 and TLS 1.3 negotiate encryption and authenticate servers.",
      lessonSlugs: [
        "why-tls-exists",
        "tls-12-vs-tls-13-handshake",
        "sni-and-alpn-extensions",
      ],
    },
    {
      slug: "certificates-and-trust",
      title: "X.509 Certificates & Trust Chains",
      description: "Root CAs, intermediates, SANs, and certificate validation failures.",
      lessonSlugs: [
        "x509-certificate-anatomy",
        "certificate-chains-and-root-cas",
        "revocation-crl-and-ocsp",
        "common-tls-validation-errors",
      ],
    },
    {
      slug: "inspecting-and-troubleshooting-tls",
      title: "Inspecting & Troubleshooting TLS",
      description: "OpenSSL inspection, Wireshark metadata, and safe local decryption concepts.",
      lessonSlugs: [
        "openssl-s-client-inspection",
        "wireshark-tls-metadata",
        "tls-troubleshooting-capstone",
      ],
    },
  ],
  lessons: [
    {
      slug: "why-tls-exists",
      title: "Why TLS Exists: Confidentiality, Integrity, Authentication",
      summary:
        "Understand the three security guarantees TLS provides over untrusted networks.",
      minutes: 12,
      objectives: [
        "Explain confidentiality, integrity, and authentication in TLS",
        "Distinguish TLS from plain TCP",
      ],
      sections: [
        {
          heading: "Securing Application Data in Transit",
          paragraphs: [
            "Plain TCP transmits bytes in the clear: any router or observer on the path can read or tamper with them. TLS wraps application protocols (like HTTP → HTTPS) to provide confidentiality (encryption), integrity (MAC/AEAD tags detect tampering), and authentication (certificates prove server identity).",
          ],
        },
      ],
      lab: {
        title: "Compare HTTP vs HTTPS Guarantees",
        steps: [
          "Write down which TLS property prevents (a) passive eavesdropping, (b) silent byte modification, and (c) server impersonation.",
          "Verify in your browser that clicking the padlock icon on an HTTPS site displays its verified certificate.",
        ],
        expectedOutcome:
          "Clear mapping to confidentiality, integrity, and authentication.",
      },
      check: {
        question:
          "Which TLS guarantee ensures that an observer on the network cannot modify encrypted bytes without detection?",
        options: ["Compression", "Integrity (AEAD/MAC)", "Anycast routing", "DHCP"],
        correctIndex: 1,
        explanation:
          "Authenticated Encryption with Associated Data (AEAD) in TLS detects any tampering with ciphertext.",
      },
    },
    {
      slug: "tls-12-vs-tls-13-handshake",
      title: "TLS 1.2 vs TLS 1.3 Handshake",
      summary:
        "Compare round trips, key exchange, and forward secrecy between TLS 1.2 and TLS 1.3.",
      minutes: 15,
      objectives: [
        "Contrast TLS 1.2 (2-RTT) and TLS 1.3 (1-RTT) handshakes",
        "Explain why TLS 1.3 mandates ephemeral key exchange (ECDHE)",
      ],
      sections: [
        {
          heading: "Faster and Stronger by Default",
          paragraphs: [
            "TLS 1.3 (RFC 8446) removes legacy ciphers (such as static RSA key transport and CBC mode) and reduces the standard handshake to 1 round trip (1-RTT) by sending key-share parameters directly in ClientHello.",
            "Every TLS 1.3 handshake provides Perfect Forward Secrecy (PFS): compromising a server's long-term private key later does not allow decrypting previously recorded sessions.",
          ],
        },
      ],
      lab: {
        title: "Check Supported OpenSSL TLS Versions",
        steps: [
          "Run openssl version and openssl ciphers -v 'TLSv1.3' | head -n 5 in your terminal.",
          "Confirm AEAD cipher suites (GCM / CHACHA20_POLY1305) are listed for TLS 1.3.",
        ],
        expectedOutcome:
          "You see modern TLS 1.3 AEAD cipher suites such as TLS_AES_256_GCM_SHA384.",
      },
      check: {
        question:
          "What does Perfect Forward Secrecy (PFS) guarantee in TLS 1.3?",
        options: [
          "Certificates never expire",
          "Past recorded sessions cannot be decrypted even if the server's long-term private key is later compromised",
          "DNS queries are hidden from the local OS",
          "TCP handshakes are skipped",
        ],
        correctIndex: 1,
        explanation:
          "Ephemeral Diffie-Hellman (ECDHE) generates unique session keys discarded after the session ends.",
      },
    },
    {
      slug: "sni-and-alpn-extensions",
      title: "SNI and ALPN ClientHello Extensions",
      summary:
        "Understand how Server Name Indication and Application-Layer Protocol Negotiation work.",
      minutes: 13,
      objectives: [
        "Explain why SNI lets one IP host multiple HTTPS domains",
        "Explain how ALPN negotiates HTTP/2 vs HTTP/1.1 during the handshake",
      ],
      sections: [
        {
          heading: "Routing Before Decryption",
          paragraphs: [
            "When multiple websites share one IP address, the server must know which certificate to return before HTTP is decrypted. ClientHello carries Server Name Indication (SNI) in plaintext (unless Encrypted ClientHello is used) and ALPN to agree on h2 or http/1.1.",
          ],
        },
      ],
      lab: {
        title: "Inspect SNI Behavior Conceptually",
        steps: [
          "Note what happens when a client connects to an IP without SNI: the server may return a default certificate whose SAN does not match the requested domain.",
          "Compare openssl s_client with and without -servername on a local or authorized test endpoint.",
        ],
        expectedOutcome:
          "Understanding why -servername is required in openssl s_client.",
      },
      check: {
        question:
          "Why does a TLS client send Server Name Indication (SNI) in the ClientHello?",
        options: [
          "To transmit the user's password",
          "So a server hosting multiple domains on one IP knows which certificate to present",
          "To disable cipher negotiation",
          "To compress PNG assets",
        ],
        correctIndex: 1,
        explanation:
          "SNI tells the TLS server which hostname the client is requesting so it selects the matching certificate.",
      },
    },
    {
      slug: "x509-certificate-anatomy",
      title: "X.509 Certificate Anatomy",
      summary:
        "Read Subject, Issuer, Validity, Public Key, and SAN fields on an X.509 certificate.",
      minutes: 14,
      objectives: [
        "Identify key fields inside an X.509 certificate",
        "Generate and inspect a local test certificate with OpenSSL",
      ],
      sections: [
        {
          heading: "What a Certificate Binds",
          paragraphs: [
            "An X.509 certificate binds a public key to an identity (DNS names in SAN) for a specific validity window, signed by an Issuer (Certificate Authority).",
          ],
          code: `openssl x509 -in cert.pem -noout -subject -issuer -dates -ext subjectAltName`,
        },
      ],
      lab: {
        title: "Inspect a Local Self-Signed Certificate",
        steps: [
          "Create /tmp/test.pem: openssl req -x509 -newkey rsa:2048 -keyout /tmp/test.key -out /tmp/test.pem -days 1 -nodes -subj '/CN=localhost' -addext 'subjectAltName=DNS:localhost'",
          "Run openssl x509 -in /tmp/test.pem -noout -subject -issuer -dates -ext subjectAltName.",
          "Clean up /tmp/test.key and /tmp/test.pem.",
        ],
        expectedOutcome:
          "You inspect Subject, Issuer, Not Before/After dates, and SAN=DNS:localhost.",
      },
      check: {
        question:
          "What does an X.509 certificate cryptographically bind together?",
        options: [
          "A MAC address and a Wi-Fi password",
          "A public key and an identity (such as a domain name), signed by an issuer",
          "A browser cookie and a local file",
          "A TCP port and a CPU core",
        ],
        correctIndex: 1,
        explanation:
          "Certificates bind a public key to subject identities via the issuer's digital signature.",
      },
    },
    {
      slug: "certificate-chains-and-root-cas",
      title: "Certificate Chains & Root Trust Stores",
      summary:
        "Trace trust from a leaf server certificate through intermediate CAs to a trusted Root CA.",
      minutes: 14,
      objectives: [
        "Explain leaf, intermediate, and root CA roles",
        "Diagnose why missing intermediate certificates cause client trust failures",
      ],
      sections: [
        {
          heading: "Why Intermediate CAs Matter",
          paragraphs: [
            "Root CAs stay offline for security and sign Intermediate CAs, which issue leaf certificates to websites. Servers must send the leaf plus intermediate chain; if a server omits an intermediate certificate, browsers or CLI tools without a cached copy fail verification.",
          ],
        },
      ],
      lab: {
        title: "Locate Your System CA Bundle",
        steps: [
          "Check where OpenSSL looks for trusted roots: openssl version -d",
          "Note that browsers and OSes maintain curated root stores.",
        ],
        expectedOutcome: "Awareness of the system OpenSSL trust-store directory.",
      },
      check: {
        question:
          "What happens if a web server sends its leaf certificate but omits the required Intermediate CA certificate?",
        options: [
          "TLS upgrades to TLS 1.4",
          "Clients that do not already cache the intermediate cannot build a chain to a trusted Root CA and fail validation",
          "The connection becomes faster",
          "The server private key is exposed",
        ],
        correctIndex: 1,
        explanation:
          "Without the intermediate certificate, the verifier cannot chain the leaf signature back to a trusted root.",
      },
    },
    {
      slug: "revocation-crl-and-ocsp",
      title: "Certificate Revocation: CRL and OCSP",
      summary:
        "Understand how compromised certificates are invalidated before their expiration date.",
      minutes: 12,
      objectives: [
        "Contrast Certificate Revocation Lists (CRLs) and OCSP",
        "Explain what OCSP stapling improves",
      ],
      sections: [
        {
          heading: "Invalidating Compromised Keys Early",
          paragraphs: [
            "If a private key leaks before expiration, the CA revokes the certificate. CRLs publish lists of revoked serial numbers; OCSP lets clients query status; OCSP stapling lets the web server attach a fresh, signed OCSP response during the handshake for better privacy and speed.",
          ],
        },
      ],
      lab: {
        title: "Compare CRL vs OCSP Stapling",
        steps: [
          "Summarize in your notes why OCSP stapling avoids contacting the CA directly on every client page load.",
          "Note the difference between a CRL file download and an OCSP stapled response.",
        ],
        expectedOutcome:
          "Clear comparison of CRL, live OCSP, and OCSP stapling.",
      },
      check: {
        question: "What problem does OCSP stapling solve?",
        options: [
          "It replaces HTTPS with HTTP",
          "It lets the server deliver a signed CA status timestamp during the handshake without extra client-to-CA round trips",
          "It generates RSA keys in the browser",
          "It disables certificate expiry",
        ],
        correctIndex: 1,
        explanation:
          "OCSP stapling attaches a CA-signed status response to the handshake, improving latency and client privacy.",
      },
    },
    {
      slug: "common-tls-validation-errors",
      title: "Diagnosing Common TLS Validation Errors",
      summary:
        "Recognize expired certificates, hostname mismatches, self-signed warnings, and clock skew.",
      minutes: 14,
      objectives: [
        "Identify the four most frequent TLS verification errors",
        "Explain why disabling verification (-k / verify=False) in production is dangerous",
      ],
      sections: [
        {
          heading: "Never Silence TLS Errors in Production",
          paragraphs: [
            "Common causes of TLS failures include expired NotAfter dates, missing SAN matches, missing intermediate chains, self-signed certificates, and incorrect system clocks. Disabling certificate verification removes authentication entirely and exposes users to interception.",
          ],
        },
      ],
      lab: {
        title: "Observe Self-Signed Verification Failure Locally",
        steps: [
          "Recall how curl or openssl s_client reports 'self-signed certificate' when verifying an untrusted test cert.",
          "Note that adding a local CA for dev or fixing the chain is the right fix—never disabling verification in production code.",
        ],
        expectedOutcome:
          "Understanding of safe remediation vs unsafe verification bypasses.",
      },
      check: {
        question:
          "Why is setting verify=False or curl -k unsafe in production software?",
        options: [
          "It slows down AES",
          "It disables certificate authentication, allowing silent person-in-the-middle interception",
          "It breaks DNS resolution",
          "It deletes local cookies",
        ],
        correctIndex: 1,
        explanation:
          "Without certificate validation, a client accepts any attacker-supplied certificate.",
      },
    },
    {
      slug: "openssl-s-client-inspection",
      title: "Inspecting Endpoints with openssl s_client",
      summary:
        "Use openssl s_client to inspect negotiated TLS version, cipher, and certificate chain.",
      minutes: 14,
      objectives: [
        "Run openssl s_client with -servername to inspect a TLS handshake",
        "Read negotiated Protocol, Cipher, and Verify return code",
      ],
      sections: [
        {
          heading: "Command-Line TLS Diagnostics",
          paragraphs: [
            "openssl s_client connects to a TLS endpoint, prints the certificate chain, negotiated protocol (e.g., TLSv1.3), cipher suite, and verification status (Verify return code: 0 (ok)).",
          ],
          code: `openssl s_client -connect localhost:8443 -servername localhost -brief </dev/null`,
        },
      ],
      lab: {
        title: "Test Local OpenSSL Server & Client",
        steps: [
          "Generate a 1-day test cert/key in /tmp, start openssl s_server -accept 8443 -cert /tmp/test.pem -key /tmp/test.key -www &",
          "Connect with openssl s_client -connect 127.0.0.1:8443 -servername localhost -brief </dev/null and inspect the protocol and cipher.",
          "Stop openssl s_server and delete the /tmp files.",
        ],
        expectedOutcome:
          "Observed TLSv1.3 handshake details between local s_server and s_client.",
      },
      check: {
        question:
          "What does 'Verify return code: 0 (ok)' mean in openssl s_client output?",
        options: [
          "No TLS was used",
          "The server certificate chain verified cleanly against the trust store",
          "The certificate is expired",
          "The server rejected the cipher",
        ],
        correctIndex: 1,
        explanation:
          "Return code 0 indicates successful X.509 chain and validity verification.",
      },
    },
    {
      slug: "wireshark-tls-metadata",
      title: "Inspecting TLS Metadata in Wireshark",
      summary:
        "Read unencrypted handshake metadata (ClientHello, SNI, cipher suites, JA3/JA4) in PCAPs.",
      minutes: 14,
      objectives: [
        "Filter TLS handshake packets in Wireshark (tls.handshake)",
        "Identify what remains visible vs encrypted in TLS 1.3",
      ],
      sections: [
        {
          heading: "What Is Visible in a TLS PCAP",
          paragraphs: [
            "Even without decrypting application data, Wireshark's tls.handshake display filter shows ClientHello (SNI, supported versions, cipher suites) and ServerHello (chosen cipher). In TLS 1.3, the server certificate itself is encrypted.",
          ],
          code: `# Wireshark display filters for TLS inspection
tls.handshake.type == 1   # ClientHello
tls.handshake.extensions_server_name`,
        },
      ],
      lab: {
        title: "Review Wireshark TLS Display Filters",
        steps: [
          "Record tls.handshake.type == 1 (ClientHello) and tls.handshake.type == 2 (ServerHello) in your packet-analysis notes.",
          "Filter by tls.handshake.extensions_server_name in Wireshark on a sample capture to inspect SNI.",
        ],
        expectedOutcome: "Ability to isolate TLS handshakes in packet captures.",
      },
      check: {
        question:
          "Which Wireshark display filter isolates TLS ClientHello packets?",
        options: [
          "http.request",
          "tls.handshake.type == 1",
          "dns.qry.name",
          "tcp.port == 22",
        ],
        correctIndex: 1,
        explanation:
          "Handshake message type 1 corresponds to ClientHello in the TLS dissector.",
      },
    },
    {
      slug: "tls-troubleshooting-capstone",
      title: "TLS Diagnostics Capstone",
      summary:
        "Diagnose a misconfigured local TLS endpoint and document root cause and remediation.",
      minutes: 16,
      objectives: [
        "Verify protocol version, cipher suite, and certificate fields",
        "Document actionable remediation for TLS trust issues",
      ],
      sections: [
        {
          heading: "Structured TLS Assessment",
          paragraphs: [
            "Given a local TLS server using a self-signed certificate without matching SANs, verify the mismatch using openssl x509 and s_client, then issue a corrected local test certificate with SubjectAlternativeName=DNS:localhost and confirm the SAN matches.",
          ],
        },
      ],
      lab: {
        title: "Verify Corrected SAN Certificate",
        steps: [
          "Create a test cert with -addext 'subjectAltName=DNS:localhost' in /tmp.",
          "Confirm openssl x509 -in /tmp/test.pem -noout -ext subjectAltName prints DNS:localhost.",
          "Clean up all /tmp test files.",
        ],
        expectedOutcome:
          "Confirmed SAN-compliant local test certificate and clean cleanup.",
      },
      check: {
        question:
          "If a certificate lists CN=localhost but omits SubjectAlternativeName, how do modern browsers treat it?",
        options: [
          "They accept it unconditionally",
          "They reject it because modern RFC 2818 / browser rules require SAN matching",
          "They downgrade to HTTP",
          "They rewrite the certificate",
        ],
        correctIndex: 1,
        explanation:
          "Modern TLS clients require Subject Alternative Name (SAN) entries and ignore legacy Common Name fallback.",
      },
    },
  ],
};
