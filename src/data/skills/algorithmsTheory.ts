import type { DomainSeed } from '../../types/skill';

export const ALGORITHMS_THEORY_DOMAIN: DomainSeed = {
  domainId: 'algorithms-theory',
  gateway: {
    id: 'algo-gateway',
    name: 'Discrete Math & Data Structures',
    shortName: 'Algo & DS Core',
    description:
      'Asymptotic complexity (Big-O/Theta/Amortized), discrete logic, induction, arrays, hash tables, trees, heaps, and graph representations.',
    competencies: [
      'Analyze exact time and space trade-offs including amortized bounds',
      'Implement core data structures cleanly from scratch with invariants',
      'Prove correctness using loop invariants and structural induction',
    ],
    tags: ['algorithms', 'data-structures', 'discrete-math', 'big-o'],
  },
  branches: [
    {
      id: 'algo-complexity',
      name: 'Algorithms & Complexity',
      pillar: {
        id: 'algo-graphs',
        name: 'Graph Algorithms & Network Flows',
        shortName: 'Graph Algos',
        description:
          'BFS/DFS, topological sort, Tarjan SCCs, Dijkstra/A*/Bellman-Ford, MSTs (Kruskal/Prim), bipartite matching, and max-flow/min-cut.',
        competencies: [
          'Model real-world scheduling and routing problems as graph/flow networks',
          'Implement Dinic max-flow, Tarjan SCC, and heuristic A* search cleanly',
        ],
        tags: ['graphs', 'dijkstra', 'max-flow', 'astar', 'scc'],
      },
      foundations: [
        {
          id: 'algo-dp-greedy',
          name: 'Dynamic Programming & Greedy Proofs',
          shortName: 'DP & Greedy',
          description:
            'Optimal substructure, state compression, bitmask/tree/interval DP, exchange-argument greedy proofs, and divide-and-conquer.',
          competencies: [
            'Formulate clean state transitions and optimize memory dimensions',
            'Prove when greedy choices hold vs when DP is required',
          ],
          tags: ['dynamic-programming', 'greedy', 'memoization'],
        },
        {
          id: 'algo-trees-queries',
          name: 'Advanced Trees & Range Queries',
          shortName: 'Segment Trees',
          description:
            'Balanced BSTs (AVL, Red-Black, Treaps), Segment Trees with lazy propagation, Fenwick (BIT), Disjoint-Set Union, and persistent trees.',
          competencies: [
            'Implement lazy segment trees, Fenwick trees, and path-compressed DSU',
            'Build persistent immutable data structures with structural sharing',
          ],
          tags: ['segment-tree', 'fenwick', 'treap', 'dsu', 'balanced-bst'],
        },
      ],
      notable: {
        id: 'algo-strings-geom',
        name: 'Stringology & Computational Geometry',
        shortName: 'Strings & Geom',
        description:
          'KMP, Z-algorithm, Aho-Corasick, Suffix Arrays/Automata, Convex Hull, sweep-line intersections, Voronoi diagrams, and R-trees/KD-trees.',
        competencies: [
          'Build fast multi-pattern text matchers and full-text suffix indices',
          'Solve 2D/3D spatial queries robustly using sweep lines and spatial trees',
        ],
        tags: ['suffix-array', 'kmp', 'convex-hull', 'kd-tree', 'geometry'],
      },
      specializations: [
        {
          id: 'algo-randomized',
          name: 'Randomized & Streaming Algorithms',
          shortName: 'Probabilistic',
          description:
            'Bloom/Cuckoo filters, HyperLogLog, Count-Min Sketch, reservoir sampling, skip lists, MinHash/LSH, and Las Vegas vs Monte Carlo bounds.',
          competencies: [
            'Implement HyperLogLog, Bloom filters, or LSH for sub-linear memory analytics',
            'Calculate exact false-positive error bounds analytically',
          ],
          tags: ['bloom-filter', 'hyperloglog', 'lsh', 'streaming', 'sketching'],
        },
        {
          id: 'algo-np-approx',
          name: 'NP-Completeness & Approximation',
          shortName: 'NP & Approx',
          description:
            'Polynomial reductions, P vs NP, PTAS, LP relaxation & rounding, primal-dual algorithms, and parameterized (FPT) complexity.',
          competencies: [
            'Prove NP-hardness via clean reductions and pick practical approximation bounds',
            'Apply LP rounding or branch-and-bound to intractable optimization problems',
          ],
          tags: ['np-complete', 'approximation', 'complexity-theory', 'reductions'],
        },
        {
          id: 'algo-heuristics-sat',
          name: 'SAT/SMT Solvers & Metaheuristics',
          shortName: 'SAT & Solvers',
          description:
            'CDCL SAT solving, Z3 SMT constraints, Simulated Annealing, Tabu Search, Genetic Algorithms, and Constraint Programming (OR-Tools).',
          competencies: [
            'Encode scheduling, routing, or verification puzzles into SAT/SMT constraints',
            'Build high-scoring heuristic solvers for large combinatorial search spaces',
          ],
          tags: ['sat', 'smt', 'z3', 'constraint-programming', 'metaheuristics'],
        },
      ],
      mastery: [
        {
          id: 'algo-compression',
          name: 'Information Theory & Compression',
          shortName: 'Compression',
          description:
            'Shannon entropy, Huffman, Arithmetic & ANS (zstd) coding, LZ77/LZMA, Burrows-Wheeler Transform, and error-correcting codes (LDPC/RS).',
          competencies: [
            'Implement a lossless compressor combining LZ77 with Huffman or tANS',
            'Understand Reed-Solomon erasure coding and channel capacity bounds',
          ],
          tags: ['compression', 'ans', 'lz77', 'huffman', 'information-theory'],
        },
        {
          id: 'algo-external-cache',
          name: 'Cache-Oblivious & External Memory',
          shortName: 'External Mem',
          description:
            'I/O-model complexity, external merge sort, cache-oblivious matrix transpose, Van Emde Boas layouts, and succinct data structures (Roaring/Wavelet).',
          competencies: [
            'Sort and join datasets 10x larger than RAM with minimal disk I/O',
            'Use rank/select bitvectors and compressed succinct indices',
          ],
          tags: ['cache-oblivious', 'succinct', 'external-sort', 'roaring'],
        },
        {
          id: 'algo-parallel-algos',
          name: 'Parallel & Work-Span Algorithms',
          shortName: 'Parallel Algos',
          description:
            'PRAM/DAG work-span analysis, parallel prefix scan, parallel radix sort, work-stealing schedulers (Rayon/Cilk), and deterministic parallelism.',
          competencies: [
            'Design low-span parallel algorithms achieving near-linear multi-core scaling',
            'Prove absence of data races and determinism in parallel graph algorithms',
          ],
          tags: ['parallel-algorithms', 'work-span', 'prefix-scan', 'rayon'],
        },
      ],
      apex: {
        id: 'algo-apex-complexity',
        name: 'Algorithms & Complexity',
        shortName: 'Algorithms & Complexity',
        description:
          'Capstone mastery in algorithmic design, probabilistic sketching, compression, solvers, and provably optimal high-performance computation.',
        competencies: [
          'Invent or adapt optimal algorithms for novel engineering bottlenecks',
          'Unite mathematical rigor with cache-conscious implementation speed',
        ],
        tags: ['algorithms', 'complexity', 'theory', 'capstone'],
      },
    },
    {
      id: 'algo-formal-theory',
      name: 'Formal Methods & Theory',
      pillar: {
        id: 'algo-automata',
        name: 'Automata, Grammars & Computability',
        shortName: 'Automata',
        description:
          'DFA/NFA equivalence, regex engines without catastrophic backtracking (Thompson/Glushkov), pushdown automata, Turing machines, and Rice’s theorem.',
        competencies: [
          'Build a guaranteed linear-time regex engine via Thompson NFA/DFA',
          'Identify undecidable problems and boundaries of formal language classes',
        ],
        tags: ['automata', 'regex', 'turing', 'computability', 'grammars'],
      },
      foundations: [
        {
          id: 'algo-lambda-fp',
          name: 'Lambda Calculus & Functional Prog.',
          shortName: 'Lambda & FP',
          description:
            'Untyped & simply-typed lambda calculus, algebraic data types, parametric polymorphism, purity, functors, monads, and effect systems.',
          competencies: [
            'Model complex domains cleanly with algebraic types and total functions',
            'Implement a lambda-calculus reducer and Hindley-Milner type inferrer',
          ],
          tags: ['lambda-calculus', 'fp', 'haskell', 'ocaml', 'adts'],
        },
        {
          id: 'algo-logic-prop',
          name: 'Property Testing & Program Logic',
          shortName: 'Prop Testing',
          description:
            'Hoare logic, preconditions/postconditions, loop invariants, QuickCheck/Hypothesis shrinking, and stateful model-based testing.',
          competencies: [
            'Write shrinking property-based tests that find edge cases humans miss',
            'Verify stateful implementations against a simple reference model',
          ],
          tags: ['property-testing', 'quickcheck', 'hoare-logic', 'invariants'],
        },
      ],
      notable: {
        id: 'algo-type-theory',
        name: 'Type Theory & Curry-Howard',
        shortName: 'Type Theory',
        description:
          'System F, linear & affine types (Rust ownership roots), session types, dependent types, and propositions-as-types correspondence.',
        competencies: [
          'Encode protocol state machines and resource safety directly into types',
          'Understand dependent types, variance, and soundness proofs (progress/preservation)',
        ],
        tags: ['type-theory', 'curry-howard', 'linear-types', 'dependent-types'],
      },
      specializations: [
        {
          id: 'algo-tla-modelcheck',
          name: 'Model Checking (TLA+ & Alloy)',
          shortName: 'TLA+ / Alloy',
          description:
            'Writing temporal logic specifications (safety & liveness) to exhaustively verify concurrent and distributed designs before writing code.',
          competencies: [
            'Specify a distributed protocol in TLA+ and catch liveness/safety counterexamples',
            'Model relational domain constraints in Alloy',
          ],
          tags: ['tla+', 'alloy', 'model-checking', 'temporal-logic'],
        },
        {
          id: 'algo-proof-assistants',
          name: 'Proof Assistants (Lean 4 / Coq)',
          shortName: 'Lean 4 / Coq',
          description:
            'Machine-checked mathematical proofs and certified software extraction using Lean 4, Rocq (Coq), Isabelle, or Agda.',
          competencies: [
            'Prove correctness of non-trivial algorithms or data structures in Lean 4/Coq',
            'Use tactics, inductive predicates, and dependent elimination fluently',
          ],
          tags: ['lean4', 'coq', 'agda', 'theorem-proving', 'certified'],
        },
        {
          id: 'algo-abstract-interp',
          name: 'Program Verification & Abstract Interp.',
          shortName: 'Static Verify',
          description:
            'Symbolic execution (KLEE), abstract interpretation lattices, Dafny/Verus verified code, and separation logic for pointer programs.',
          competencies: [
            'Verify memory and functional invariants of Rust/C code with Verus/Kani/Dafny',
            'Use symbolic execution to generate high-coverage inputs automatically',
          ],
          tags: ['dafny', 'verus', 'kani', 'symbolic-execution', 'separation-logic'],
        },
      ],
      mastery: [
        {
          id: 'algo-category-theory',
          name: 'Applied Category Theory in CS',
          shortName: 'Category Theory',
          description:
            'Functors, natural transformations, adjunctions, optics/lenses, free monads, and compositional semantics for software & databases.',
          competencies: [
            'Apply compositional abstractions (optics, profunctors, monoidal categories) pragmatically',
            'Reason algebraically about program equivalence and refactoring laws',
          ],
          tags: ['category-theory', 'optics', 'algebraic-effects', 'semantics'],
        },
        {
          id: 'algo-quantum',
          name: 'Quantum Computing & Algorithms',
          shortName: 'Quantum CS',
          description:
            'Qubits, superposition, entanglement, quantum circuits (Qiskit), Grover search, Quantum Fourier Transform, Shor, and error correction.',
          competencies: [
            'Simulate and construct multi-qubit quantum circuits with Qiskit/Cirq',
            'Explain surface codes and asymptotic speedups vs classical baselines',
          ],
          tags: ['quantum', 'qiskit', 'grover', 'shor', 'qec'],
        },
        {
          id: 'algo-verified-systems',
          name: 'Formally Verified Systems',
          shortName: 'Verified Sys',
          description:
            'End-to-end machine-checked compilers (CompCert), verified kernels (seL4), and verified cryptographic libraries (HACL*/Fiat-Crypto).',
          competencies: [
            'Bridge formal specifications down to executable zero-bug systems artifacts',
            'Combine SMT automation with interactive proof obligations cleanly',
          ],
          tags: ['compcert', 'verified-systems', 'formal-methods'],
        },
      ],
      apex: {
        id: 'algo-apex-formal',
        name: 'Formal Methods & CS Theory',
        shortName: 'Formal Methods & Theory',
        description:
          'Capstone mastery in type theory, formal specification (TLA+), interactive theorem proving (Lean/Coq), verified systems, and quantum computing.',
        competencies: [
          'Prove critical system invariants mathematically before a single bug ships',
          'Apply deep theoretical computer science directly to engineering craft',
        ],
        tags: ['formal-methods', 'type-theory', 'verification', 'capstone'],
      },
    },
    {
      id: 'algo-databases-arch',
      name: 'Databases & Software Architecture',
      pillar: {
        id: 'algo-sql-relational',
        name: 'Relational Theory & SQL Mastery',
        shortName: 'SQL & Modeling',
        description:
          'Relational algebra, normalization vs strategic denormalization, CTEs, window functions, indexing strategies, and EXPLAIN plan analysis.',
        competencies: [
          'Model clean relational schemas with strong constraints and composite indices',
          'Read PostgreSQL EXPLAIN ANALYZE plans to eliminate sequential scan bottlenecks',
        ],
        tags: ['sql', 'postgresql', 'relational', 'indexing', 'modeling'],
      },
      foundations: [
        {
          id: 'algo-storage-engines',
          name: 'Storage Engines (B-Trees & LSMs)',
          shortName: 'B-Tree & LSM',
          description:
            'Slotted pages, buffer pool managers, B+Trees, Write-Ahead Logging (WAL), LSM-trees, SSTables, compaction, and write amplification.',
          competencies: [
            'Build an embedded key-value store (B+Tree or LSM-tree) with crash-safe WAL',
            'Contrast read/write/space amplification across storage architectures',
          ],
          tags: ['btree', 'lsm-tree', 'wal', 'storage-engine', 'rocksdb'],
        },
        {
          id: 'algo-clean-arch',
          name: 'Software Design & Domain Modeling',
          shortName: 'Software Arch',
          description:
            'Cohesion & coupling, hexagonal/ports-and-adapters, Domain-Driven Design bounded contexts, API evolution, and refactoring legacy code.',
          competencies: [
            'Decompose complex domains into crisp, testable, loosely coupled modules',
            'Write clear Architecture Decision Records (ADRs) weighing trade-offs',
          ],
          tags: ['ddd', 'architecture', 'hexagonal', 'refactoring', 'adr'],
        },
      ],
      notable: {
        id: 'algo-tx-mvcc',
        name: 'Transactions, MVCC & Isolation',
        shortName: 'ACID & MVCC',
        description:
          '2PL vs Optimistic Concurrency Control, Multi-Version Concurrency Control, Snapshot Isolation vs SSI, ARIES recovery, and write skew.',
        competencies: [
          'Prevent lost updates, phantom reads, and write skew anomalies in production',
          'Explain how PostgreSQL MVCC tuple visibility and VACUUM operate',
        ],
        tags: ['mvcc', 'acid', 'transactions', 'isolation', 'aries'],
      },
      specializations: [
        {
          id: 'algo-query-opt',
          name: 'Query Planning & Vectorized Execution',
          shortName: 'Query Engines',
          description:
            'Cost-based optimizers (Volcano/Cascades), join algorithms (hash, merge, nested loop), columnar SIMD execution (DuckDB/Arrow), and JIT SQL.',
          competencies: [
            'Build a mini SQL query planner and vectorized columnar executor',
            'Leverage Apache Arrow zero-copy memory layouts for analytics',
          ],
          tags: ['query-optimizer', 'duckdb', 'arrow', 'columnar', 'olap'],
        },
        {
          id: 'algo-nosql-specialized',
          name: 'Specialized DBs (Graph, TS, Search)',
          shortName: 'NoSQL & Search',
          description:
            'Inverted indices (Lucene/Tantivy), time-series compression (Gorilla), graph traversals, geospatial PostGIS, and in-memory Redis engines.',
          competencies: [
            'Build a full-text inverted index with BM25 scoring from scratch',
            'Choose the right specialized store (and know when Postgres is enough)',
          ],
          tags: ['lucene', 'bm25', 'timeseries', 'redis', 'postgis'],
        },
        {
          id: 'algo-data-eng',
          name: 'Data Engineering & Lakehouse Arch',
          shortName: 'Lakehouses',
          description:
            'Parquet/Iceberg/Delta table formats, CDC (Debezium), incremental dbt transforms, Spark/Polars/DataFusion, and data quality contracts.',
          competencies: [
            'Build idempotent, schema-enforced analytical pipelines over Parquet/Iceberg',
            'Stream transactional CDC changes cleanly into analytical stores',
          ],
          tags: ['iceberg', 'parquet', 'dbt', 'cdc', 'data-engineering'],
        },
      ],
      mastery: [
        {
          id: 'algo-custom-db',
          name: 'Database Internals From Scratch',
          shortName: 'Custom RDBMS',
          description:
            'Integrating parser, binder, cost optimizer, buffer pool, B+Tree/LSM, WAL recovery, and MVCC into a working multi-client database.',
          competencies: [
            'Build a crash-safe SQL or transactional KV database passing acid tests',
            'Benchmark throughput and tail latency under concurrent workloads',
          ],
          tags: ['database-internals', 'sqlite', 'postgres', 'rdbms'],
        },
        {
          id: 'algo-newsql',
          name: 'Distributed SQL & Cloud Databases',
          shortName: 'NewSQL / CloudDB',
          description:
            'Shared-nothing distributed SQL (CockroachDB/TiDB/Spanner) and decoupled storage/compute (Neon/Aurora) architectures.',
          competencies: [
            'Explain distributed Raft range splitting and cross-shard transaction commit',
            'Design decoupled log-is-the-database cloud storage architectures',
          ],
          tags: ['newsql', 'cockroachdb', 'neon', 'spanner'],
        },
        {
          id: 'algo-incremental-comp',
          name: 'Incremental View Maintenance (IVM)',
          shortName: 'Streaming SQL',
          description:
            'Differential Dataflow, DBSP, Materialize-style real-time SQL views updating in milliseconds on continuous mutations.',
          competencies: [
            'Understand algebraic Z-set differentiation for incremental joins and aggregates',
            'Serve sub-10ms live analytical views over mutating operational streams',
          ],
          tags: ['ivm', 'differential-dataflow', 'dbsp', 'streaming-sql'],
        },
      ],
      apex: {
        id: 'algo-apex-databases',
        name: 'Databases & Software Architecture',
        shortName: 'Databases & Software Arch',
        description:
          'Capstone mastery in storage engines, query optimizers, transactional concurrency control, lakehouses, and enduring software architecture.',
        competencies: [
          'Build or tune database engines and complex data-intensive applications',
          'Make high-leverage architectural decisions that stay clean for years',
        ],
        tags: ['databases', 'storage', 'architecture', 'capstone'],
      },
    },
  ],
};
