import type { DomainSeed } from '../../types/skill';

export const SECURITY_CRYPTO_DOMAIN: DomainSeed = {
  domainId: 'security-crypto',
  gateway: {
    id: 'sec-gateway',
    name: 'Security Mindset & Threat Modeling',
    shortName: 'Security Core',
    description:
      'Adversarial thinking, trust boundaries, CIA triad, least privilege, defense-in-depth, and structured threat modeling (STRIDE).',
    competencies: [
      'Map attack surfaces and trust boundaries for any software architecture',
      'Prioritize mitigations by exploitability and blast radius',
      'Apply secure-by-default design rather than bolted-on patches',
    ],
    tags: ['security', 'threat-modeling', 'stride', 'infosec'],
  },
  branches: [
    {
      id: 'sec-cryptography',
      name: 'Applied Cryptography',
      pillar: {
        id: 'sec-sym-asym',
        name: 'Symmetric & Public-Key Primitives',
        shortName: 'Ciphers & Keys',
        description:
          'AEAD ciphers (AES-GCM, ChaCha20-Poly1305), RSA vs Elliptic Curves (Curve25519/Ed25519), nonces, and why textbook crypto fails.',
        competencies: [
          'Select modern AEAD primitives and never roll custom block cipher modes',
          'Explain nonce reuse catastrophes and padding oracle attacks',
        ],
        tags: ['aes', 'chacha20', 'ed25519', 'ecc', 'cryptography'],
      },
      foundations: [
        {
          id: 'sec-hashes-kdf',
          name: 'Hashing, MACs & Password KDFs',
          shortName: 'Hashes & KDFs',
          description:
            'SHA-256/BLAKE3, HMAC, HKDF key derivation, memory-hard password hashing (Argon2id/scrypt), and Merkle trees.',
          competencies: [
            'Derive domain-separated subkeys properly with HKDF',
            'Implement constant-time MAC comparisons and Argon2id password storage',
          ],
          tags: ['argon2', 'hmac', 'hkdf', 'blake3', 'merkle'],
        },
        {
          id: 'sec-tls-pki',
          name: 'TLS 1.3, PKI & Key Exchange',
          shortName: 'TLS & PKI',
          description:
            'X.509 certificate chains, ACME automation, Diffie-Hellman (X25519), Forward Secrecy, mTLS, and Certificate Transparency.',
          competencies: [
            'Trace every message in a TLS 1.3 handshake and mTLS verification',
            'Operate internal PKI with short-lived certificates and automated rotation',
          ],
          tags: ['tls', 'mtls', 'x509', 'pki', 'diffie-hellman'],
        },
      ],
      notable: {
        id: 'sec-e2ee',
        name: 'End-to-End Encrypted Protocols',
        shortName: 'E2EE Protocols',
        description:
          'Noise Protocol Framework, Signal Double Ratchet, MLS group messaging, key verification, and forward/post-compromise security.',
        competencies: [
          'Implement an authenticated encrypted channel using the Noise framework',
          'Explain key ratcheting and metadata minimization in E2EE apps',
        ],
        tags: ['e2ee', 'noise-protocol', 'signal', 'mls'],
      },
      specializations: [
        {
          id: 'sec-zkp',
          name: 'Zero-Knowledge Proofs (ZK)',
          shortName: 'Zero-Knowledge',
          description:
            'Arithmetic circuits, R1CS/PLONKish constraints, zk-SNARKs, zk-STARKs, Halo2/Circom, and privacy-preserving verification.',
          competencies: [
            'Write and verify a non-trivial ZK circuit (e.g., private set membership)',
            'Identify under-constrained circuit bugs that allow forged proofs',
          ],
          tags: ['zkp', 'snark', 'stark', 'circom', 'halo2'],
        },
        {
          id: 'sec-sidechannel',
          name: 'Side-Channel & Constant-Time Crypto',
          shortName: 'Constant-Time',
          description:
            'Timing attacks, cache-timing leaks, power analysis, fault injection, and writing branchless constant-time cryptographic code.',
          competencies: [
            'Audit cryptographic implementations for secret-dependent branches/table lookups',
            'Demonstrate timing side-channels and verify constant-time fixes',
          ],
          tags: ['side-channel', 'constant-time', 'timing-attack'],
        },
        {
          id: 'sec-mpc-threshold',
          name: 'Threshold Signatures & MPC',
          shortName: 'MPC & TSS',
          description:
            'Shamir secret sharing, FROST/MuSig2 threshold signatures, garbled circuits, oblivious transfer, and distributed key generation.',
          competencies: [
            'Implement Shamir Secret Sharing or threshold signing without single-point key custody',
            'Explain passive vs malicious security models in MPC',
          ],
          tags: ['mpc', 'threshold', 'shamir', 'frost'],
        },
      ],
      mastery: [
        {
          id: 'sec-pqc',
          name: 'Post-Quantum Cryptography',
          shortName: 'Post-Quantum',
          description:
            'Lattice-based KEMs (ML-KEM/Kyber), hash/lattice signatures (ML-DSA/Dilithium), hybrid TLS transitions, and crypto-agility.',
          competencies: [
            'Deploy hybrid X25519+ML-KEM key exchange against harvest-now-decrypt-later',
            'Understand Learning With Errors (LWE) hardness assumptions',
          ],
          tags: ['pqc', 'kyber', 'ml-kem', 'lattices', 'quantum-safe'],
        },
        {
          id: 'sec-fhe',
          name: 'Homomorphic Encryption (FHE)',
          shortName: 'FHE',
          description:
            'Computing directly on encrypted ciphertexts (BFV, CKKS, TFHE), noise growth, bootstrapping, and private cloud compute.',
          competencies: [
            'Build a private computation prototype using TFHE or OpenFHE',
            'Manage multiplicative depth and bootstrapping latency budgets',
          ],
          tags: ['fhe', 'tfhe', 'ckks', 'privacy-compute'],
        },
        {
          id: 'sec-formal-crypto',
          name: 'Formal Protocol Verification',
          shortName: 'Crypto Proofs',
          description:
            'Symbolic and computational protocol modeling with ProVerif, Tamarin, or EasyCrypt to catch subtle state-machine flaws.',
          competencies: [
            'Model an authentication protocol in Tamarin/ProVerif to verify secrecy',
            'Detect replay, reflection, and downgrade attacks formally',
          ],
          tags: ['proverif', 'tamarin', 'formal-verification', 'protocols'],
        },
      ],
      apex: {
        id: 'sec-apex-crypto',
        name: 'Applied Cryptography',
        shortName: 'Applied Cryptography',
        description:
          'Capstone mastery in designing, auditing, and implementing secure cryptographic protocols—from TLS and E2EE to Zero-Knowledge and Post-Quantum systems.',
        competencies: [
          'Design and audit cryptographic architectures with zero primitive misuse',
          'Bridge deep mathematical primitives with constant-time systems code',
        ],
        tags: ['cryptography', 'zkp', 'protocols', 'capstone'],
      },
    },
    {
      id: 'sec-offensive-appsec',
      name: 'Offensive Security & AppSec',
      pillar: {
        id: 'sec-web-appsec',
        name: 'Web AppSec & OWASP Exploitation',
        shortName: 'Web AppSec',
        description:
          'SQLi, SSRF, IDOR, deserialization, race conditions, OAuth misconfigurations, request smuggling, and systematic source code auditing.',
        competencies: [
          'Discover, reproduce, and patch subtle auth bypass and injection bugs',
          'Use intercepting proxies (Burp/mitmproxy) for deep HTTP testing',
        ],
        tags: ['owasp', 'appsec', 'ssrf', 'sqli', 'burp'],
      },
      foundations: [
        {
          id: 'sec-reveng',
          name: 'Reverse Engineering & Decompilers',
          shortName: 'Reverse Eng',
          description:
            'Static and dynamic binary analysis with Ghidra, IDA, Binary Ninja, radare2, unpacking obfuscated binaries, and protocol reversing.',
          competencies: [
            'Recover algorithms and hidden protocols from stripped native binaries',
            'Patch binaries and write custom Ghidra/IDA analysis scripts',
          ],
          tags: ['ghidra', 'ida', 'reverse-engineering', 'binary-analysis'],
        },
        {
          id: 'sec-net-pentest',
          name: 'Network & Active Directory Pentesting',
          shortName: 'Net Pentest',
          description:
            'Reconnaissance, lateral movement, Kerberos/NTLM abuse, pivoting, privilege escalation, and stealthy network enumeration.',
          competencies: [
            'Identify misconfigured network segmentation and credential chains',
            'Document actionable remediation reports for engineering teams',
          ],
          tags: ['pentest', 'kerberos', 'privesc', 'red-team'],
        },
      ],
      notable: {
        id: 'sec-binary-pwn',
        name: 'Binary Exploitation & Memory Safety',
        shortName: 'Binary Pwn',
        description:
          'Stack/heap overflows, use-after-free, ROP/JOP chains, bypassing ASLR/DEP/CFI/PAC, and understanding modern exploit mitigations.',
        competencies: [
          'Write reliable exploits against memory-corrupted targets in controlled labs',
          'Explain modern mitigations (ASLR, Stack Canaries, CET, MTE)',
        ],
        tags: ['pwn', 'rop', 'heap-exploitation', 'memory-safety', 'ctf'],
      },
      specializations: [
        {
          id: 'sec-fuzzing',
          name: 'Fuzzing & Vulnerability Research',
          shortName: 'Fuzzing',
          description:
            'Coverage-guided fuzzing (AFL++, libFuzzer, LibAFL), structure-aware mutators, sanitizers, crash triaging, and root-cause analysis.',
          competencies: [
            'Write custom fuzz harnesses that uncover real memory or logic bugs',
            'Integrate continuous OSS-Fuzz style harnesses into CI pipelines',
          ],
          tags: ['afl', 'libfuzzer', 'fuzzing', 'vuln-research', 'cve'],
        },
        {
          id: 'sec-smart-contract-audit',
          name: 'Protocol & Smart Contract Auditing',
          shortName: 'Contract Audit',
          description:
            'Reentrancy, flash-loan oracle manipulation, arithmetic/precision bugs, invariant fuzzing (Foundry/Echidna), and economic exploits.',
          competencies: [
            'Write stateful invariant tests covering complex DeFi/protocol state machines',
            'Audit adversarial economic incentives and access-control invariants',
          ],
          tags: ['solidity', 'foundry', 'auditing', 'invariants'],
        },
        {
          id: 'sec-static-sast',
          name: 'Custom SAST & CodeQL Hunting',
          shortName: 'CodeQL & SAST',
          description:
            'Writing taint-tracking queries in Semgrep and CodeQL to hunt bug classes across millions of lines of code automatically.',
          competencies: [
            'Author custom Semgrep/CodeQL rules with near-zero false positives',
            'Turn one discovered vulnerability into an org-wide invariant check',
          ],
          tags: ['codeql', 'semgrep', 'taint-analysis', 'sast'],
        },
      ],
      mastery: [
        {
          id: 'sec-browser-kernel-vr',
          name: 'Browser & Kernel Exploit Research',
          shortName: 'Kernel / JIT VR',
          description:
            'JIT compiler misoptimizations (V8/JSC), kernel slab grooming, race conditions, sandbox escapes, and responsible CVE disclosure.',
          competencies: [
            'Analyze root causes of real-world browser or OS kernel CVEs',
            'Understand kernel allocator hardening and sandbox escape mitigations',
          ],
          tags: ['kernel-pwn', 'v8-pwn', 'zero-day', 'vr'],
        },
        {
          id: 'sec-malware-analysis',
          name: 'Malware Analysis & Threat Intel',
          shortName: 'Malware Lab',
          description:
            'Safe sandbox detonation, API unhooking, C2 protocol extraction, YARA signature authoring, and adversary TTP mapping (MITRE ATT&CK).',
          competencies: [
            'Deobfuscate packed payloads and extract indicators of compromise safely',
            'Write high-precision YARA detection rules',
          ],
          tags: ['malware', 'yara', 'mitre-attack', 'threat-intel'],
        },
        {
          id: 'sec-red-team-ops',
          name: 'Adversary Emulation & Purple Team',
          shortName: 'Purple Team',
          description:
            'Executing full-scope realistic attack simulations alongside blue teams to measure and harden real detection coverage.',
          competencies: [
            'Design objective-driven adversary simulations mapped to business risk',
            'Close detection blind spots collaboratively with defensive engineers',
          ],
          tags: ['purple-team', 'adversary-emulation', 'red-team'],
        },
      ],
      apex: {
        id: 'sec-apex-offensive',
        name: 'Offensive Security & AppSec',
        shortName: 'Offensive Security & AppSec',
        description:
          'Capstone mastery in vulnerability discovery, fuzzing, reverse engineering, exploit analysis, and eliminating entire classes of bugs.',
        competencies: [
          'Find deep non-trivial vulnerabilities across web, binary, and protocol stacks',
          'Translate offensive insight into systemic engineering defenses',
        ],
        tags: ['offensive-security', 'appsec', 'fuzzing', 'capstone'],
      },
    },
    {
      id: 'sec-defensive-cloud',
      name: 'Defensive & Cloud Security',
      pillar: {
        id: 'sec-iam-zerotrust',
        name: 'Zero-Trust & Identity Architecture',
        shortName: 'Zero-Trust',
        description:
          'Eliminating implicit network trust with strong workload identity (SPIFFE/SPIRE), least-privilege IAM, short-lived tokens, and BeyondCorp.',
        competencies: [
          'Replace static long-lived secrets with OIDC workload identity federation',
          'Audit and minimize overly permissive cloud IAM graphs',
        ],
        tags: ['zero-trust', 'iam', 'spiffe', 'identity'],
      },
      foundations: [
        {
          id: 'sec-secrets-kms',
          name: 'Secrets Management & KMS',
          shortName: 'Secrets & KMS',
          description:
            'Envelope encryption, HSM-backed KMS, Vault dynamic credentials, secret scanning, and zero-downtime key rotation.',
          competencies: [
            'Implement envelope encryption with auditable KMS access policies',
            'Prevent secret leaks across git history, CI logs, and container images',
          ],
          tags: ['kms', 'vault', 'secrets', 'envelope-encryption'],
        },
        {
          id: 'sec-container-k8s-sec',
          name: 'Container & Kubernetes Hardening',
          shortName: 'K8s Security',
          description:
            'Distroless/rootless containers, Pod Security Standards, NetworkPolicies, admission controllers (OPA/Kyverno), and runtime Falco alerts.',
          competencies: [
            'Harden clusters with least-privilege RBAC and egress NetworkPolicies',
            'Enforce policy-as-code admission gates before deployment',
          ],
          tags: ['k8s-security', 'opa', 'falco', 'distroless'],
        },
      ],
      notable: {
        id: 'sec-supply-chain',
        name: 'Software Supply-Chain Security',
        shortName: 'Supply Chain',
        description:
          'SBOM generation, SLSA provenance attestations, Sigstore/Cosign artifact signing, reproducible builds, and dependency pinning.',
        competencies: [
          'Sign and verify build provenance end-to-end from commit to production',
          'Mitigate dependency confusion, typosquatting, and CI poisoning',
        ],
        tags: ['slsa', 'sbom', 'sigstore', 'supply-chain'],
      },
      specializations: [
        {
          id: 'sec-detection-siem',
          name: 'Detection Engineering & SIEM',
          shortName: 'Detection Eng',
          description:
            'Detection-as-code, high-signal telemetry pipelines (CloudTrail, auditd, eBPF), behavioral alerting, and false-positive tuning.',
          competencies: [
            'Write unit-tested detection rules against real adversary behaviors',
            'Correlate identity, endpoint, and network logs rapidly',
          ],
          tags: ['siem', 'detection-engineering', 'auditd', 'soc'],
        },
        {
          id: 'sec-ir-forensics',
          name: 'Incident Response & Forensics',
          shortName: 'IR & Forensics',
          description:
            'Containment playbooks, live memory/disk acquisition, timeline reconstruction, cloud breach triage, and blameless security postmortems.',
          competencies: [
            'Lead structured incident containment without destroying forensic evidence',
            'Reconstruct attacker timelines from volatile memory and cloud logs',
          ],
          tags: ['incident-response', 'dfir', 'forensics', 'containment'],
        },
        {
          id: 'sec-privacy-eng',
          name: 'Privacy Engineering & Data Governance',
          shortName: 'Privacy Eng',
          description:
            'PII discovery and tokenization, differential privacy, data minimization, cryptographic deletion, and automated compliance auditing.',
          competencies: [
            'Architect data vaults that isolate PII from analytical workloads',
            'Apply differential privacy budgets for aggregate telemetry',
          ],
          tags: ['privacy', 'differential-privacy', 'pii', 'gdpr'],
        },
      ],
      mastery: [
        {
          id: 'sec-hardware-tee',
          name: 'Hardware Security, HSMs & TEEs',
          shortName: 'TEEs & HSMs',
          description:
            'Confidential computing (AMD SEV-SNP, Intel TDX, AWS Nitro Enclaves), remote cryptographic attestation, TPMs, and Secure Boot.',
          competencies: [
            'Deploy verifiable confidential workloads with remote attestation checks',
            'Understand hardware root-of-trust chains from silicon boot ROM up',
          ],
          tags: ['tee', 'nitro-enclaves', 'tpm', 'confidential-computing'],
        },
        {
          id: 'sec-paved-roads',
          name: 'Security Architecture & Paved Roads',
          shortName: 'Paved Roads',
          description:
            'Designing org-wide secure defaults (auth libraries, safe ORM wrappers, hardened base images) that make insecure code hard to write.',
          competencies: [
            'Eliminate bug classes via ergonomic secure-by-default frameworks',
            'Scale security leverage across dozens of product engineering teams',
          ],
          tags: ['security-architecture', 'paved-roads', 'devsecops'],
        },
        {
          id: 'sec-ddos-resilience',
          name: 'Edge Defense & Anti-Abuse Systems',
          shortName: 'Anti-Abuse',
          description:
            'L3/L4/L7 DDoS mitigation, adaptive rate limiting, bot/fraud detection signals, WAF engineering, and account-takeover defense.',
          competencies: [
            'Protect public internet services under volumetric and application attacks',
            'Design layered abuse heuristics with low friction for real users',
          ],
          tags: ['ddos', 'waf', 'anti-abuse', 'rate-limiting'],
        },
      ],
      apex: {
        id: 'sec-apex-defensive',
        name: 'Defensive & Cloud Security',
        shortName: 'Defensive & Cloud Security',
        description:
          'Capstone mastery in zero-trust cloud defense, supply-chain provenance, confidential computing, detection engineering, and resilient security architecture.',
        competencies: [
          'Architect verifiable defense-in-depth platforms across cloud and hardware',
          'Lead incident response and org-wide security engineering transformations',
        ],
        tags: ['defensive-security', 'cloud-security', 'zero-trust', 'capstone'],
      },
    },
  ],
};
