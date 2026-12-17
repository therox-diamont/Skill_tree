import type { DomainId } from '../types/skill';

export interface CuratedQuizItem {
  id: string;
  domainId: DomainId;
  tags: string[];
  prompt: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
}

/**
 * Curated technical CS mastery question bank across all 9 Atlas domains + Core.
 * Combined with live GitHub repository inspection questions to form an 8–10 question
 * Skill Verification Quiz before promoting a pre-validated node to Proven.
 */
export const CURATED_QUIZ_BANK: CuratedQuizItem[] = [
  // =========================================================================
  // CORE CS FUNDAMENTALS
  // =========================================================================
  {
    id: 'core-bigo',
    domainId: 'core',
    tags: ['complexity', 'algorithms', 'data-structures', 'fundamentals'],
    prompt: 'What is the worst-case time complexity of binary search on a sorted array of N elements?',
    correct: 'O(log N) because each comparison halves the remaining search interval',
    distractors: [
      'O(N) because the midpoint must be recomputed linearly from index 0',
      'O(1) because sorted arrays support direct hash indexing',
      'O(N log N) because the array must be recursively merged on each lookup',
    ],
    explanation: 'Binary search discards half the search space on each step, requiring at most ⌈log₂(N + 1)⌉ comparisons.',
  },
  {
    id: 'core-stack-heap',
    domainId: 'core',
    tags: ['memory', 'stack', 'heap', 'systems', 'fundamentals'],
    prompt: 'Which key property distinguishes stack memory from heap memory in most compiled runtimes?',
    correct: 'Stack frames are allocated and freed automatically in LIFO order on function call/return',
    distractors: [
      'Heap memory is always faster to allocate because it never requires synchronization or bookkeeping',
      'Stack memory persists after the owning thread exits so other threads can reclaim it later',
      'Heap allocations cannot store pointers to other heap objects',
    ],
    explanation: 'Stack allocation merely moves the stack pointer in LIFO order, whereas heap allocation tracks dynamic lifetimes across scopes.',
  },
  {
    id: 'core-hash-collision',
    domainId: 'core',
    tags: ['hash', 'data-structures', 'maps', 'fundamentals'],
    prompt: 'What happens to average hash table lookup complexity if the load factor grows unbounded without resizing?',
    correct: 'Lookup degrades toward O(N) due to long collision chains or probe sequences',
    distractors: [
      'Lookup stays strictly O(1) as long as the hash function outputs 64-bit integers',
      'Lookup improves to O(log log N) because buckets stay hot in L1 cache',
      'The hash table automatically converts collisions into balanced binary trees in all languages',
    ],
    explanation: 'Without rehashing to keep load factor bounded, collisions accumulate linearly inside buckets or probe clusters.',
  },
  {
    id: 'core-float-precision',
    domainId: 'core',
    tags: ['ieee754', 'binary', 'numbers', 'fundamentals'],
    prompt: 'Why does 0.1 + 0.2 !== 0.3 in IEEE-754 binary floating-point arithmetic?',
    correct: '0.1 and 0.2 are repeating fractions in base 2 and suffer rounding error when stored in binary',
    distractors: [
      'Floating-point CPUs truncate all decimals after the second significant bit',
      'IEEE-754 forbids representing numbers smaller than 0.25 without fixed-point scaling',
      'The + operator converts operands to 32-bit signed integers before adding',
    ],
    explanation: 'Just as 1/3 repeats in base 10, 1/10 and 2/10 repeat infinitely in base 2, introducing a tiny representation error.',
  },

  // =========================================================================
  // WEB & UI ENGINEERING
  // =========================================================================
  {
    id: 'web-event-loop',
    domainId: 'web-ui',
    tags: ['javascript', 'typescript', 'async', 'event-loop', 'promises', 'web-js-ts'],
    prompt: 'In the browser JavaScript event loop, which queue drains completely before the next macrotask (like setTimeout) executes?',
    correct: 'The microtask queue (Promise .then callbacks, queueMicrotask, MutationObserver)',
    distractors: [
      'The animation frame queue (requestAnimationFrame) always drains before Promise callbacks',
      'The Web Worker message queue always preempts synchronous call stack execution',
      'setTimeout(..., 0) callbacks always execute before resolved Promise handlers',
    ],
    explanation: 'After each task clears the call stack, the engine drains the entire microtask queue before rendering or starting the next macrotask.',
  },
  {
    id: 'web-react-keys',
    domainId: 'web-ui',
    tags: ['react', 'component', 'reconciliation', 'vdom', 'web-component-model'],
    prompt: 'Why is using an array index as a React list key problematic when items are reordered, inserted, or deleted?',
    correct: 'React matches component instances by key, causing local state and DOM nodes to attach to the wrong item',
    distractors: [
      'React refuses to compile JSX when a numeric index is passed to the key prop',
      'Array index keys disable CSS transitions across the entire document',
      'React converts index keys into global window variables causing memory leaks',
    ],
    explanation: 'Stable unique IDs let reconciliation track identity across reorderings instead of reusing state on shifted indices.',
  },
  {
    id: 'web-canvas-dpr',
    domainId: 'web-ui',
    tags: ['canvas', 'svg', 'hidpi', 'rendering', 'web-canvas-svg'],
    prompt: 'How do you keep an HTML5 <canvas> razor-sharp on HiDPI (Retina) displays without distorting layout coordinates?',
    correct: 'Multiply canvas.width/height by devicePixelRatio while keeping CSS size in logical pixels and scaling ctx.setTransform',
    distractors: [
      'Set image-rendering: pixelated in CSS and halve the canvas backing buffer',
      'Draw every stroke twice with a 0.5px blur filter',
      'Use CSS transform: scale(2) on the parent container without changing the canvas buffer',
    ],
    explanation: 'Matching the backing store to CSS pixels × DPR and scaling the 2D context preserves crisp vector strokes and crisp text.',
  },
  {
    id: 'web-cors-preflight',
    domainId: 'web-ui',
    tags: ['http', 'api', 'rest', 'cors', 'fetch', 'web-http-apis'],
    prompt: 'When does a browser send a CORS preflight OPTIONS request before a cross-origin fetch()?',
    correct: 'When using non-simple methods (like PUT/DELETE) or custom headers (like Authorization or application/json Content-Type)',
    distractors: [
      'On every same-origin GET request to verify TLS certificate pinning',
      'Only when the server responds with HTTP 500 Internal Server Error',
      'Whenever the response payload is larger than 64 KB',
    ],
    explanation: 'Browsers protect servers from unintended cross-origin side effects by checking Access-Control-Allow-* headers via OPTIONS first.',
  },
  {
    id: 'web-pwa-sw',
    domainId: 'web-ui',
    tags: ['pwa', 'service-worker', 'offline', 'cache', 'web-pwa-apis'],
    prompt: 'What is a key difference between a Stale-While-Revalidate strategy and a Network-First strategy in a Service Worker?',
    correct: 'Stale-While-Revalidate serves cached content immediately while updating the cache in the background; Network-First waits for the network before falling back to cache',
    distractors: [
      'Network-First never stores anything in CacheStorage even after a successful response',
      'Stale-While-Revalidate only works over unencrypted HTTP connections',
      'Service Workers can directly manipulate the page DOM to replace stale HTML elements',
    ],
    explanation: 'Stale-While-Revalidate optimizes perceived speed for assets, while Network-First prioritizes freshness for dynamic data.',
  },
  {
    id: 'web-ssr-hydration',
    domainId: 'web-ui',
    tags: ['ssr', 'nextjs', 'hydration', 'rendering', 'web-rendering-strategies'],
    prompt: 'What does "hydration" accomplish in a server-side rendered (SSR) web application?',
    correct: 'Client-side JavaScript attaches event listeners and reactive state to existing server-rendered HTML without recreating the DOM',
    distractors: [
      'The server compresses CSS files with Brotli before sending them over HTTP/3',
      'The browser discards the server HTML and fetches raw SQL rows from the database',
      'WebAssembly compiles HTML templates into native GPU shaders at build time',
    ],
    explanation: 'Hydration bridges fast initial HTML paint from SSR with full client-side interactivity.',
  },
  {
    id: 'web-a11y-aria',
    domainId: 'web-ui',
    tags: ['accessibility', 'a11y', 'html', 'dom', 'css'],
    prompt: 'What is the First Rule of ARIA when building accessible interactive UI controls?',
    correct: 'Prefer native semantic HTML elements (<button>, <a href>, <input>) over adding ARIA roles to generic <div> elements',
    distractors: [
      'Add tabindex="0" and role="application" to every container on the page',
      'Hide visual focus outlines so keyboard navigation matches mouse aesthetics',
      'Duplicate every heading inside aria-label attributes for screen readers',
    ],
    explanation: 'Native HTML controls ship with built-in keyboard handling, focus behavior, and screen-reader semantics.',
  },

  // =========================================================================
  // SYSTEMS & OS
  // =========================================================================
  {
    id: 'sys-rust-borrow',
    domainId: 'systems-os',
    tags: ['rust', 'memory', 'ownership', 'borrow', 'sys-c-cpp-rust'],
    prompt: 'Which aliasing invariant does Rust’s borrow checker enforce at compile time to prevent data races?',
    correct: 'Either any number of immutable references (&T) OR exactly one mutable reference (&mut T) may exist at the same time',
    distractors: [
      'All heap allocations must be wrapped in a stop-the-world garbage collector',
      'Functions may return references to local stack variables as long as they are marked pub',
      'Mutable references can be freely duplicated across threads without synchronization',
    ],
    explanation: 'Aliasing XOR Mutability prevents iterator invalidation, use-after-free, and unsynchronized concurrent writes.',
  },
  {
    id: 'sys-virtual-memory',
    domainId: 'systems-os',
    tags: ['os', 'kernel', 'memory', 'paging', 'tlb', 'sys-custom-os'],
    prompt: 'What is the primary role of the Translation Lookaside Buffer (TLB) in a modern CPU?',
    correct: 'It caches recent virtual-to-physical page translations so memory accesses avoid walking multi-level page tables',
    distractors: [
      'It stores user-space environment variables passed to execve()',
      'It compresses swap files on disk when physical RAM is exhausted',
      'It enforces TCP congestion control inside the network interface card',
    ],
    explanation: 'Page-table walks require multiple RAM accesses; the TLB makes virtual address translation fast in the common case.',
  },
  {
    id: 'sys-deadlock-conds',
    domainId: 'systems-os',
    tags: ['concurrency', 'threads', 'mutex', 'deadlock', 'os'],
    prompt: 'Which practical discipline breaks the "circular wait" Coffman condition to prevent lock-ordering deadlocks?',
    correct: 'Always acquire multiple mutexes in a globally consistent canonical order across all threads',
    distractors: [
      'Replace every mutex with busy-waiting spinlocks on a single-core CPU',
      'Disable compiler optimizations with -O0 so lock acquisitions happen more slowly',
      'Allocate mutexes on the thread stack instead of shared memory',
    ],
    explanation: 'Enforcing a strict lock hierarchy makes a cycle in the wait-for graph impossible.',
  },
  {
    id: 'sys-ast-compiler',
    domainId: 'systems-os',
    tags: ['compiler', 'parser', 'lexer', 'ast', 'llvm', 'sys-parsing-ast'],
    prompt: 'In a traditional compiler pipeline, what is the distinction between lexical analysis (lexing) and parsing?',
    correct: 'Lexing groups raw characters into tokens; parsing builds a structured syntax tree (AST) according to grammar rules',
    distractors: [
      'Lexing allocates CPU registers while parsing links external dynamic libraries',
      'Parsing runs only at runtime inside the OS loader, whereas lexing runs at compile time',
      'Lexing eliminates dead code while parsing converts IR directly into ELF headers',
    ],
    explanation: 'Separating regular token scanning from context-free grammar parsing keeps compilers modular and easier to maintain.',
  },
  {
    id: 'sys-fsync-atomic',
    domainId: 'systems-os',
    tags: ['filesystem', 'storage', 'io', 'durability', 'rust', 'c', 'cpp'],
    prompt: 'Why do crash-safe desktop apps write to a temporary file, call fsync(), and atomically rename() over the target file?',
    correct: 'So a power loss or crash mid-write never leaves the main file half-written or corrupted',
    distractors: [
      'Because rename() automatically encrypts the file with AES-256 on POSIX systems',
      'Because operating systems forbid overwriting an existing file more than once per session',
      'Because fsync() compresses JSON payloads into binary format',
    ],
    explanation: 'Atomic rename swaps directory metadata in one step after data is flushed to stable storage.',
  },
  {
    id: 'sys-cache-locality',
    domainId: 'systems-os',
    tags: ['performance', 'cpu', 'cache', 'c', 'cpp', 'rust', 'gpu'],
    prompt: 'Why is iterating over a contiguous array (Struct of Arrays / Vec<T>) typically much faster than traversing a pointer-chasing linked list?',
    correct: 'Contiguous layouts maximize spatial locality, CPU cache-line utilization, and hardware prefetching',
    distractors: [
      'Linked lists cannot be allocated inside 64-bit virtual address spaces',
      'CPUs execute integer addition faster on stack arrays than on heap pointers',
      'Arrays automatically parallelize loops across all CPU cores without threads',
    ],
    explanation: 'Each 64-byte cache line brings adjacent array elements together, avoiding expensive L3/DRAM pointer-chasing stalls.',
  },

  // =========================================================================
  // DATA & AI
  // =========================================================================
  {
    id: 'ai-data-leakage',
    domainId: 'data-ai',
    tags: ['ml', 'machine-learning', 'validation', 'sklearn', 'ai-classical-ml'],
    prompt: 'What causes target/data leakage when normalizing features before splitting a dataset into train and test sets?',
    correct: 'Statistics (mean/variance) computed on the full dataset leak test-set distribution information into training',
    distractors: [
      'StandardScaler deletes rows containing negative values during the split',
      'Floating-point normalization overflows 64-bit integers during cross-validation',
      'Test labels are overwritten with training labels in memory',
    ],
    explanation: 'Fit scalers, imputers, and encoders strictly on training folds, then transform validation and test sets with those fitted parameters.',
  },
  {
    id: 'ai-attention-scaling',
    domainId: 'data-ai',
    tags: ['llm', 'transformer', 'attention', 'deep-learning', 'ai-llm-engineering', 'ai-neural-foundations'],
    prompt: 'In scaled dot-product attention, why are query-key dot products divided by √d_k before applying softmax?',
    correct: 'To keep dot-product variance near 1 so softmax does not saturate into tiny vanishing gradients for large d_k',
    distractors: [
      'To reduce attention time complexity from O(N²) to O(N)',
      'To force all attention weights to be strictly negative before ReLU',
      'To convert token IDs into positional sinusoids',
    ],
    explanation: 'Without 1/√d_k scaling, large inner products push softmax into near one-hot saturation regions with near-zero gradients.',
  },
  {
    id: 'ai-rag-grounding',
    domainId: 'data-ai',
    tags: ['rag', 'llm', 'embeddings', 'vector', 'agents', 'ai-llm-engineering'],
    prompt: 'What is the main advantage of Retrieval-Augmented Generation (RAG) over purely relying on parametric LLM weights?',
    correct: 'It grounds answers in up-to-date, verifiable external documents without retraining model weights',
    distractors: [
      'It eliminates the need for tokenization and context window limits altogether',
      'It guarantees 0% hallucination even when the retrieved chunks are irrelevant',
      'It reduces model inference latency to zero by bypassing transformer layers',
    ],
    explanation: 'RAG injects fresh domain context at query time, improving factuality and enabling source attribution.',
  },
  {
    id: 'ai-bias-variance',
    domainId: 'data-ai',
    tags: ['ml', 'overfitting', 'regularization', 'statistics', 'ai-classical-ml'],
    prompt: 'A model achieves 99.5% training accuracy but only 61% validation accuracy. Which diagnosis and remedy fit best?',
    correct: 'High variance (overfitting) — add regularization, simplify the model, or gather more diverse training data',
    distractors: [
      'High bias (underfitting) — remove regularization and train for 10× more epochs on the same features',
      'Label imbalance — set the learning rate to 0 so weights never diverge',
      'Gradient explosion — duplicate every row in the training split',
    ],
    explanation: 'A large generalization gap between train and validation metrics indicates overfitting to training noise.',
  },
  {
    id: 'ai-precision-recall',
    domainId: 'data-ai',
    tags: ['metrics', 'classification', 'data-science', 'ml', 'python'],
    prompt: 'Why is raw accuracy misleading on a fraud-detection dataset where only 0.2% of transactions are fraudulent?',
    correct: 'A trivial classifier predicting "not fraud" every time gets 99.8% accuracy while catching 0% of actual fraud',
    distractors: [
      'Accuracy cannot be computed when class counts are not powers of two',
      'ROC-AUC and Precision-Recall curves only apply to regression problems',
      'Accuracy automatically weights false negatives 100× higher than false positives',
    ],
    explanation: 'Precision, recall, F1, and PR-AUC reflect minority-class performance far better under severe class imbalance.',
  },
  {
    id: 'ai-backprop-vanishing',
    domainId: 'data-ai',
    tags: ['neural', 'pytorch', 'backprop', 'resnet', 'ai-neural-foundations'],
    prompt: 'How do residual (skip) connections in deep networks like ResNets and Transformers mitigate vanishing gradients?',
    correct: 'They provide an additive identity path so gradients flow directly backward without repeated multiplicative shrinkage',
    distractors: [
      'They replace matrix multiplication with integer lookup tables',
      'They freeze the first half of the network weights permanently at initialization',
      'They remove the need for nonlinear activation functions anywhere in the network',
    ],
    explanation: 'With y = F(x) + x, ∂y/∂x includes an identity +1 term that preserves gradient signal across dozens or hundreds of layers.',
  },

  // =========================================================================
  // SECURITY & CRYPTOGRAPHY
  // =========================================================================
  {
    id: 'sec-xss-csp',
    domainId: 'security-crypto',
    tags: ['xss', 'csp', 'web-security', 'appsec', 'sec-web-appsec'],
    prompt: 'How does a strict Content Security Policy (CSP) reduce the blast radius of a Cross-Site Scripting (XSS) vulnerability?',
    correct: 'It restricts which script origins may execute and blocks inline script execution and unauthorized network exfiltration',
    distractors: [
      'It automatically rewrites SQL queries into parameterized statements on the database server',
      'It encrypts localStorage values with the user’s TLS session key',
      'It prevents browsers from rendering any CSS stylesheets loaded over HTTPS',
    ],
    explanation: 'Defense-in-depth CSP directives like script-src \'self\' and connect-src limit what injected markup can execute or contact.',
  },
  {
    id: 'sec-sqli-param',
    domainId: 'security-crypto',
    tags: ['sqli', 'owasp', 'database', 'appsec', 'sec-web-appsec'],
    prompt: 'Why are parameterized queries (prepared statements) the gold-standard defense against SQL injection?',
    correct: 'They separate SQL syntax from bound parameter data so user input is never parsed as executable SQL code',
    distractors: [
      'They strip every quotation mark and space from user names before saving to disk',
      'They hash the entire SQL query string with SHA-256 before sending it to the engine',
      'They run all database queries inside a read-only browser sandbox',
    ],
    explanation: 'Separating code structure from data prevents crafted inputs from altering query semantics.',
  },
  {
    id: 'sec-password-hash',
    domainId: 'security-crypto',
    tags: ['crypto', 'hashing', 'auth', 'argon2', 'sec-sym-asym'],
    prompt: 'Why should user passwords be stored with Argon2id, scrypt, or bcrypt rather than plain SHA-256?',
    correct: 'Fast hashes like SHA-256 can be brute-forced at billions of guesses/sec on GPUs, whereas password KDFs are intentionally slow, salted, and memory-hard',
    distractors: [
      'SHA-256 produces reversible ciphertext that anyone can decrypt with the salt',
      'Argon2id generates shorter 4-byte outputs that fit inside HTTP cookies',
      'SHA-256 cannot hash strings longer than 16 ASCII characters',
    ],
    explanation: 'Salted, memory-hard password KDFs defeat rainbow tables and dramatically slow offline GPU/ASIC cracking.',
  },
  {
    id: 'sec-aead-nonce',
    domainId: 'security-crypto',
    tags: ['crypto', 'aes', 'gcm', 'encryption', 'sec-sym-asym'],
    prompt: 'Why is reusing a nonce with the same key catastrophic in AES-GCM authenticated encryption?',
    correct: 'Nonce reuse leaks the XOR of plaintexts and allows attackers to recover the authentication key and forge ciphertexts',
    distractors: [
      'It causes the AES block size to shrink from 128 bits to 32 bits',
      'It forces the TLS handshake to downgrade to plaintext HTTP/1.0',
      'It only slows down decryption by 5% without affecting confidentiality or integrity',
    ],
    explanation: 'Stream-mode AEAD schemes like AES-GCM and ChaCha20-Poly1305 strictly require unique nonces per key.',
  },
  {
    id: 'sec-path-traversal',
    domainId: 'security-crypto',
    tags: ['filesystem', 'sandbox', 'desktop', 'security', 'appsec'],
    prompt: 'How should a desktop or server app prevent path-traversal attacks when accepting a file path?',
    correct: 'Canonicalize the path, reject symlinks if disallowed, and verify the resolved path stays within an allowlisted base directory',
    distractors: [
      'Check only that the filename string ends with ".json"',
      'Replace the first occurrence of "../" once without looping or canonicalizing',
      'Trust any path submitted from a frontend form because the UI controls the input',
    ],
    explanation: 'Canonicalization and boundary checks stop encoded traversals, nested "../", and symlink escapes.',
  },
  {
    id: 'sec-tls-asym-sym',
    domainId: 'security-crypto',
    tags: ['tls', 'https', 'pki', 'asymmetric', 'sec-sym-asym'],
    prompt: 'Why does TLS use asymmetric cryptography during the handshake and symmetric cryptography for bulk application data?',
    correct: 'Asymmetric crypto enables key exchange and identity authentication without a pre-shared secret, while symmetric AEAD is orders of magnitude faster for bulk traffic',
    distractors: [
      'Symmetric encryption cannot protect payloads larger than 256 bytes',
      'Asymmetric algorithms cannot run on x86_64 CPUs after a TCP connection opens',
      'TLS sends the private key to the browser during the handshake for faster decryption',
    ],
    explanation: 'Hybrid encryption combines the trust/key-agreement power of public-key crypto with the high throughput of symmetric ciphers.',
  },

  // =========================================================================
  // CLOUD & DISTRIBUTED SYSTEMS
  // =========================================================================
  {
    id: 'cloud-cap-theorem',
    domainId: 'cloud-distributed',
    tags: ['distributed', 'cap', 'consensus', 'raft', 'cloud-consensus'],
    prompt: 'Under the CAP theorem, when a network partition occurs in a distributed data store, what trade-off must the system choose?',
    correct: 'Strong Consistency (rejecting/blocking some requests) vs. Availability (serving potentially stale responses)',
    distractors: [
      'CPU clock frequency vs. disk sector size on each replica',
      'Using TCP vs. using JSON encoding on the wire',
      'Encrypting traffic at rest vs. using Docker containers',
    ],
    explanation: 'Partitions are unavoidable in real networks, so distributed designs decide whether to prioritize linearizable consistency or availability during splits.',
  },
  {
    id: 'cloud-raft-quorum',
    domainId: 'cloud-distributed',
    tags: ['raft', 'consensus', 'distributed', 'quorum', 'cloud-consensus'],
    prompt: 'In a 5-node Raft consensus cluster, how many node failures can the cluster tolerate while still committing writes?',
    correct: '2 failures, because a strict majority quorum of 3 out of 5 nodes must remain reachable',
    distractors: [
      '4 failures, because a single surviving leader can commit entries unilaterally',
      '3 failures, because Raft only requires 2 nodes to agree',
      '0 failures, because Raft halts whenever any follower disconnects',
    ],
    explanation: 'A Raft cluster of 2f + 1 nodes tolerates up to f crashes while ensuring any two quorums overlap by at least one node.',
  },
  {
    id: 'cloud-idempotency',
    domainId: 'cloud-distributed',
    tags: ['distributed', 'microservices', 'api', 'retries', 'kafka', 'grpc'],
    prompt: 'Why are idempotency keys essential for write endpoints (like payments or order creation) in distributed systems?',
    correct: 'Network timeouts force clients to retry requests that may already have succeeded, and idempotency prevents duplicate side effects',
    distractors: [
      'They replace TLS certificates for authenticating service-to-service traffic',
      'They guarantee exactly-once network packet delivery at the Ethernet layer',
      'They automatically shard SQL tables across multiple AWS regions',
    ],
    explanation: 'Because networks offer at-least-once delivery under retries, deduplicating via an idempotency key makes retries safe.',
  },
  {
    id: 'cloud-k8s-probes',
    domainId: 'cloud-distributed',
    tags: ['kubernetes', 'k8s', 'containers', 'docker', 'cloud-kubernetes', 'cloud-containers-ci'],
    prompt: 'What is the operational difference between a Kubernetes readinessProbe and a livenessProbe?',
    correct: 'Failing readiness removes the Pod from Service load-balancing traffic; failing liveness restarts the container',
    distractors: [
      'Readiness probes delete the PersistentVolume while liveness probes scale replicas to zero',
      'Liveness probes only run once during image build inside Docker',
      'Both probes do the exact same thing and are aliases for backward compatibility',
    ],
    explanation: 'Readiness shields users from warm-up or transient dependency stalls, whereas liveness recovers deadlocked processes.',
  },
  {
    id: 'cloud-docker-layers',
    domainId: 'cloud-distributed',
    tags: ['docker', 'containers', 'ci', 'devops', 'cloud-containers-ci'],
    prompt: 'Why should dependency manifests (e.g. package.json / Cargo.toml) be COPY-ed and installed before copying application source code in a Dockerfile?',
    correct: 'So Docker reuses the cached dependency layer whenever only application code changes, speeding up builds dramatically',
    distractors: [
      'Because Docker cannot execute RUN commands after copying a src/ directory',
      'Because copying source files first disables multi-stage builds',
      'So the final image automatically strips all installed dependencies at runtime',
    ],
    explanation: 'Docker invalidates layer cache from the first modified instruction onward; placing stable dependency layers earlier maximizes cache hits.',
  },
  {
    id: 'cloud-tcp-handshake',
    domainId: 'cloud-distributed',
    tags: ['tcp', 'networking', 'http', 'sockets', 'proxy', 'cloud-tcp-ip'],
    prompt: 'Which sequence establishes a reliable TCP connection before application bytes flow?',
    correct: 'Three-way handshake: SYN → SYN-ACK → ACK to synchronize initial sequence numbers',
    distractors: [
      'Two-way broadcast: ARP → FIN',
      'Four-way stateless datagram: UDP → DNS → TLS → ICMP',
      'Single-packet push: PUSH → RST',
    ],
    explanation: 'The 3-way handshake confirms bidirectional reachability and negotiates initial sequence numbers and window options.',
  },

  // =========================================================================
  // ALGORITHMS & THEORY
  // =========================================================================
  {
    id: 'algo-dijkstra-neg',
    domainId: 'algorithms-theory',
    tags: ['graphs', 'dijkstra', 'shortest-path', 'algo-graphs'],
    prompt: 'Why can standard Dijkstra’s algorithm produce incorrect shortest paths if a graph contains negative edge weights?',
    correct: 'Once a vertex is popped as finalized, Dijkstra assumes no longer path can later decrease its distance—which negative edges violate',
    distractors: [
      'Priority queues cannot compare negative floating-point numbers',
      'Negative weights always mean the graph is disconnected',
      'Dijkstra only works on unweighted trees without cycles',
    ],
    explanation: 'Bellman-Ford or SPFA handles negative weights (and detects negative cycles) by relaxing edges repeatedly.',
  },
  {
    id: 'algo-dp-props',
    domainId: 'algorithms-theory',
    tags: ['dp', 'dynamic-programming', 'memoization', 'algorithms'],
    prompt: 'Which two properties signal that a problem is a strong candidate for Dynamic Programming?',
    correct: 'Optimal substructure and overlapping subproblems',
    distractors: [
      'NP-completeness and zero memory allocation',
      'Strict linearity and absence of any recursion',
      'Uniform random edge weights and planar graph embedding',
    ],
    explanation: 'DP avoids exponential recomputation by caching optimal solutions to recurring subproblems.',
  },
  {
    id: 'algo-btree-index',
    domainId: 'algorithms-theory',
    tags: ['sql', 'database', 'btree', 'indexing', 'storage', 'algo-sql-relational'],
    prompt: 'Why do relational databases favor B+Trees over standard binary search trees for disk-backed indexes?',
    correct: 'High branching factor matches disk page sizes, keeping tree height tiny (3–4 levels) and range scans sequential along linked leaf pages',
    distractors: [
      'B+Trees store every row in O(1) without ever rebalancing during inserts',
      'Binary search trees cannot index string columns',
      'B+Trees eliminate the need for write-ahead logging (WAL)',
    ],
    explanation: 'Minimizing random page I/O and linking leaves for fast range queries makes B+Trees ideal for block storage.',
  },
  {
    id: 'algo-sql-acid',
    domainId: 'algorithms-theory',
    tags: ['sql', 'transactions', 'acid', 'mvcc', 'database', 'algo-sql-relational'],
    prompt: 'What does MVCC (Multi-Version Concurrency Control) allow a relational database like PostgreSQL to achieve?',
    correct: 'Readers see a consistent snapshot without blocking writers, and writers do not block readers',
    distractors: [
      'It stores every table exclusively in client-side browser memory',
      'It removes all foreign-key and uniqueness constraints for faster writes',
      'It compiles SQL statements into WebGL shaders',
    ],
    explanation: 'By keeping versioned row tuples with transaction IDs, MVCC dramatically improves read/write concurrency.',
  },
  {
    id: 'algo-amortized-vec',
    domainId: 'algorithms-theory',
    tags: ['amortized', 'arrays', 'data-structures', 'complexity'],
    prompt: 'Why is appending to a dynamically resized array (doubling capacity when full) O(1) amortized despite occasional O(N) reallocations?',
    correct: 'The geometric doubling cost sums to ≤ 2N copies across N insertions, averaging O(1) work per push',
    distractors: [
      'The operating system always reserves infinite contiguous RAM after every array',
      'Resizing copies only the newest element and leaves older elements behind',
      'Doubling capacity reduces memory usage to O(log N)',
    ],
    explanation: 'Because reallocations happen at powers of 2 (1 + 2 + 4 + ... + N < 2N), total work is linear across N appends.',
  },
  {
    id: 'algo-topo-sort',
    domainId: 'algorithms-theory',
    tags: ['graphs', 'dag', 'topological', 'dependencies', 'algo-graphs'],
    prompt: 'What condition must a directed graph satisfy in order to have a valid topological ordering (like a skill tree or build graph)?',
    correct: 'It must be a Directed Acyclic Graph (DAG) with no directed cycles',
    distractors: [
      'Every vertex must have equal in-degree and out-degree',
      'All edge weights must be strictly positive primes',
      'The graph must be fully connected (every pair of vertices has an edge)',
    ],
    explanation: 'A directed cycle creates a circular dependency where no node in the cycle can come first.',
  },

  // =========================================================================
  // GRAPHICS & MEDIA
  // =========================================================================
  {
    id: 'gfx-mvp-matrix',
    domainId: 'graphics-media',
    tags: ['3d', 'webgl', 'opengl', 'shaders', 'matrices', 'gfx-rendering'],
    prompt: 'What coordinate-space progression does the classic Model → View → Projection (MVP) transform pipeline perform?',
    correct: 'Local object space → World space → Camera/Eye space → Clip space',
    distractors: [
      'Pixel screen space → UV texture space → Audio frequency space → World space',
      'World space → Binary mesh compression → Local space → Ray-traced bounce space',
      'Clip space → Tangent space → Framebuffer PNG space → World space',
    ],
    explanation: 'Each matrix cleanly separates object placement (Model), camera framing (View), and perspective/orthographic projection.',
  },
  {
    id: 'gfx-zbuffer',
    domainId: 'graphics-media',
    tags: ['rasterization', 'depth', 'gpu', '3d', 'webgl', 'webgpu'],
    prompt: 'What problem does the Z-buffer (depth buffer) solve during 3D rasterization?',
    correct: 'Hidden-surface removal per fragment so closer surfaces correctly occlude farther ones regardless of draw order (for opaque geometry)',
    distractors: [
      'Automatic skeletal bone skinning for character animations',
      'Lossless video encoding for MP4 streaming',
      'Preventing screen tearing without VSync',
    ],
    explanation: 'Comparing each fragment’s depth against the stored closest depth enables order-independent occlusion for opaque meshes.',
  },
  {
    id: 'gfx-fixed-timestep',
    domainId: 'graphics-media',
    tags: ['game-loop', 'physics', 'simulation', 'unity', 'godot', 'canvas'],
    prompt: 'Why do game engines run physics simulation on a fixed timestep accumulator instead of using raw variable frame deltaTime?',
    correct: 'Fixed timesteps keep physics deterministic and numerically stable even when frame rates fluctuate or spike',
    distractors: [
      'GPUs cannot render frames faster than 30 FPS when variable deltaTime is used',
      'Fixed timesteps remove the need for collision detection altogether',
      'Variable deltaTime is forbidden in JavaScript and C# runtimes',
    ],
    explanation: 'Large or uneven dt spikes cause tunneling and spring instability; fixed steps with render interpolation stay smooth and stable.',
  },
  {
    id: 'gfx-draw-calls',
    domainId: 'graphics-media',
    tags: ['gpu', 'performance', 'instancing', 'batching', 'shaders'],
    prompt: 'How does GPU instancing improve performance when rendering thousands of similar meshes (trees, particles, stars)?',
    correct: 'It renders many copies with per-instance transforms in a single draw call, slashing CPU-to-GPU submission overhead',
    distractors: [
      'It converts 3D meshes into 2D JPEG images on the CPU every frame',
      'It disables fragment shaders so only wireframe edges are drawn',
      'It moves vertex buffers from VRAM into slow disk swap memory',
    ],
    explanation: 'Batching identical geometry into one instanced draw call eliminates thousands of costly driver state validations.',
  },

  // =========================================================================
  // EMBEDDED & IOT
  // =========================================================================
  {
    id: 'emb-isr-rules',
    domainId: 'embedded-iot',
    tags: ['embedded', 'firmware', 'interrupts', 'rtos', 'mcu', 'emb-mcu-basics'],
    prompt: 'Why should an Interrupt Service Routine (ISR) on a microcontroller be kept ultra-short and avoid blocking calls or heap allocation?',
    correct: 'Long or blocking ISRs starve other interrupts, risk priority inversion/deadlocks, and can corrupt non-reentrant allocator state',
    distractors: [
      'Microcontrollers erase Flash memory whenever an ISR runs longer than 10 instructions',
      'C and Rust compilers prohibit reading hardware registers inside an ISR',
      'ISRs run on a separate cloud server over MQTT',
    ],
    explanation: 'Best practice is to capture minimal state or set a flag/queue item in the ISR and defer heavy work to a main loop or RTOS task.',
  },
  {
    id: 'emb-volatile',
    domainId: 'embedded-iot',
    tags: ['c', 'cpp', 'rust', 'mmio', 'registers', 'embedded'],
    prompt: 'Why are memory-mapped hardware registers accessed with volatile reads/writes in embedded firmware?',
    correct: 'To stop the compiler from caching, reordering, or optimizing away accesses whose values can change asynchronously in hardware',
    distractors: [
      'To make variables thread-safe across multiple CPU cores with automatic mutex locks',
      'To relocate variables from RAM into read-only Flash memory',
      'To double the clock speed of the SPI peripheral bus',
    ],
    explanation: 'Without volatile semantics, an optimizing compiler may hoist a register poll out of a loop and spin forever.',
  },
  {
    id: 'emb-i2c-spi',
    domainId: 'embedded-iot',
    tags: ['spi', 'i2c', 'uart', 'buses', 'hardware', 'iot'],
    prompt: 'Which architectural trade-off best compares SPI and I2C on a microcontroller board?',
    correct: 'SPI is full-duplex and much faster using dedicated chip-select lines, while I2C needs only 2 shared wires (SDA/SCL) with device addressing',
    distractors: [
      'I2C requires 8 differential wires per sensor whereas SPI runs over a single analog voltage wire',
      'SPI is strictly wireless over 2.4 GHz whereas I2C is optical',
      'I2C cannot connect more than one peripheral to a microcontroller',
    ],
    explanation: 'Choose I2C for low-pin-count multi-sensor buses and SPI when high throughput or full-duplex streaming matters.',
  },
  {
    id: 'emb-dma',
    domainId: 'embedded-iot',
    tags: ['dma', 'firmware', 'performance', 'rtos', 'stm32', 'esp32'],
    prompt: 'What benefit does DMA (Direct Memory Access) provide when streaming ADC samples or UART frames?',
    correct: 'The DMA controller transfers blocks between peripherals and RAM without waking the CPU on every byte',
    distractors: [
      'DMA automatically encrypts sensor readings using hardware RSA-4096',
      'DMA increases the physical size of SRAM by compressing stack frames',
      'DMA replaces the need for power regulation on 3.3V pins',
    ],
    explanation: 'Offloading bulk byte movement frees CPU cycles and allows low-power sleep between block-complete interrupts.',
  },

  // =========================================================================
  // ENGINEERING & PRO TOOLS
  // =========================================================================
  {
    id: 'eng-git-rebase-merge',
    domainId: 'engineering-tools',
    tags: ['git', 'vcs', 'workflow', 'github', 'eng-git-collab'],
    prompt: 'Why should you avoid running `git rebase` on commits already pushed to a shared branch used by teammates?',
    correct: 'Rebase rewrites commit hashes/history, causing divergent histories and painful force-push conflicts for everyone else',
    distractors: [
      'Git permanently deletes all untracked files in the repository during any rebase',
      'Rebasing strips commit messages and converts all files to CRLF line endings',
      'GitHub blocks merging any branch that has ever been rebased locally',
    ],
    explanation: 'Rebase is great for cleaning local feature branches before sharing, but shared public history should remain append-only.',
  },
  {
    id: 'eng-test-pyramid',
    domainId: 'engineering-tools',
    tags: ['testing', 'ci', 'vitest', 'playwright', 'qa', 'eng-testing-pyramid'],
    prompt: 'What is the core rationale behind the classic Testing Pyramid (many unit tests, moderate integration tests, focused E2E tests)?',
    correct: 'Unit tests run in milliseconds with pinpoint failure localization, while E2E tests validate critical user flows despite being slower and more brittle',
    distractors: [
      'Unit tests can only verify CSS styling while E2E tests verify mathematical formulas',
      'Integration tests should be avoided entirely in CI pipelines',
      'E2E tests eliminate the need for static type checking or linters',
    ],
    explanation: 'Balancing fast isolated tests with targeted integration and E2E checks maximizes confidence per minute of CI.',
  },
  {
    id: 'eng-observability',
    domainId: 'engineering-tools',
    tags: ['observability', 'logging', 'metrics', 'tracing', 'devops', 'sre'],
    prompt: 'What are the three complementary pillars of modern production observability?',
    correct: 'Structured logs (discrete events), metrics (aggregated numerical time-series), and distributed traces (end-to-end request paths)',
    distractors: [
      'Git branches, pull requests, and Jira story points',
      'HTML, CSS, and WebAssembly binaries',
      'Unit tests, code formatting, and README badges',
    ],
    explanation: 'Metrics alert you that something is wrong, traces pinpoint where latency/errors occur across services, and logs explain why.',
  },
  {
    id: 'eng-ci-reproducible',
    domainId: 'engineering-tools',
    tags: ['ci', 'cd', 'github-actions', 'builds', 'security', 'eng-ci-cd'],
    prompt: 'Why should CI build pipelines use lockfiles (package-lock.json / Cargo.lock) with strict install commands (`npm ci`, `--locked`)?',
    correct: 'To guarantee deterministic, reproducible dependency resolution and catch unexpected supply-chain version drift',
    distractors: [
      'Because lockfiles compile TypeScript directly into native x86 machine code',
      'So CI always downloads the newest major version of every library on every build',
      'Because GitHub Actions refuses to run without deleting node_modules manually',
    ],
    explanation: 'Pinned lockfiles ensure local builds, CI tests, and release artifacts resolve the exact same verified dependency graph.',
  },
];
