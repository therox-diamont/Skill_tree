import type { DomainSeed } from '../../types/skill';

export const CLOUD_DISTRIBUTED_DOMAIN: DomainSeed = {
  domainId: 'cloud-distributed',
  gateway: {
    id: 'cloud-gateway',
    name: 'Networking & Infrastructure Core',
    shortName: 'Net & Infra',
    description:
      'How machines talk across unreliable networks: OSI/TCP-IP layers, sockets, DNS resolution, Linux administration, and failure modes.',
    competencies: [
      'Debug connectivity from Ethernet/ARP up through IP, TCP, TLS, and HTTP',
      'Automate reproducible Linux server environments over SSH',
      'Reason about the eight fallacies of distributed computing',
    ],
    tags: ['networking', 'tcp-ip', 'dns', 'linux', 'distributed'],
  },
  branches: [
    {
      id: 'cloud-networking',
      name: 'Networking & Protocols',
      pillar: {
        id: 'cloud-tcp-ip',
        name: 'TCP/IP, Routing & Congestion Control',
        shortName: 'TCP/IP & Route',
        description:
          'IPv4/IPv6 subnetting, NAT traversal, TCP handshake/CUBIC/BBR congestion control, UDP, and routing tables.',
        competencies: [
          'Diagnose packet loss, MTU blackholes, and TCP retransmits via Wireshark',
          'Implement a custom userspace protocol or TCP stack prototype',
        ],
        tags: ['tcp', 'udp', 'ipv6', 'bbr', 'wireshark'],
      },
      foundations: [
        {
          id: 'cloud-dns-http3',
          name: 'DNS, HTTP/2, HTTP/3 & QUIC',
          shortName: 'DNS & QUIC',
          description:
            'Authoritative vs recursive DNS, DNSSEC, HTTP/2 multiplexing, QUIC 0-RTT streams, connection migration, and head-of-line blocking.',
          competencies: [
            'Build an authoritative or recursive DNS resolver from RFC specs',
            'Explain why QUIC eliminates transport head-of-line blocking',
          ],
          tags: ['dns', 'http3', 'quic', 'protocols'],
        },
        {
          id: 'cloud-proxies-lb',
          name: 'Load Balancing & Reverse Proxies',
          shortName: 'Proxies & LB',
          description:
            'L4/L7 load balancing (Envoy, NGINX, HAProxy), consistent hashing, health checks, circuit breaking, and connection pooling.',
          competencies: [
            'Write a concurrent reverse proxy with health checks and graceful drain',
            'Tune Envoy/NGINX timeouts, retries, and backpressure safely',
          ],
          tags: ['envoy', 'nginx', 'load-balancer', 'proxy'],
        },
      ],
      notable: {
        id: 'cloud-grpc-rpc',
        name: 'RPC Frameworks & Wire Protocols',
        shortName: 'gRPC & Wire',
        description:
          'Protobuf, FlatBuffers, Cap’n Proto, gRPC bidirectional streaming, schema evolution, deadline propagation, and framing protocols.',
        competencies: [
          'Design backward-compatible binary wire schemas with strict deadlines',
          'Prevent retry storms using retry budgets and jittered backoff',
        ],
        tags: ['grpc', 'protobuf', 'rpc', 'serialization'],
      },
      specializations: [
        {
          id: 'cloud-bgp-anycast',
          name: 'BGP, Peering & Anycast Edge',
          shortName: 'BGP & Anycast',
          description:
            'Autonomous Systems, BGP path selection, RPKI route validation, Anycast global routing, and multi-homed edge POPs.',
          competencies: [
            'Analyze BGP route leaks, convergence behavior, and Anycast failover',
            'Architect low-latency global CDN/edge routing topologies',
          ],
          tags: ['bgp', 'anycast', 'cdn', 'routing'],
        },
        {
          id: 'cloud-sdn-mesh',
          name: 'SDN, VPCs & Service Meshes',
          shortName: 'SDN & Mesh',
          description:
            'Overlay networks (VXLAN, WireGuard, Tailscale), Cilium eBPF CNI, VPC peering/Transit Gateway, and zero-trust mTLS meshes.',
          competencies: [
            'Design multi-VPC private cloud topologies with clean CIDR allocation',
            'Configure WireGuard mesh tunnels or eBPF-powered Kubernetes CNI',
          ],
          tags: ['wireguard', 'vpc', 'cilium', 'service-mesh', 'sdn'],
        },
        {
          id: 'cloud-p2p-nat',
          name: 'P2P Networks, DHTs & NAT Traversal',
          shortName: 'P2P & DHT',
          description:
            'Kademlia DHT, libp2p, gossipsub, STUN/TURN/ICE hole punching, BitTorrent piece selection, and decentralized discovery.',
          competencies: [
            'Implement a Kademlia DHT or peer-to-peer file/message swarm',
            'Traverse symmetric NATs reliably using ICE/STUN/relay fallbacks',
          ],
          tags: ['p2p', 'kademlia', 'dht', 'ice', 'libp2p'],
        },
      ],
      mastery: [
        {
          id: 'cloud-net-diagnostics',
          name: 'Packet Engineering & Net Telemetry',
          shortName: 'Packet Eng',
          description:
            'tcpdump, Wireshark dissectors, netem fault injection, XDP packet drops at line rate, and synthetic global network probing.',
          competencies: [
            'Write custom Wireshark dissectors or XDP line-rate packet filters',
            'Pinpoint microburst drops across switches, NICs, and kernels',
          ],
          tags: ['tcpdump', 'xdp', 'packet-capture', 'telemetry'],
        },
        {
          id: 'cloud-cdn-caching',
          name: 'Global Caching & Edge Storage',
          shortName: 'Global Cache',
          description:
            'Tiered caching hierarchies, request coalescing (collapsed forwarding), stale-if-error, and cache stampede protection.',
          competencies: [
            'Eliminate thundering herds with singleflight/request coalescing',
            'Design globally replicated edge KV and cache invalidation planes',
          ],
          tags: ['cdn', 'caching', 'varnish', 'singleflight'],
        },
        {
          id: 'cloud-protocol-design',
          name: 'Custom Transport & Protocol Design',
          shortName: 'Protocol Design',
          description:
            'Designing state-machine-clean application or transport protocols with flow control, congestion awareness, and formal fuzzing.',
          competencies: [
            'Author RFC-grade wire specifications and reference implementations',
            'Fuzz protocol state machines for desynchronization and DoS bugs',
          ],
          tags: ['protocol-design', 'flow-control', 'rfc', 'transport'],
        },
      ],
      apex: {
        id: 'cloud-apex-networking',
        name: 'Networking & Protocols',
        shortName: 'Networking & Protocols',
        description:
          'Capstone mastery of internet protocols, global Anycast routing, overlay meshes, P2P systems, and high-throughput proxy engineering.',
        competencies: [
          'Design and debug mission-critical global networking planes and custom protocols',
          'Navigate seamlessly from raw packets to planetary-scale edge routing',
        ],
        tags: ['networking', 'protocols', 'edge', 'capstone'],
      },
    },
    {
      id: 'cloud-dist-systems',
      name: 'Distributed Systems',
      pillar: {
        id: 'cloud-time-ordering',
        name: 'Time, Clocks & Consistency Models',
        shortName: 'Clocks & CAP',
        description:
          'Lamport & vector clocks, Hybrid Logical Clocks (HLC), linearizability vs serializability vs causal consistency, and PACELC.',
        competencies: [
          'Articulate exact anomalies allowed by each consistency/isolation level',
          'Use logical clocks instead of unsynchronized wall clocks for ordering',
        ],
        tags: ['consistency', 'linearizability', 'hlc', 'cap-theorem'],
      },
      foundations: [
        {
          id: 'cloud-replication',
          name: 'Replication & Partitioning',
          shortName: 'Replication',
          description:
            'Leader-follower, multi-leader, Dynamo quorum replication, consistent hashing, range vs hash sharding, and online rebalancing.',
          competencies: [
            'Implement quorum read/write replication with read repair or anti-entropy',
            'Design shard keys that prevent hot partitions at scale',
          ],
          tags: ['sharding', 'replication', 'consistent-hashing', 'quorum'],
        },
        {
          id: 'cloud-messaging',
          name: 'Event-Driven Systems & Streaming',
          shortName: 'Event Streams',
          description:
            'Kafka/Redpanda partitioned logs, consumer groups, outbox pattern, idempotent consumers, backpressure, and stream processing (Flink).',
          competencies: [
            'Implement transactional outbox + idempotent consumers for exactly-once effects',
            'Build stateful windowed stream aggregations handling late events',
          ],
          tags: ['kafka', 'streaming', 'flink', 'event-driven', 'outbox'],
        },
      ],
      notable: {
        id: 'cloud-consensus',
        name: 'Consensus (Raft, Paxos & BFT)',
        shortName: 'Consensus',
        description:
          'Leader election, replicated state machines, log compaction/snapshots, Raft, Multi-Paxos, Viewstamped Replication, and HotStuff/BFT.',
        competencies: [
          'Implement a fault-tolerant Raft consensus engine passing partition tests',
          'Reason about split-brain prevention, fencing tokens, and quorum intersections',
        ],
        tags: ['raft', 'paxos', 'bft', 'consensus', 'replicated-log'],
      },
      specializations: [
        {
          id: 'cloud-dist-tx',
          name: 'Distributed Transactions & Workflows',
          shortName: 'Dist. Tx & Saga',
          description:
            'Two-Phase Commit (2PC), Percolator, Spanner TrueTime, Sagas, durable execution engines (Temporal), and distributed locks.',
          competencies: [
            'Build crash-recoverable multi-service workflows with compensating actions',
            'Understand why distributed locks require fencing tokens to stay safe',
          ],
          tags: ['2pc', 'saga', 'temporal', 'distributed-transactions'],
        },
        {
          id: 'cloud-crdts',
          name: 'CRDTs & Eventual Convergence',
          shortName: 'CRDTs',
          description:
            'State-based and operation-based CRDTs (G-Counter, LWW-Element-Set, RGA/Yjs/Automerge) for conflict-free collaborative state.',
          competencies: [
            'Implement convergent CRDT structures verified by property-based tests',
            'Build real-time collaborative editing without central lock contention',
          ],
          tags: ['crdt', 'yjs', 'automerge', 'collaborative'],
        },
        {
          id: 'cloud-observability',
          name: 'Distributed Tracing & Observability',
          shortName: 'Observability',
          description:
            'OpenTelemetry spans, context propagation, high-cardinality structured logs, RED/USE metrics, tail sampling, and SLO burn alerts.',
          competencies: [
            'Instrument services end-to-end with OpenTelemetry traces and metrics',
            'Correlate p99 latency spikes across microservices rapidly',
          ],
          tags: ['opentelemetry', 'tracing', 'prometheus', 'observability'],
        },
      ],
      mastery: [
        {
          id: 'cloud-sim-testing',
          name: 'Deterministic Simulation Testing',
          shortName: 'DST & Jepsen',
          description:
            'FoundationDB/TigerBeetle-style deterministic fault injection (network partitions, clock skew, disk flips) and Jepsen linearizability checks.',
          competencies: [
            'Build a seeded deterministic network/disk simulator to catch rare distributed bugs',
            'Verify linearizability histories with Porcupine/Knossos checkers',
          ],
          tags: ['dst', 'jepsen', 'chaos-engineering', 'simulation'],
        },
        {
          id: 'cloud-dist-storage',
          name: 'Distributed Storage & Object Systems',
          shortName: 'Dist. Storage',
          description:
            'Erasure coding (Reed-Solomon), distributed filesystems (Ceph/GFS), S3-compatible object stores, and metadata consensus planes.',
          competencies: [
            'Design durable erasure-coded storage balancing availability and disk overhead',
            'Separate control/metadata planes cleanly from high-bandwidth data planes',
          ],
          tags: ['ceph', 's3', 'erasure-coding', 'distributed-storage'],
        },
        {
          id: 'cloud-resilience',
          name: 'Fault Tolerance & Overload Control',
          shortName: 'Overload Ctrl',
          description:
            'Adaptive concurrency limits (Little’s Law), load shedding, bulkhead isolation, cell-based architectures, and gray-failure detection.',
          competencies: [
            'Prevent cascading metastable failures via priority load shedding',
            'Design blast-radius-isolated cellular architectures',
          ],
          tags: ['load-shedding', 'cells', 'resilience', 'metastable'],
        },
      ],
      apex: {
        id: 'cloud-apex-distributed',
        name: 'Distributed Systems Architecture',
        shortName: 'Distributed Systems',
        description:
          'Capstone mastery in consensus engines, deterministic simulation testing, distributed storage, and planetary-scale fault-tolerant architecture.',
        competencies: [
          'Build and verify distributed databases, queues, or coordination systems',
          'Prove system invariants under partitions, crashes, and extreme load',
        ],
        tags: ['distributed-systems', 'consensus', 'resilience', 'capstone'],
      },
    },
    {
      id: 'cloud-native-devops',
      name: 'Cloud Native & Platform Eng',
      pillar: {
        id: 'cloud-containers-ci',
        name: 'Containers, Builds & CI/CD',
        shortName: 'Docker & CI/CD',
        description:
          'Multi-stage OCI builds, BuildKit caching, hermetic pipelines, GitHub Actions/GitLab CI, artifact promotion, and progressive delivery.',
        competencies: [
          'Create minimal, reproducible, fast-building container images',
          'Automate build, test, security scan, and canary release pipelines',
        ],
        tags: ['docker', 'ci-cd', 'github-actions', 'containers'],
      },
      foundations: [
        {
          id: 'cloud-iac',
          name: 'Infrastructure as Code (IaC)',
          shortName: 'IaC / Terraform',
          description:
            'Declarative cloud provisioning with Terraform/OpenTofu, Pulumi, state locking, drift detection, and composable environment modules.',
          competencies: [
            'Provision reproducible multi-environment cloud stacks cleanly via IaC',
            'Manage remote state, blast radius, and zero-downtime infra refactors',
          ],
          tags: ['terraform', 'opentofu', 'pulumi', 'iac'],
        },
        {
          id: 'cloud-arch-aws-gcp',
          name: 'Cloud Platforms & Serverless',
          shortName: 'Cloud & FaaS',
          description:
            'Core primitives across AWS/GCP/Azure: compute, managed DBs, queues, object storage, serverless functions, and event bridges.',
          competencies: [
            'Select managed cloud building blocks balancing lock-in, ops toil, and cost',
            'Design event-driven serverless pipelines with dead-letter queues',
          ],
          tags: ['aws', 'gcp', 'serverless', 'cloud-architecture'],
        },
      ],
      notable: {
        id: 'cloud-kubernetes',
        name: 'Kubernetes & Orchestration',
        shortName: 'Kubernetes',
        description:
          'Control plane internals (apiserver, etcd, scheduler), Pods, Deployments, StatefulSets, Ingress/Gateway API, HPA/KEDA, and Helm.',
        competencies: [
          'Operate production clusters with PodDisruptionBudgets and graceful rollouts',
          'Debug CrashLoopBackOff, OOMKills, DNS issues, and scheduling constraints',
        ],
        tags: ['kubernetes', 'k8s', 'helm', 'orchestration'],
      },
      specializations: [
        {
          id: 'cloud-gitops',
          name: 'GitOps & Progressive Delivery',
          shortName: 'GitOps',
          description:
            'Declarative reconciliation with ArgoCD/Flux, automated canary analysis (Flagger/Rollouts), blue-green deploys, and instant rollbacks.',
          competencies: [
            'Manage multi-cluster state declaratively from Git with drift reconciliation',
            'Gate canary promotions automatically on live SLO metrics',
          ],
          tags: ['argocd', 'flux', 'gitops', 'canary'],
        },
        {
          id: 'cloud-k8s-operators',
          name: 'Custom Controllers & Operators',
          shortName: 'K8s Operators',
          description:
            'Extending Kubernetes via Custom Resource Definitions (CRDs), reconciliation loops, informers/caches, webhooks, and controller-runtime.',
          competencies: [
            'Write an idempotent Kubernetes operator in Go or Rust',
            'Design level-triggered reconciliation loops resilient to missed events',
          ],
          tags: ['operators', 'crd', 'controller-runtime', 'golang'],
        },
        {
          id: 'cloud-sre-slos',
          name: 'SRE, SLOs & Incident Management',
          shortName: 'SRE & SLOs',
          description:
            'Error budgets, multi-window burn-rate alerts, toil elimination, capacity planning, game days, and blameless postmortems.',
          competencies: [
            'Define user-centric SLIs/SLOs that eliminate noisy page fatigue',
            'Run structured chaos game days and measurable reliability reviews',
          ],
          tags: ['sre', 'slo', 'incident-management', 'reliability'],
        },
      ],
      mastery: [
        {
          id: 'cloud-multi-region',
          name: 'Multi-Region Active-Active & DR',
          shortName: 'Multi-Region',
          description:
            'RPO/RTO engineering, global traffic failover, cross-region data replication, automated regional evacuations, and backup drills.',
          competencies: [
            'Architect and test live regional failover under realistic traffic',
            'Automate continuous backup verification and restore drills',
          ],
          tags: ['multi-region', 'disaster-recovery', 'active-active'],
        },
        {
          id: 'cloud-platform-eng',
          name: 'Internal Developer Platforms (IDP)',
          shortName: 'Platform Eng',
          description:
            'Self-service golden paths, ephemeral preview environments, developer portals, hermetic build systems (Bazel/Nix), and DORA metrics.',
          competencies: [
            'Build self-service developer workflows that cut lead time from days to minutes',
            'Adopt Nix/Bazel for bit-for-bit reproducible dev and CI environments',
          ],
          tags: ['platform-engineering', 'nix', 'bazel', 'idp'],
        },
        {
          id: 'cloud-finops',
          name: 'FinOps, Efficiency & Green Compute',
          shortName: 'FinOps & Perf',
          description:
            'Unit-cost attribution, autoscaling right-sizing (Karpenter), spot/preemptible orchestration, storage tiering, and carbon-aware scheduling.',
          competencies: [
            'Instrument cost-per-request metrics and cut cloud waste by 40%+',
            'Run fault-tolerant spot fleets with automated graceful interruption handling',
          ],
          tags: ['finops', 'karpenter', 'cost-optimization', 'efficiency'],
        },
      ],
      apex: {
        id: 'cloud-apex-devops',
        name: 'Cloud Native & Platform Eng',
        shortName: 'Cloud Native & DevOps',
        description:
          'Capstone mastery in Kubernetes platforms, GitOps, multi-region SRE, reproducible builds, and self-service developer infrastructure.',
        competencies: [
          'Architect reliable, cost-efficient, self-service cloud infrastructure at scale',
          'Balance deployment velocity with strong SLO reliability guarantees',
        ],
        tags: ['cloud-native', 'devops', 'sre', 'capstone'],
      },
    },
  ],
};
