import type { SatelliteSeed } from '../types/skill';

/**
 * Satellite tool & micro-skill clusters orbiting major nodes across all 9 domains.
 * Contributors can add new pro tools or sub-skills to any parent skill ID here;
 * the radial Atlas layout engine places them automatically with collision-free spacing.
 */
export const SATELLITE_CLUSTERS: Record<string, SatelliteSeed[]> = {
  // =========================================================================
  // 1. WEB & UI
  // =========================================================================
  'web-gateway': [
    { id: 'sat-devtools', name: 'Chrome DevTools', kind: 'tool', description: 'Profiling DOM paints, network waterfalls, memory snapshots, and main-thread flamecharts.' },
    { id: 'sat-mdn-specs', name: 'DOM & Web APIs', kind: 'subskill', description: 'Fetch, IntersectionObserver, ResizeObserver, History, and MutationObserver browser primitives.' },
  ],
  'web-js-ts': [
    { id: 'sat-zod', name: 'Zod / Schema Val.', kind: 'tool', description: 'Runtime schema validation with static TypeScript type inference at API boundaries.' },
    { id: 'sat-ts-generics', name: 'Conditional Types', kind: 'subskill', description: 'Mapped types, template literal types, infer clauses, and zero-runtime-cost domain modeling.' },
  ],
  'web-state-arch': [
    { id: 'sat-tanstack', name: 'TanStack Query', kind: 'tool', description: 'Server-state caching, stale-while-revalidate, request deduplication, and optimistic mutations.' },
    { id: 'sat-xstate', name: 'XState / FSMs', kind: 'tool', description: 'Modeling complex asynchronous UI flows with deterministic finite statecharts.' },
    { id: 'sat-zustand', name: 'Zustand / Signals', kind: 'tool', description: 'Lightweight atomic store subscriptions avoiding unnecessary component tree rerenders.' },
  ],
  'web-bundlers': [
    { id: 'sat-vite', name: 'Vite & Rollup', kind: 'tool', description: 'Native ESM dev server, HMR module graph, Rollup chunk splitting, and custom plugin hooks.' },
    { id: 'sat-esbuild-swc', name: 'esbuild / SWC', kind: 'tool', description: 'Native Rust/Go transpilers for sub-second TypeScript/JSX builds and AST transforms.' },
  ],
  'web-testing-fe': [
    { id: 'sat-playwright', name: 'Playwright E2E', kind: 'tool', description: 'Cross-browser end-to-end automation, trace viewer debugging, and visual snapshot testing.' },
    { id: 'sat-msw', name: 'MSW Mocking', kind: 'tool', description: 'Intercepting realistic HTTP/GraphQL requests at the Service Worker / network boundary.' },
  ],
  'web-monorepo-mf': [
    { id: 'sat-turborepo', name: 'Turborepo / Nx', kind: 'tool', description: 'Task dependency graphs with content-hashed remote caching across JS/TS packages.' },
    { id: 'sat-pnpm', name: 'pnpm Workspaces', kind: 'tool', description: 'Strict content-addressable dependency isolation eliminating phantom dependencies.' },
  ],
  'web-design-systems': [
    { id: 'sat-storybook', name: 'Storybook', kind: 'tool', description: 'Isolated component workbench, interaction tests, and living visual documentation.' },
    { id: 'sat-radix-aria', name: 'Radix / React Aria', kind: 'tool', description: 'Unstyled accessible headless UI primitives with full keyboard and screen-reader behavior.' },
  ],
  'web-motion': [
    { id: 'sat-framer-motion', name: 'Motion / Springs', kind: 'tool', description: 'Interruptible spring physics, layout projections, and scroll-linked compositor animations.' },
    { id: 'sat-view-trans', name: 'View Transitions', kind: 'subskill', description: 'Native browser cross-document and SPA state morphing via the View Transitions API.' },
  ],
  'web-canvas-svg': [
    { id: 'sat-d3', name: 'D3.js Scales', kind: 'tool', description: 'Data-driven scales, projections, force layouts, and precision geometric generators.' },
    { id: 'sat-hit-testing', name: 'Quadtree Hit-Test', kind: 'subskill', description: 'Sub-millisecond spatial indexing for cursor picking across thousands of canvas shapes.' },
  ],
  'web-i18n': [
    { id: 'sat-intl-api', name: 'ECMA Intl API', kind: 'subskill', description: 'Native locale formatting for dates, relative time, currencies, lists, and plurals.' },
    { id: 'sat-i18next', name: 'i18next / FormatJS', kind: 'tool', description: 'Lazy-loaded translation namespaces, ICU message syntax, and extraction workflows.' },
  ],
  'web-rich-editors': [
    { id: 'sat-prosemirror', name: 'ProseMirror/Tiptap', kind: 'tool', description: 'Schema-driven immutable document transactions, plugins, and custom node views.' },
    { id: 'sat-codemirror', name: 'CodeMirror 6', kind: 'tool', description: 'Extensible code editor architecture with Lezer incremental syntax trees and LSP hooks.' },
  ],
  'web-http-apis': [
    { id: 'sat-graphql', name: 'GraphQL / Relay', kind: 'tool', description: 'Typed schema graphs, dataloader N+1 batching, cursor connections, and persisted queries.' },
    { id: 'sat-trpc', name: 'tRPC / RPC', kind: 'tool', description: 'End-to-end inferred TypeScript RPC contracts without manual code generation.' },
  ],
  'web-rendering-strategies': [
    { id: 'sat-nextjs', name: 'Next.js / Remix', kind: 'tool', description: 'Nested layouts, streaming SSR suspense boundaries, server actions, and route prefetching.' },
    { id: 'sat-astro', name: 'Astro Islands', kind: 'tool', description: 'Zero-JS-by-default HTML with selective interactive component hydration.' },
    { id: 'sat-cdn-etag', name: 'HTTP Caching/ETag', kind: 'subskill', description: 'Cache-Control, stale-while-revalidate, Vary headers, and conditional 304 validation.' },
  ],
  'web-realtime': [
    { id: 'sat-socketio', name: 'WebSockets / WS', kind: 'tool', description: 'Persistent full-duplex binary/JSON frames with heartbeats and exponential reconnect.' },
    { id: 'sat-sse', name: 'Server-Sent Events', kind: 'subskill', description: 'Lightweight HTTP streaming for live feeds, AI token streams, and automatic Last-Event-ID resume.' },
  ],
  'web-pwa-apis': [
    { id: 'sat-workbox', name: 'Workbox / SW', kind: 'tool', description: 'Declarative Service Worker caching strategies and offline fallback queues.' },
    { id: 'sat-indexeddb', name: 'IndexedDB / OPFS', kind: 'subskill', description: 'High-capacity asynchronous browser storage and Origin Private File System access.' },
  ],
  'web-security-headers': [
    { id: 'sat-csp', name: 'Strict CSP Nonces', kind: 'subskill', description: 'Blocking inline script execution via per-request cryptographic nonces and Trusted Types.' },
    { id: 'sat-oauth-pkce', name: 'OAuth2 PKCE', kind: 'subskill', description: 'Authorization code flow hardened against interception for public SPA and mobile clients.' },
  ],
  'web-apex-frontend': [
    { id: 'sat-react-19', name: 'React Internals', kind: 'tool', description: 'Fiber scheduling, concurrent transitions, Suspense boundaries, and custom renderers.' },
    { id: 'sat-svelte-solid', name: 'Fine-Grained UI', kind: 'subskill', description: 'Signal-driven DOM updates with zero virtual DOM diffing overhead.' },
  ],
  'web-apex-ui': [
    { id: 'sat-lighthouse', name: 'Web Vitals / RUM', kind: 'tool', description: 'Measuring real-world INP, LCP, and CLS directly in production user sessions.' },
    { id: 'sat-axe-a11y', name: 'axe / ScreenReader', kind: 'tool', description: 'Automated and manual accessibility verification across VoiceOver, NVDA, and keyboard flows.' },
  ],
  'web-apex-fullstack': [
    { id: 'sat-cloudflare', name: 'Edge Workers', kind: 'tool', description: 'V8 isolate serverless execution close to users with sub-10ms cold starts.' },
    { id: 'sat-wasm-pack', name: 'wasm-bindgen', kind: 'tool', description: 'Ergonomic Rust-to-JavaScript WebAssembly bindings and typed array interop.' },
  ],

  // =========================================================================
  // 2. SYSTEMS & OS
  // =========================================================================
  'sys-gateway': [
    { id: 'sat-gdb-lldb', name: 'GDB / LLDB', kind: 'tool', description: 'Symbolic debugging, register inspection, watchpoints, core dumps, and reverse debugging.' },
    { id: 'sat-strace', name: 'strace & ltrace', kind: 'tool', description: 'Tracing live Linux syscalls, file descriptors, signals, and dynamic library calls.' },
  ],
  'sys-processes-threads': [
    { id: 'sat-pthreads', name: 'POSIX Threads', kind: 'subskill', description: 'Thread lifecycles, futexes, rwlocks, condition variables, and thread-local storage.' },
    { id: 'sat-systemd', name: 'systemd & Daemons', kind: 'tool', description: 'Socket activation, cgroup sandboxing, watchdog heartbeats, and journald service ops.' },
  ],
  'sys-filesystems': [
    { id: 'sat-fuse', name: 'libfuse / FUSE', kind: 'tool', description: 'Implementing mountable userspace filesystems backed by APIs, encryption, or custom stores.' },
    { id: 'sat-zfs-btrfs', name: 'ZFS / Btrfs CoW', kind: 'tool', description: 'Copy-on-write snapshots, end-to-end block checksums, and instant rollback clones.' },
    { id: 'sat-blktrace', name: 'fio & blktrace', kind: 'tool', description: 'Benchmarking NVMe IOPS, queue depth saturation, and block layer I/O latency.' },
  ],
  'sys-ebpf': [
    { id: 'sat-bpftrace', name: 'bpftrace', kind: 'tool', description: 'One-liner dynamic kernel tracing for latency histograms and live syscall diagnostics.' },
    { id: 'sat-libbpf', name: 'libbpf / Aya', kind: 'tool', description: 'Writing portable CO-RE eBPF programs in C or pure Rust with ring-buffer maps.' },
  ],
  'sys-drivers': [
    { id: 'sat-virtio', name: 'VirtIO Devices', kind: 'subskill', description: 'Paravirtual virtqueue ring descriptors for high-speed VM block and network drivers.' },
    { id: 'sat-pci-mmio', name: 'PCIe & DMA Rings', kind: 'subskill', description: 'BAR enumeration, scatter-gather DMA descriptors, and MSI-X interrupt routing.' },
  ],
  'sys-io-uring': [
    { id: 'sat-liburing', name: 'liburing / Glommio', kind: 'tool', description: 'Thread-per-core async Linux servers eliminating context switches and syscall overhead.' },
    { id: 'sat-zero-copy', name: 'splice / sendfile', kind: 'subskill', description: 'Kernel-space zero-copy transfers between page cache and network sockets.' },
  ],
  'sys-c-cpp-rust': [
    { id: 'sat-valgrind-asan', name: 'ASan / Valgrind', kind: 'tool', description: 'Catching heap overflows, use-after-free, leaks, and uninitialized reads automatically.' },
    { id: 'sat-cargo-cmake', name: 'Cargo / CMake', kind: 'tool', description: 'Native build graphs, feature flags, cross-compilation targets, and LTO release profiles.' },
  ],
  'sys-typecheck-ir': [
    { id: 'sat-treesitter', name: 'Tree-sitter', kind: 'tool', description: 'Incremental, error-tolerant GLR parsing powering syntax highlighting and code navigation.' },
    { id: 'sat-ssa-dom', name: 'Dominator Trees', kind: 'subskill', description: 'Computing dominance frontiers and inserting phi nodes for SSA construction.' },
    { id: 'sat-unification', name: 'Hindley-Milner', kind: 'subskill', description: 'Algorithm W type inference via substitution constraints and let-polymorphism.' },
  ],
  'sys-llvm-codegen': [
    { id: 'sat-llvm', name: 'LLVM / opt / llc', kind: 'tool', description: 'Authoring LLVM IR passes, inspecting generated assembly, and tuning target pipelines.' },
    { id: 'sat-cranelift', name: 'Cranelift Backend', kind: 'tool', description: 'Fast Rust-native code generator ideal for JITs and WebAssembly runtimes.' },
  ],
  'sys-linkers-elf': [
    { id: 'sat-readelf', name: 'readelf / objdump', kind: 'tool', description: 'Inspecting ELF program headers, dynamic symbols, GOT/PLT entries, and DWARF sections.' },
    { id: 'sat-mold-lld', name: 'mold / lld Linkers', kind: 'tool', description: 'Parallel high-speed ELF linkers dramatically accelerating C++/Rust iteration cycles.' },
  ],
  'sys-vm-gc': [
    { id: 'sat-nan-boxing', name: 'NaN-Boxing', kind: 'subskill', description: 'Packing dynamic type tags and pointers into 64-bit IEEE-754 quiet NaN payloads.' },
    { id: 'sat-wasmtime', name: 'Wasmtime / WASI', kind: 'tool', description: 'Sandboxed WebAssembly server runtimes with capability-based WASI interfaces.' },
  ],
  'sys-concurrency': [
    { id: 'sat-tsan-loom', name: 'TSan & Loom', kind: 'tool', description: 'Exhaustive interleaving checks and runtime race detection for concurrent Rust/C++.' },
    { id: 'sat-cache-lines', name: 'False Sharing', kind: 'subskill', description: 'Aligning hot atomic counters to 64-byte cache lines to eliminate MESI invalidation storms.' },
  ],
  'sys-simd-dataoriented': [
    { id: 'sat-perf-linux', name: 'Linux perf', kind: 'tool', description: 'Sampling hardware PMU counters (L1/LLC misses, branch mispredicts, IPC) at low overhead.' },
    { id: 'sat-godbolt', name: 'Compiler Explorer', kind: 'tool', description: 'Inspecting exact x86-64/ARM64 auto-vectorization and assembly output interactively.' },
    { id: 'sat-soa-ecs', name: 'SoA Data Layouts', kind: 'subskill', description: 'Struct-of-Arrays memory packing maximizing hardware prefetcher efficiency.' },
  ],
  'sys-lockfree': [
    { id: 'sat-spsc-ring', name: 'SPSC Ring Buffer', kind: 'subskill', description: 'Wait-free single-producer single-consumer queue with acquire/release head-tail indices.' },
    { id: 'sat-crossbeam', name: 'Epoch Reclamation', kind: 'subskill', description: 'Safe lock-free deferred memory deallocation without reference-count contention.' },
  ],
  'sys-hypervisors': [
    { id: 'sat-qemu-kvm', name: 'QEMU / KVM', kind: 'tool', description: 'Hardware-virtualized Linux VMs, GDB kernel stub debugging, and virtual device graphs.' },
    { id: 'sat-firecracker', name: 'Firecracker VMM', kind: 'tool', description: 'Minimal Rust MicroVMs booting isolated Linux guests in ~125ms.' },
  ],
  'sys-kernel-bypass': [
    { id: 'sat-dpdk', name: 'DPDK / XDP', kind: 'tool', description: 'Userspace poll-mode NIC drivers processing tens of millions of packets per second.' },
    { id: 'sat-numa', name: 'NUMA & Pinning', kind: 'subskill', description: 'Pinning worker threads and allocations to local NUMA sockets and isolated CPU cores.' },
  ],
  'sys-apex-kernel': [
    { id: 'sat-kgdb', name: 'Kernel Debugging', kind: 'tool', description: 'Stepping through live kernels via QEMU GDB stubs, ftrace, and crash dump analysis.' },
    { id: 'sat-uring-ebpf', name: 'Modern Linux ABI', kind: 'subskill', description: 'Combining io_uring, eBPF, and memfd for next-generation Linux system daemons.' },
  ],
  'sys-apex-compilers': [
    { id: 'sat-lsp-proto', name: 'LSP Protocol', kind: 'tool', description: 'JSON-RPC editor protocol powering hover, diagnostics, rename, and completions everywhere.' },
    { id: 'sat-mlir', name: 'MLIR Dialects', kind: 'tool', description: 'Composable compiler IR infrastructure lowering domain ops to CPU/GPU targets.' },
  ],
  'sys-apex-virt': [
    { id: 'sat-nsight', name: 'Nsight Compute', kind: 'tool', description: 'Roofline analysis, warp stall diagnostics, and memory coalescing profiling for GPUs.' },
    { id: 'sat-tracy', name: 'Tracy Profiler', kind: 'tool', description: 'Nanosecond-resolution frame, lock-contention, and allocation telemetry profiler.' },
  ],

  // =========================================================================
  // 3. DATA & AI
  // =========================================================================
  'ai-gateway': [
    { id: 'sat-numpy-scipy', name: 'NumPy & SciPy', kind: 'tool', description: 'Vectorized n-dimensional arrays, linear algebra solvers, and numerical broadcasting.' },
    { id: 'sat-jupyter', name: 'Jupyter / Marimo', kind: 'tool', description: 'Reproducible interactive notebooks and reactive Python data exploration.' },
  ],
  'ai-classical-ml': [
    { id: 'sat-sklearn', name: 'scikit-learn', kind: 'tool', description: 'Composable preprocessing pipelines, cross-validators, and classical ML estimators.' },
    { id: 'sat-polars', name: 'Polars / Pandas', kind: 'tool', description: 'High-speed lazy multi-threaded DataFrame transformations backed by Apache Arrow.' },
  ],
  'ai-ensembles': [
    { id: 'sat-optuna', name: 'Optuna HPO', kind: 'tool', description: 'Bayesian TPE hyperparameter search with early pruning of weak trials.' },
    { id: 'sat-shap', name: 'SHAP Explainability', kind: 'tool', description: 'Game-theoretic Shapley attributions explaining individual tree and model predictions.' },
    { id: 'sat-xgb-lgbm', name: 'XGBoost/LightGBM', kind: 'tool', description: 'Histogram-based gradient boosted decision trees dominating tabular benchmarks.' },
  ],
  'ai-timeseries': [
    { id: 'sat-statsforecast', name: 'Nixtla / Prophet', kind: 'tool', description: 'Scalable statistical and hierarchical time-series forecasting benchmarks.' },
    { id: 'sat-backtesting', name: 'Rolling Backtests', kind: 'subskill', description: 'Preventing temporal look-ahead leakage with expanding-window validation splits.' },
  ],
  'ai-causal': [
    { id: 'sat-dowhy', name: 'DoWhy / EconML', kind: 'tool', description: 'Structural causal graphs, refutation tests, and double machine learning estimators.' },
    { id: 'sat-cuped', name: 'CUPED Variance Red.', kind: 'subskill', description: 'Using pre-experiment covariates to accelerate online A/B test sensitivity.' },
  ],
  'ai-recsys': [
    { id: 'sat-faiss', name: 'FAISS / Annoy', kind: 'tool', description: 'Billion-scale approximate nearest-neighbor vector retrieval on CPU and GPU.' },
    { id: 'sat-two-tower', name: 'Two-Tower Retrieval', kind: 'subskill', description: 'Dual-encoder user/item embedding models enabling millisecond candidate generation.' },
  ],
  'ai-neural-foundations': [
    { id: 'sat-pytorch', name: 'PyTorch / Compile', kind: 'tool', description: 'Dynamic autograd graphs, torch.compile Inductor fusion, and custom autograd functions.' },
    { id: 'sat-jax', name: 'JAX / XLA', kind: 'tool', description: 'Functional composable transformations (jit, grad, vmap, pmap) compiled via XLA.' },
  ],
  'ai-multimodal': [
    { id: 'sat-hf-transformers', name: 'Hugging Face Hub', kind: 'tool', description: 'Open-weight model checkpoints, tokenizers, safetensors, and datasets ecosystem.' },
    { id: 'sat-clip-siglip', name: 'CLIP / SigLIP', kind: 'subskill', description: 'Contrastive vision-language pretraining aligning image and text embeddings.' },
    { id: 'sat-wandb', name: 'Weights & Biases', kind: 'tool', description: 'Tracking training loss curves, gradient norms, hyperparameters, and artifacts.' },
  ],
  'ai-diffusion': [
    { id: 'sat-diffusers', name: 'Diffusers / Comfy', kind: 'tool', description: 'Modular diffusion schedulers, ControlNet adapters, and latent image pipelines.' },
    { id: 'sat-cfg', name: 'Classifier-Free G.', kind: 'subskill', description: 'Steering conditional vs unconditional score predictions for sharper generation.' },
  ],
  'ai-rl': [
    { id: 'sat-gymnasium', name: 'Gymnasium / MuJoCo', kind: 'tool', description: 'Standardized RL benchmark environments and fast continuous physics simulation.' },
    { id: 'sat-ppo-grpo', name: 'PPO & GRPO', kind: 'subskill', description: 'Clipped policy optimization and group-relative reward optimization for reasoning.' },
  ],
  'ai-3d-vision': [
    { id: 'sat-open3d', name: 'Open3D / COLMAP', kind: 'tool', description: 'Structure-from-Motion camera pose estimation and 3D point-cloud registration.' },
    { id: 'sat-3dgs', name: 'Gaussian Splatting', kind: 'subskill', description: 'Differentiable anisotropic 3D Gaussians for photorealistic real-time novel views.' },
  ],
  'ai-llm-engineering': [
    { id: 'sat-tiktoken', name: 'BPE Tokenizers', kind: 'subskill', description: 'Byte-Pair Encoding mechanics, token budgets, and context window packing.' },
    { id: 'sat-structured-json', name: 'Constrained Decode', kind: 'subskill', description: 'Grammar/FSM-guided token masking guaranteeing 100% valid JSON outputs.' },
  ],
  'ai-agents': [
    { id: 'sat-mcp', name: 'MCP Protocol', kind: 'tool', description: 'Model Context Protocol connecting LLMs cleanly to external tools and data sources.' },
    { id: 'sat-langfuse', name: 'Langfuse / Traces', kind: 'tool', description: 'Tracing multi-step agent trajectories, token latency, cost, and prompt versions.' },
    { id: 'sat-sandboxes-ai', name: 'E2B / Code Sandbox', kind: 'tool', description: 'Executing LLM-generated code safely inside ephemeral isolated microVMs.' },
  ],
  'ai-finetuning': [
    { id: 'sat-peft-lora', name: 'PEFT / Unsloth', kind: 'tool', description: 'Memory-efficient LoRA/QLoRA adapters and fast fused fine-tuning kernels.' },
    { id: 'sat-dpo', name: 'DPO / Preference', kind: 'subskill', description: 'Aligning model behavior directly on chosen/rejected pairs without separate reward models.' },
  ],
  'ai-inference-opt': [
    { id: 'sat-vllm', name: 'vLLM / SGLang', kind: 'tool', description: 'PagedAttention, continuous batching, and RadixAttention prefix caching for LLM serving.' },
    { id: 'sat-llamacpp', name: 'llama.cpp / GGUF', kind: 'tool', description: 'Quantized CPU/Metal/CUDA local LLM inference in portable single-file weights.' },
  ],
  'ai-mlops-infra': [
    { id: 'sat-mlflow', name: 'MLflow / DVC', kind: 'tool', description: 'Versioning datasets, model registries, reproducible runs, and staging promotions.' },
    { id: 'sat-ray', name: 'Ray Serve / Modal', kind: 'tool', description: 'Autoscaling distributed Python & GPU inference clusters cleanly.' },
  ],
  'ai-apex-ml': [
    { id: 'sat-pymc', name: 'PyMC / Stan', kind: 'tool', description: 'Probabilistic programming languages for NUTS MCMC Bayesian inference.' },
    { id: 'sat-ortools', name: 'OR-Tools Solvers', kind: 'tool', description: 'Industrial constraint programming, vehicle routing, and mixed-integer linear solvers.' },
  ],
  'ai-apex-dl': [
    { id: 'sat-triton-lang', name: 'OpenAI Triton', kind: 'tool', description: 'Python-like block-level GPU programming compiling fused kernels approaching CUTLASS.' },
    { id: 'sat-onnx', name: 'ONNX / TensorRT', kind: 'tool', description: 'Graph optimization, operator fusion, and INT8/FP16 inference compilation.' },
  ],
  'ai-apex-llm': [
    { id: 'sat-qdrant-pgvec', name: 'Qdrant / pgvector', kind: 'tool', description: 'Production vector databases with metadata filtering and hybrid sparse-dense search.' },
    { id: 'sat-eval-harness', name: 'Promptfoo / Evals', kind: 'tool', description: 'Automated CI evaluation harnesses guarding prompts and agents against regressions.' },
  ],

  // =========================================================================
  // 4. SECURITY & CRYPTO
  // =========================================================================
  'sec-gateway': [
    { id: 'sat-owasp-top10', name: 'OWASP Top 10', kind: 'subskill', description: 'Recognizing and preventing the most critical web and API vulnerability classes.' },
    { id: 'sat-threat-dragon', name: 'STRIDE Modeling', kind: 'subskill', description: 'Systematic threat enumeration across spoofing, tampering, repudiation, and elevation.' },
  ],
  'sec-sym-asym': [
    { id: 'sat-libsodium', name: 'libsodium / Ring', kind: 'tool', description: 'Misuse-resistant modern cryptographic libraries defaulting to safe AEAD and Ed25519.' },
    { id: 'sat-openssl', name: 'OpenSSL CLI', kind: 'tool', description: 'Inspecting X.509 cert chains, CSRs, cipher suites, and TLS handshakes from terminal.' },
  ],
  'sec-e2ee': [
    { id: 'sat-noise', name: 'Noise Protocol', kind: 'subskill', description: 'Composable Diffie-Hellman handshake patterns powering WireGuard and modern E2EE.' },
    { id: 'sat-double-ratchet', name: 'Double Ratchet', kind: 'subskill', description: 'Self-healing per-message key evolution guaranteeing forward & post-compromise secrecy.' },
    { id: 'sat-age-gpg', name: 'age / WebCrypto', kind: 'tool', description: 'Modern file encryption and browser-native non-extractable cryptographic keys.' },
  ],
  'sec-zkp': [
    { id: 'sat-circom-noir', name: 'Noir / Circom', kind: 'tool', description: 'Domain-specific languages for authoring and proving zero-knowledge arithmetic circuits.' },
    { id: 'sat-plonk', name: 'PLONK & STARKs', kind: 'subskill', description: 'Universal trusted-setup SNARKs and transparent hash-based STARK proof systems.' },
  ],
  'sec-sidechannel': [
    { id: 'sat-dudect', name: 'dudect / Valgrind', kind: 'tool', description: 'Statistical timing-leak testing verifying constant-time cryptographic routines.' },
    { id: 'sat-ct-ops', name: 'Bitwise CT Math', kind: 'subskill', description: 'Replacing secret-dependent branches and array lookups with constant-time bitmasks.' },
  ],
  'sec-mpc-threshold': [
    { id: 'sat-shamir', name: 'Shamir Sharing', kind: 'subskill', description: 'Splitting secrets across k-of-n polynomial shares with information-theoretic security.' },
    { id: 'sat-frost', name: 'FROST Threshold', kind: 'subskill', description: 'Flexible round-optimized Schnorr threshold signing without reconstructing keys.' },
  ],
  'sec-web-appsec': [
    { id: 'sat-burp', name: 'Burp Suite / ZAP', kind: 'tool', description: 'Intercepting HTTP proxies, request repeaters, fuzzers, and web vulnerability scanners.' },
    { id: 'sat-mitmproxy', name: 'mitmproxy', kind: 'tool', description: 'Scriptable Python TLS-intercepting proxy for inspecting mobile and API traffic.' },
  ],
  'sec-binary-pwn': [
    { id: 'sat-ghidra', name: 'Ghidra / BinaryNinja', kind: 'tool', description: 'Interactive disassemblers and decompilers for reversing stripped native executables.' },
    { id: 'sat-pwntools', name: 'pwntools / ROPgadget', kind: 'tool', description: 'Exploit development framework for binary analysis, ELF patching, and CTF labs.' },
    { id: 'sat-mitigations', name: 'ASLR / CFI / MTE', kind: 'subskill', description: 'Understanding modern OS and hardware exploit mitigations and why they work.' },
  ],
  'sec-fuzzing': [
    { id: 'sat-aflpp', name: 'AFL++ / LibAFL', kind: 'tool', description: 'Coverage-guided evolutionary fuzzing engines uncovering deep parser memory bugs.' },
    { id: 'sat-cargo-fuzz', name: 'libFuzzer / Fuzzing', kind: 'tool', description: 'In-process structure-aware fuzz targets integrated into continuous CI pipelines.' },
  ],
  'sec-smart-contract-audit': [
    { id: 'sat-foundry', name: 'Foundry Invariants', kind: 'tool', description: 'Stateful fuzz testing and symbolic invariant checks for Solidity protocols.' },
    { id: 'sat-slither', name: 'Slither / Echidna', kind: 'tool', description: 'Static analyzers and property fuzzers catching reentrancy and access-control flaws.' },
  ],
  'sec-static-sast': [
    { id: 'sat-semgrep', name: 'Semgrep Rules', kind: 'tool', description: 'Fast AST-aware pattern matching rules hunting org-specific anti-patterns in PRs.' },
    { id: 'sat-codeql', name: 'GitHub CodeQL', kind: 'tool', description: 'Semantic dataflow and taint-tracking queries over compiled codebases.' },
  ],
  'sec-iam-zerotrust': [
    { id: 'sat-spiffe', name: 'SPIFFE / SPIRE', kind: 'tool', description: 'Cryptographic workload attestation issuing short-lived X.509 SVIDs automatically.' },
    { id: 'sat-oidc-aws', name: 'OIDC Federation', kind: 'subskill', description: 'Keyless CI-to-cloud authentication replacing static long-lived IAM credentials.' },
  ],
  'sec-supply-chain': [
    { id: 'sat-cosign', name: 'Sigstore / Cosign', kind: 'tool', description: 'Keyless OIDC signing and transparency-log verification of containers and binaries.' },
    { id: 'sat-trivy-syft', name: 'Trivy & Syft SBOM', kind: 'tool', description: 'Generating SPDX/CycloneDX SBOMs and scanning container/IaC vulnerabilities.' },
    { id: 'sat-slsa', name: 'SLSA Provenance', kind: 'subskill', description: 'Tamper-evident build attestations proving artifacts came from trusted CI builds.' },
  ],
  'sec-detection-siem': [
    { id: 'sat-falco', name: 'Falco Runtime Sec', kind: 'tool', description: 'eBPF-backed Linux/Kubernetes runtime anomaly detection alerting on shell spawns.' },
    { id: 'sat-sigma', name: 'Sigma / YARA Rules', kind: 'tool', description: 'Portable SIEM detection rules and binary malware pattern signatures.' },
  ],
  'sec-ir-forensics': [
    { id: 'sat-volatility', name: 'Volatility / DFIR', kind: 'tool', description: 'Memory dump forensics extracting hidden processes, sockets, and injected payloads.' },
    { id: 'sat-osquery', name: 'osquery Fleet', kind: 'tool', description: 'Querying live endpoint state (processes, sockets, cron, packages) via SQL.' },
  ],
  'sec-privacy-eng': [
    { id: 'sat-vault-kms', name: 'HashiCorp Vault', kind: 'tool', description: 'Dynamic database secrets, transit encryption, and auditable lease revocation.' },
    { id: 'sat-opa', name: 'OPA / Rego Policy', kind: 'tool', description: 'Declarative policy-as-code authorization across APIs, Terraform, and Kubernetes.' },
  ],
  'sec-apex-crypto': [
    { id: 'sat-tamarin', name: 'ProVerif / Tamarin', kind: 'tool', description: 'Automated formal protocol verifiers catching man-in-the-middle and replay flaws.' },
    { id: 'sat-mlkem', name: 'ML-KEM / PQC', kind: 'subskill', description: 'NIST-standardized post-quantum lattice key encapsulation for hybrid TLS.' },
  ],
  'sec-apex-offensive': [
    { id: 'sat-nuclei', name: 'Nuclei Templates', kind: 'tool', description: 'Fast YAML-driven vulnerability verification across staging and bug-bounty scopes.' },
    { id: 'sat-frida', name: 'Frida Dynamic Hook', kind: 'tool', description: 'Dynamic instrumentation injecting JS hooks into native/mobile apps for analysis.' },
  ],
  'sec-apex-defensive': [
    { id: 'sat-nitro-tee', name: 'Nitro Enclaves/TDX', kind: 'tool', description: 'Hardware-isolated confidential compute with cryptographic remote attestation.' },
    { id: 'sat-kyverno', name: 'Kyverno Admission', kind: 'tool', description: 'Kubernetes-native policy enforcement validating signed images and pod security.' },
  ],

  // =========================================================================
  // 5. CLOUD & DISTRIBUTED
  // =========================================================================
  'cloud-gateway': [
    { id: 'sat-curl-dig', name: 'curl, dig & ss', kind: 'tool', description: 'Essential CLI diagnostics for HTTP timing, DNS records, and live TCP sockets.' },
    { id: 'sat-ssh', name: 'SSH & Bastions', kind: 'tool', description: 'Key-based auth, ProxyJump, port forwarding, and ephemeral certificate SSH.' },
  ],
  'cloud-tcp-ip': [
    { id: 'sat-wireshark', name: 'Wireshark / tcpdump', kind: 'tool', description: 'Deep packet capture, TCP stream reconstruction, and retransmission diagnostics.' },
    { id: 'sat-iperf-mtr', name: 'mtr & iperf3', kind: 'tool', description: 'Measuring per-hop packet loss, jitter, and raw network throughput.' },
  ],
  'cloud-grpc-rpc': [
    { id: 'sat-protobuf', name: 'Protobuf & Buf', kind: 'tool', description: 'Compact binary schema evolution with automated backward-compatibility linting.' },
    { id: 'sat-envoy', name: 'Envoy Proxy', kind: 'tool', description: 'Cloud-native L4/L7 edge & service proxy with xDS dynamic routing and circuit breakers.' },
    { id: 'sat-nginx-caddy', name: 'NGINX / Caddy', kind: 'tool', description: 'High-concurrency reverse proxying, automated ACME TLS, and static edge serving.' },
  ],
  'cloud-bgp-anycast': [
    { id: 'sat-bird-frr', name: 'FRR / BIRD BGP', kind: 'tool', description: 'Open-source BGP routing daemons powering Anycast POPs and bare-metal clusters.' },
    { id: 'sat-rpki', name: 'RPKI & Peering', kind: 'subskill', description: 'Cryptographic route origin validation preventing internet BGP hijacks.' },
  ],
  'cloud-sdn-mesh': [
    { id: 'sat-wireguard', name: 'WireGuard / Tailscale', kind: 'tool', description: 'Fast kernel-space Noise VPN tunnels and zero-config private mesh networking.' },
    { id: 'sat-cilium', name: 'Cilium eBPF CNI', kind: 'tool', description: 'High-performance Kubernetes networking, kube-proxy replacement, and Hubble flows.' },
  ],
  'cloud-p2p-nat': [
    { id: 'sat-libp2p', name: 'libp2p / Iroh', kind: 'tool', description: 'Modular P2P networking stacks with QUIC hole-punching and DHT discovery.' },
    { id: 'sat-turn-ice', name: 'STUN / TURN / ICE', kind: 'subskill', description: 'Candidate gathering and NAT traversal protocols for peer-to-peer links.' },
  ],
  'cloud-time-ordering': [
    { id: 'sat-hlc', name: 'Hybrid Logical Clocks', kind: 'subskill', description: 'Combining physical NTP time with logical counters for causal event ordering.' },
    { id: 'sat-idempotency', name: 'Idempotency Keys', kind: 'subskill', description: 'Making retried API mutations and payments safe under network timeouts.' },
  ],
  'cloud-consensus': [
    { id: 'sat-etcd', name: 'etcd / Raft Store', kind: 'tool', description: 'Linearizable distributed key-value store backing Kubernetes cluster state.' },
    { id: 'sat-kafka-rp', name: 'Kafka / Redpanda', kind: 'tool', description: 'Partitioned durable commit logs for high-throughput event-driven pipelines.' },
    { id: 'sat-nats', name: 'NATS JetStream', kind: 'tool', description: 'Lightweight high-speed pub/sub, request-reply, and Raft-backed streams.' },
  ],
  'cloud-dist-tx': [
    { id: 'sat-temporal', name: 'Temporal Workflows', kind: 'tool', description: 'Durable execution engine surviving crashes and retries across long-running sagas.' },
    { id: 'sat-fencing', name: 'Fencing Tokens', kind: 'subskill', description: 'Monotonic epoch tokens preventing zombie lock holders from corrupting storage.' },
  ],
  'cloud-crdts': [
    { id: 'sat-yjs-auto', name: 'Yjs / Automerge', kind: 'tool', description: 'Production binary CRDT libraries for real-time collaborative text and JSON docs.' },
    { id: 'sat-gossip', name: 'Gossip / SWIM', kind: 'subskill', description: 'Scalable decentralized cluster membership and failure detection protocols.' },
  ],
  'cloud-observability': [
    { id: 'sat-otel', name: 'OpenTelemetry', kind: 'tool', description: 'Vendor-neutral SDKs and collectors unifying traces, metrics, and correlated logs.' },
    { id: 'sat-prom-graf', name: 'Prometheus & PromQL', kind: 'tool', description: 'Pull-based time-series scraping, histograms, and SLO burn-rate alerting.' },
  ],
  'cloud-containers-ci': [
    { id: 'sat-docker-bk', name: 'Docker & BuildKit', kind: 'tool', description: 'Multi-stage builds, cache mounts, multi-arch manifests, and rootless images.' },
    { id: 'sat-gh-actions', name: 'GitHub Actions', kind: 'tool', description: 'Matrix workflows, reusable pipelines, OIDC cloud deploys, and artifact caching.' },
  ],
  'cloud-kubernetes': [
    { id: 'sat-helm-kust', name: 'Helm & Kustomize', kind: 'tool', description: 'Templated chart packaging and declarative environment overlays for K8s.' },
    { id: 'sat-kubectl-k9s', name: 'kubectl & k9s', kind: 'tool', description: 'Terminal-first cluster inspection, port-forwarding, exec, and live pod diagnostics.' },
    { id: 'sat-terraform', name: 'Terraform/OpenTofu', kind: 'tool', description: 'Declarative multi-cloud infrastructure state graphs, plans, and reusable modules.' },
  ],
  'cloud-gitops': [
    { id: 'sat-argocd', name: 'ArgoCD / Flux', kind: 'tool', description: 'Continuous Git-to-cluster reconciliation detecting and healing configuration drift.' },
    { id: 'sat-rollouts', name: 'Argo Rollouts', kind: 'tool', description: 'Automated canary traffic shifting gated by Prometheus/Datadog metric analysis.' },
  ],
  'cloud-k8s-operators': [
    { id: 'sat-kubebuilder', name: 'Kubebuilder / Go', kind: 'tool', description: 'Scaffolding Custom Resource Definitions and controller-runtime reconcilers.' },
    { id: 'sat-kube-rs', name: 'kube-rs (Rust)', kind: 'tool', description: 'Async Rust Kubernetes controller loops with strongly typed CRD schemas.' },
  ],
  'cloud-sre-slos': [
    { id: 'sat-chaos-mesh', name: 'Chaos Mesh / Litmus', kind: 'tool', description: 'Controlled pod kills, network latency, and DNS fault experiments in K8s.' },
    { id: 'sat-error-budget', name: 'Error Budgets', kind: 'subskill', description: 'Balancing feature velocity against reliability using quantitative SLO burn windows.' },
  ],
  'cloud-apex-networking': [
    { id: 'sat-quic-h3', name: 'QUIC / HTTP3 Lab', kind: 'subskill', description: 'Zero-RTT encrypted UDP transport with independent multiplexed streams.' },
    { id: 'sat-cloudflare-edge', name: 'Anycast Edge DNS', kind: 'tool', description: 'Geo-steered DNS, DDoS absorption, and globally distributed edge proxies.' },
  ],
  'cloud-apex-distributed': [
    { id: 'sat-jepsen', name: 'Jepsen / Porcupine', kind: 'tool', description: 'Linearizability history checkers proving correctness under real network partitions.' },
    { id: 'sat-antithesis', name: 'Deterministic Sim', kind: 'subskill', description: 'Seeded virtual time & fault simulation reproducing 1-in-a-million bugs reliably.' },
  ],
  'cloud-apex-devops': [
    { id: 'sat-karpenter', name: 'Karpenter Autoscale', kind: 'tool', description: 'Just-in-time Kubernetes node provisioning optimizing spot capacity and bin-packing.' },
    { id: 'sat-bazel-nix', name: 'Bazel / Nix CI', kind: 'tool', description: 'Hermetic, content-addressed polyglot build and deployment pipelines.' },
  ],

  // =========================================================================
  // 6. ALGORITHMS & THEORY
  // =========================================================================
  'algo-gateway': [
    { id: 'sat-big-o', name: 'Amortized Analysis', kind: 'subskill', description: 'Potential-method and aggregate proofs for dynamic arrays, union-find, and splay trees.' },
    { id: 'sat-recursion', name: 'Recurrence & Master', kind: 'subskill', description: 'Solving divide-and-conquer recurrences cleanly with the Master Theorem.' },
  ],
  'algo-graphs': [
    { id: 'sat-tarjan', name: 'Tarjan SCC/Bridges', kind: 'subskill', description: 'Single-pass DFS low-link values finding strongly connected components and articulation points.' },
    { id: 'sat-dinic', name: 'Dinic Max-Flow', kind: 'subskill', description: 'Level graphs and blocking flows solving bipartite matching and min-cut fast.' },
  ],
  'algo-strings-geom': [
    { id: 'sat-aho', name: 'Aho-Corasick', kind: 'subskill', description: 'Multi-pattern string-matching automaton scanning text in linear time.' },
    { id: 'sat-rtree', name: 'R-Tree / KD-Tree', kind: 'subskill', description: 'Spatial indexing trees accelerating nearest-neighbor and bounding-box queries.' },
    { id: 'sat-sweep-line', name: 'Sweep Line Algos', kind: 'subskill', description: 'Event-sorted geometric sweeps for segment intersections and Voronoi diagrams.' },
  ],
  'algo-randomized': [
    { id: 'sat-bloom', name: 'Bloom / Cuckoo', kind: 'subskill', description: 'Space-efficient probabilistic set membership filters avoiding costly disk reads.' },
    { id: 'sat-hll', name: 'HyperLogLog', kind: 'subskill', description: 'Estimating billion-item distinct cardinalities in just a few kilobytes of memory.' },
  ],
  'algo-np-approx': [
    { id: 'sat-lp-relax', name: 'LP Relaxation', kind: 'subskill', description: 'Relaxing NP-hard integer programs to linear programs with provable rounding bounds.' },
    { id: 'sat-branch-bound', name: 'Branch & Bound', kind: 'subskill', description: 'Pruning combinatorial search trees via admissible lower bounds.' },
  ],
  'algo-heuristics-sat': [
    { id: 'sat-z3', name: 'Z3 SMT Solver', kind: 'tool', description: 'Microsoft’s SMT solver for bitvectors, arrays, linear arithmetic, and constraint puzzles.' },
    { id: 'sat-cdcl', name: 'CDCL SAT Core', kind: 'subskill', description: 'Unit propagation, watched literals, and conflict-driven clause learning.' },
  ],
  'algo-automata': [
    { id: 'sat-thompson', name: 'Thompson NFA/DFA', kind: 'subskill', description: 'Linear-time regex execution immune to catastrophic ReDoS backtracking.' },
    { id: 'sat-cfg-parsers', name: 'CFG & Pushdown', kind: 'subskill', description: 'Context-free grammars, ambiguity elimination, and LR(1) lookahead tables.' },
  ],
  'algo-type-theory': [
    { id: 'sat-haskell-ocaml', name: 'OCaml / Haskell', kind: 'tool', description: 'Strongly typed functional languages with pattern matching, functors, and GADTs.' },
    { id: 'sat-proptest', name: 'QuickCheck / Prop', kind: 'tool', description: 'Automated random test-case generation with minimal counterexample shrinking.' },
    { id: 'sat-linear-types', name: 'Affine/Linear Types', kind: 'subskill', description: 'Substructural type systems guaranteeing use-once resource safety statically.' },
  ],
  'algo-tla-modelcheck': [
    { id: 'sat-tlaplus', name: 'TLA+ / TLC', kind: 'tool', description: 'Exhaustive state-space model checking for concurrent protocols and Raft-like specs.' },
    { id: 'sat-alloy', name: 'Alloy Analyzer', kind: 'tool', description: 'SAT-backed relational modeling catching subtle design counterexamples fast.' },
  ],
  'algo-proof-assistants': [
    { id: 'sat-lean4', name: 'Lean 4 / Mathlib', kind: 'tool', description: 'Modern dependently typed theorem prover and functional programming language.' },
    { id: 'sat-coq', name: 'Rocq (Coq)', kind: 'tool', description: 'Interactive proof assistant enabling certified OCaml/C code extraction.' },
  ],
  'algo-abstract-interp': [
    { id: 'sat-kani-verus', name: 'Kani / Verus Rust', kind: 'tool', description: 'Bounded model checking and SMT verification directly over Rust functions.' },
    { id: 'sat-dafny', name: 'Dafny Verifier', kind: 'tool', description: 'Verification-aware programming language checking pre/postconditions automatically.' },
  ],
  'algo-sql-relational': [
    { id: 'sat-postgres', name: 'PostgreSQL Deep', kind: 'tool', description: 'GIN/GiST/BRIN indices, CTEs, window functions, JSONB, LISTEN/NOTIFY, and VACUUM.' },
    { id: 'sat-explain', name: 'EXPLAIN ANALYZE', kind: 'subskill', description: 'Reading query plans, buffer hits, join costs, and cardinality misestimates.' },
  ],
  'algo-tx-mvcc': [
    { id: 'sat-sqlite', name: 'SQLite WAL Mode', kind: 'tool', description: 'Embedded ACID relational engine with single-file durability and concurrent readers.' },
    { id: 'sat-rocksdb', name: 'RocksDB / LSM', kind: 'tool', description: 'High-write-throughput embedded LSM-tree storage engine with Bloom filters.' },
    { id: 'sat-ssi', name: 'Serializable SSI', kind: 'subskill', description: 'Detecting dangerous read-write dependency cycles without coarse 2PL locking.' },
  ],
  'algo-query-opt': [
    { id: 'sat-duckdb', name: 'DuckDB / Arrow', kind: 'tool', description: 'In-process vectorized columnar OLAP engine querying Parquet at blazing speed.' },
    { id: 'sat-datafusion', name: 'Apache DataFusion', kind: 'tool', description: 'Extensible Rust SQL query planner and vectorized Arrow execution engine.' },
  ],
  'algo-nosql-specialized': [
    { id: 'sat-redis', name: 'Redis / Valkey', kind: 'tool', description: 'In-memory data structures, Lua scripts, Streams, and sub-millisecond caching.' },
    { id: 'sat-tantivy', name: 'Lucene / Tantivy', kind: 'tool', description: 'Full-text inverted indices, tokenizers, FST dictionaries, and BM25 ranking.' },
  ],
  'algo-data-eng': [
    { id: 'sat-dbt', name: 'dbt Core', kind: 'tool', description: 'Version-controlled modular SQL transformations with automated data tests and lineage.' },
    { id: 'sat-iceberg', name: 'Iceberg / Parquet', kind: 'tool', description: 'Open lakehouse table format with ACID snapshots, schema evolution, and time travel.' },
  ],
  'algo-apex-complexity': [
    { id: 'sat-zstd-ans', name: 'Zstd / tANS Lab', kind: 'subskill', description: 'Asymmetric Numeral Systems achieving arithmetic-coding compression at Huffman speed.' },
    { id: 'sat-rayon', name: 'Rayon Work-Steal', kind: 'tool', description: 'Data-parallel Rust iterators with automatic divide-and-conquer work stealing.' },
  ],
  'algo-apex-formal': [
    { id: 'sat-qiskit', name: 'Qiskit Quantum', kind: 'tool', description: 'Building, transpiling, and simulating quantum gates, Grover, and QFT circuits.' },
    { id: 'sat-compcert', name: 'Certified Code', kind: 'subskill', description: 'End-to-end semantic preservation proofs from spec to executable machine code.' },
  ],
  'algo-apex-databases': [
    { id: 'sat-cockroach', name: 'Cockroach / TiDB', kind: 'tool', description: 'Geo-distributed Raft-replicated SQL databases surviving entire zone failures.' },
    { id: 'sat-clickhouse', name: 'ClickHouse OLAP', kind: 'tool', description: 'Columnar MergeTree storage crunching billions of analytical rows in milliseconds.' },
  ],

  // =========================================================================
  // 7. GRAPHICS & MEDIA
  // =========================================================================
  'gfx-gateway': [
    { id: 'sat-glm-glam', name: 'Matrices & Quats', kind: 'subskill', description: 'MVP transforms, gimbal-lock-free quaternion slerp, and homogeneous clipping.' },
    { id: 'sat-color-spaces', name: 'sRGB / Linear / LCH', kind: 'subskill', description: 'Correct linear-light blending and perceptually uniform OKLCH color math.' },
  ],
  'gfx-dsp': [
    { id: 'sat-cooley-tukey', name: 'Cooley-Tukey FFT', kind: 'subskill', description: 'O(N log N) frequency-domain transforms, Hann windowing, and STFT spectrograms.' },
    { id: 'sat-biquad', name: 'IIR Biquad Filters', kind: 'subskill', description: 'Low-pass, high-pass, notch, and resonant parametric EQ digital filters.' },
  ],
  'gfx-video-codecs': [
    { id: 'sat-ffmpeg', name: 'FFmpeg / libav', kind: 'tool', description: 'Filtergraphs, hardware NVENC/VideoToolbox transcoding, muxing, and VMAF scoring.' },
    { id: 'sat-av1', name: 'AV1 / H.264 Specs', kind: 'subskill', description: 'Block partitioning, intra/inter motion vectors, entropy coding, and GOP tuning.' },
    { id: 'sat-opencv', name: 'OpenCV / ImageProc', kind: 'tool', description: 'Fast C++/Python image filtering, camera calibration, homographies, and optical flow.' },
  ],
  'gfx-streaming': [
    { id: 'sat-livekit', name: 'LiveKit / SFU', kind: 'tool', description: 'Real-time WebRTC Selective Forwarding Units with simulcast and dynamic bandwidth.' },
    { id: 'sat-hls-dash', name: 'LL-HLS / CMAF', kind: 'subskill', description: 'Chunked adaptive bitrate streaming ladders with sub-2-second live glass latency.' },
  ],
  'gfx-dataviz-geo': [
    { id: 'sat-deckgl', name: 'Deck.gl / MapLibre', kind: 'tool', description: 'WebGL/WebGPU vector tile maps and million-point geospatial data overlays.' },
    { id: 'sat-pmtiles', name: 'PMTiles / GeoJSON', kind: 'tool', description: 'Serverless single-file HTTP range-request map tile archives.' },
  ],
  'gfx-creative-coding': [
    { id: 'sat-shadertoy', name: 'Shadertoy / SDFs', kind: 'tool', description: 'Sphere-tracing signed distance fields, smooth booleans, and procedural lighting.' },
    { id: 'sat-p5-hydra', name: 'p5.js / WebAudio', kind: 'tool', description: 'Interactive generative visuals driven by live FFT audio and cursor physics.' },
  ],
  'gfx-gpu-apis': [
    { id: 'sat-renderdoc', name: 'RenderDoc Debug', kind: 'tool', description: 'Frame capture inspecting draw calls, vertex buffers, textures, and pixel shader history.' },
    { id: 'sat-wgpu', name: 'wgpu / WebGPU', kind: 'tool', description: 'Safe, portable modern GPU API running identically across Vulkan, Metal, DX12, and browsers.' },
  ],
  'gfx-lighting-shadows': [
    { id: 'sat-wgsl-glsl', name: 'WGSL / GLSL', kind: 'tool', description: 'Modern shader languages for vertex, fragment, and tiled compute pipelines.' },
    { id: 'sat-ibl', name: 'IBL & Prefiltering', kind: 'subskill', description: 'Split-sum BRDF LUTs and cubemap irradiance/specular mipmaps for realistic PBR.' },
    { id: 'sat-csm', name: 'Cascaded Shadows', kind: 'subskill', description: 'Frustum-split shadow maps with PCF/PCSS soft penumbras over kilometer scenes.' },
  ],
  'gfx-raytracing': [
    { id: 'sat-bvh-sah', name: 'SAH BVH Builder', kind: 'subskill', description: 'Surface Area Heuristic binary trees cutting ray-triangle tests by orders of magnitude.' },
    { id: 'sat-optix-dxr', name: 'DXR / VK RayTrace', kind: 'tool', description: 'Hardware-accelerated RT-core raygen, closest-hit, and any-hit shader pipelines.' },
  ],
  'gfx-procgen': [
    { id: 'sat-simplex', name: 'Simplex / Worley', kind: 'subskill', description: 'Multi-octave fBm gradient and cellular noise for clouds, stone, and biomes.' },
    { id: 'sat-wfc', name: 'Wave Function Col.', kind: 'subskill', description: 'Constraint-propagating tile synthesis generating coherent procedural levels.' },
  ],
  'gfx-geometry-proc': [
    { id: 'sat-blender-py', name: 'Blender / glTF 2.0', kind: 'tool', description: 'Scriptable 3D asset pipelines, Draco mesh compression, and KTX2 GPU textures.' },
    { id: 'sat-halfedge', name: 'Half-Edge Meshes', kind: 'subskill', description: 'Topological mesh representation enabling O(1) neighbor traversal and subdivision.' },
  ],
  'gfx-game-loop-ecs': [
    { id: 'sat-bevy-flecs', name: 'Bevy / Flecs ECS', kind: 'tool', description: 'Data-oriented archetype ECS engines with parallel system scheduling.' },
    { id: 'sat-godot-unity', name: 'Godot / Unreal', kind: 'tool', description: 'Production game engines, scene trees, shader graphs, and cross-platform export.' },
  ],
  'gfx-animation-ik': [
    { id: 'sat-fabrik', name: 'FABRIK / CCD IK', kind: 'subskill', description: 'Iterative inverse kinematics solvers for procedural limbs and terrain footing.' },
    { id: 'sat-dualquat', name: 'Dual Quaternions', kind: 'subskill', description: 'Volume-preserving skeletal skinning eliminating candy-wrapper joint collapse.' },
    { id: 'sat-rapier-jolt', name: 'Jolt / Rapier Phys', kind: 'tool', description: 'High-performance multi-threaded rigid-body physics and character controllers.' },
  ],
  'gfx-netcode': [
    { id: 'sat-ggpo', name: 'GGPO Rollback', kind: 'subskill', description: 'Zero-input-delay speculative simulation rolling back and resimulating on late packets.' },
    { id: 'sat-snapshot-delta', name: 'Bit-Packed Deltas', kind: 'subskill', description: 'Quantized entity diffs fitting 60Hz multiplayer state into tiny UDP datagrams.' },
  ],
  'gfx-xr-spatial': [
    { id: 'sat-openxr', name: 'OpenXR Runtime', kind: 'tool', description: 'Cross-vendor VR/AR API for stereo swapchains, pose prediction, and hand input.' },
    { id: 'sat-foveated', name: 'Foveated Render', kind: 'subskill', description: 'Concentrating GPU shading rate at gaze center to hit crisp 90–120fps stereo.' },
  ],
  'gfx-tools-editors': [
    { id: 'sat-imgui', name: 'Dear ImGui / egui', kind: 'tool', description: 'Immediate-mode C++/Rust UIs powering in-engine profilers, gizmos, and inspectors.' },
    { id: 'sat-hotreload', name: 'Shader Hot-Reload', kind: 'subskill', description: 'File-watching SPIR-V/WGSL recompilation with instant in-viewport feedback.' },
  ],
  'gfx-apex-media': [
    { id: 'sat-juce-clap', name: 'JUCE / CLAP Audio', kind: 'tool', description: 'Cross-platform C++ audio plugin frameworks for DAW synthesizers and DSP effects.' },
    { id: 'sat-webcodecs', name: 'WebCodecs API', kind: 'tool', description: 'Direct browser access to hardware video encoders and decoders.' },
  ],
  'gfx-apex-3d': [
    { id: 'sat-vulkan', name: 'Vulkan 1.3 Dynamic', kind: 'tool', description: 'Explicit GPU command buffers, dynamic rendering, and bindless descriptor indexing.' },
    { id: 'sat-threejs', name: 'Three.js / R3F', kind: 'tool', description: 'Declarative 3D web scenes, custom post-processing, and instanced WebGL/WebGPU.' },
  ],
  'gfx-apex-engines': [
    { id: 'sat-recast', name: 'Recast NavMesh', kind: 'tool', description: 'Voxelized navigation mesh generation and dynamic crowd pathfinding.' },
    { id: 'sat-lua-wasm-scr', name: 'Lua / WASM Modding', kind: 'subskill', description: 'Embedding fast sandboxed scripting engines for gameplay logic and user mods.' },
  ],

  // =========================================================================
  // 8. EMBEDDED & IOT
  // =========================================================================
  'emb-gateway': [
    { id: 'sat-logic-analyzer', name: 'Saleae / Sigrok', kind: 'tool', description: 'Capturing and protocol-decoding digital SPI, I2C, UART, and CAN bus waveforms.' },
    { id: 'sat-datasheets', name: 'Register Maps', kind: 'subskill', description: 'Reading silicon reference manuals, timing diagrams, and bitfield masks accurately.' },
  ],
  'emb-baremetal': [
    { id: 'sat-probe-rs', name: 'probe-rs / OpenOCD', kind: 'tool', description: 'Flashing, SWD/JTAG debugging, and zero-overhead RTT logging on Cortex-M & RISC-V.' },
    { id: 'sat-stm32-esp', name: 'STM32 & ESP32', kind: 'tool', description: 'Bringing up ARM Cortex-M and Wi-Fi/BLE RISC-V microcontrollers from scratch.' },
  ],
  'emb-rtos': [
    { id: 'sat-zephyr', name: 'Zephyr RTOS', kind: 'tool', description: 'DeviceTree-driven open-source RTOS with BLE, networking, and MCUboot built in.' },
    { id: 'sat-freertos', name: 'FreeRTOS / Embassy', kind: 'tool', description: 'Preemptive RTOS tasks and zero-allocation async Rust embedded executors.' },
    { id: 'sat-can-fd', name: 'CAN-FD / SocketCAN', kind: 'tool', description: 'Deterministic automotive and robotics bus framing with Linux SocketCAN tools.' },
  ],
  'emb-power-mgmt': [
    { id: 'sat-ppk2', name: 'Power Profiler PPK2', kind: 'tool', description: 'Measuring sub-microamp sleep currents and millisecond radio transmit spikes.' },
    { id: 'sat-rtc-wake', name: 'Deep Sleep / RTC', kind: 'subskill', description: 'Designing duty-cycled sensor nodes running 3+ years on a single coin cell.' },
  ],
  'emb-bootloaders-ota': [
    { id: 'sat-mcuboot', name: 'MCUboot A/B Swap', kind: 'tool', description: 'Cryptographically signed dual-slot firmware upgrades with automatic crash rollback.' },
    { id: 'sat-watchdogs', name: 'Hardware Watchdogs', kind: 'subskill', description: 'Self-recovering firmware loops protected against lockups and brownouts.' },
  ],
  'emb-embedded-linux': [
    { id: 'sat-yocto-br', name: 'Yocto & Buildroot', kind: 'tool', description: 'Building reproducible, minimal read-only embedded Linux images for ARM/RISC-V.' },
    { id: 'sat-uboot-dts', name: 'U-Boot & DeviceTree', kind: 'tool', description: 'Bootloader configuration and hardware peripheral description trees (.dts).' },
  ],
  'emb-digital-logic': [
    { id: 'sat-cdc', name: 'Clock Domain Cross', kind: 'subskill', description: 'Eliminating metastability across async clock domains with Gray-code FIFOs.' },
    { id: 'sat-fsm-rtl', name: 'Mealy/Moore FSMs', kind: 'subskill', description: 'Synthesizable one-hot and binary state machines with deterministic reset states.' },
  ],
  'emb-fpga-synth': [
    { id: 'sat-verilator', name: 'Verilator / Icarus', kind: 'tool', description: 'Compiling SystemVerilog RTL into blazing-fast cycle-accurate C++ simulators.' },
    { id: 'sat-yosys-vivado', name: 'Yosys / Vivado', kind: 'tool', description: 'Open-source and vendor RTL synthesis, place-and-route, and timing closure.' },
    { id: 'sat-axi4', name: 'AXI4 / Wishbone', kind: 'subskill', description: 'Standard on-chip memory-mapped and streaming bus handshakes (valid/ready).' },
  ],
  'emb-pcb-design': [
    { id: 'sat-kicad', name: 'KiCad 8 PCB', kind: 'tool', description: 'Schematic capture, 4-layer impedance-matched layout, DRC checks, and Gerber fab.' },
    { id: 'sat-spice', name: 'LTspice / Analog', kind: 'tool', description: 'Simulating buck regulators, RC filters, op-amps, and ESD protection circuits.' },
  ],
  'emb-hw-verif': [
    { id: 'sat-cocotb', name: 'Cocotb Testbenches', kind: 'tool', description: 'Coroutine-based Python RTL verification suites replacing verbose Verilog testbenches.' },
    { id: 'sat-symbiyosys', name: 'SymbiYosys Formal', kind: 'tool', description: 'Mathematically proving RTL assertions hold across all possible input sequences.' },
  ],
  'emb-hw-accel': [
    { id: 'sat-systolic', name: 'Systolic Arrays', kind: 'subskill', description: 'Pipelined 2D MAC grids powering TPU/NPU matrix multiplication accelerators.' },
    { id: 'sat-litex', name: 'LiteX SoC Builder', kind: 'tool', description: 'Python-driven FPGA SoC framework wiring RISC-V CPUs, DDR, and Ethernet cores.' },
  ],
  'emb-sensors-control': [
    { id: 'sat-kalman', name: 'Kalman / EKF Fusion', kind: 'subskill', description: 'Optimal state estimation fusing noisy IMU, GPS, and encoder measurements.' },
    { id: 'sat-foc', name: 'BLDC / FOC Control', kind: 'subskill', description: 'Field-oriented torque control for smooth, silent brushless robotics actuators.' },
  ],
  'emb-ros2': [
    { id: 'sat-gazebo-isaac', name: 'Gazebo / Isaac Sim', kind: 'tool', description: 'Physics-accurate multi-sensor robot simulation before touching physical hardware.' },
    { id: 'sat-rviz-foxglove', name: 'Foxglove / RViz2', kind: 'tool', description: 'Real-time 3D telemetry visualization of LiDAR clouds, TF2 frames, and trajectories.' },
    { id: 'sat-mqtt-emqx', name: 'Mosquitto / MQTT', kind: 'tool', description: 'Lightweight pub/sub IoT telemetry brokers with QoS levels and mTLS auth.' },
  ],
  'emb-slam-nav': [
    { id: 'sat-nav2', name: 'ROS 2 Nav2', kind: 'tool', description: 'Costmaps, recovery behaviors, AMCL localization, and MPPI trajectory controllers.' },
    { id: 'sat-graph-slam', name: 'Pose Graph SLAM', kind: 'subskill', description: 'Loop-closure detection and nonlinear least-squares map optimization (g2o/GTSAM).' },
  ],
  'emb-tinyml': [
    { id: 'sat-tflite-micro', name: 'TFLite Micro / CMSIS', kind: 'tool', description: 'Static-arena INT8 neural network inference running on 256KB Cortex-M MCUs.' },
    { id: 'sat-jetson', name: 'Jetson / Hailo NPU', kind: 'tool', description: 'Low-wattage edge AI compute modules running real-time TensorRT vision pipelines.' },
  ],
  'emb-kinematics': [
    { id: 'sat-pinocchio', name: 'Pinocchio / Drake', kind: 'tool', description: 'Rigid-body robotics dynamics, analytical Jacobians, and trajectory optimization.' },
    { id: 'sat-mpc-ctrl', name: 'MPC Controllers', kind: 'subskill', description: 'Receding-horizon constrained optimal control for agile drones and legged robots.' },
  ],
  'emb-apex-firmware': [
    { id: 'sat-memfault', name: 'Memfault Fleet', kind: 'tool', description: 'Remote MCU crash coredump collection and staged firmware OTA rollouts.' },
    { id: 'sat-defmt', name: 'defmt & RTT Logs', kind: 'tool', description: 'Ultra-compact deferred formatting logs saving precious microcontroller Flash/CPU.' },
  ],
  'emb-apex-fpga': [
    { id: 'sat-openlane', name: 'OpenLane / Sky130', kind: 'tool', description: 'Open-source RTL-to-GDSII silicon tapeout flow via TinyTapeout and Efabless.' },
    { id: 'sat-riscv-isa', name: 'RISC-V Custom Ext', kind: 'subskill', description: 'Extending open RISC-V cores with custom vector or cryptographic instructions.' },
  ],
  'emb-apex-robotics': [
    { id: 'sat-px4', name: 'PX4 / ArduPilot', kind: 'tool', description: 'Open-source autonomous drone flight stacks, MAVLink telemetry, and offboard control.' },
    { id: 'sat-mujoco-rl', name: 'MuJoCo Sim2Real', kind: 'tool', description: 'Domain-randomized locomotion RL policies transferring cleanly to real quadrupeds.' },
  ],

  // =========================================================================
  // 9. ENGINEERING & PRO TOOLS
  // =========================================================================
  'eng-gateway': [
    { id: 'sat-markdown', name: 'Markdown & Docs', kind: 'tool', description: 'Clear READMEs, structured issue templates, and reproducible bug reports.' },
    { id: 'sat-shortcuts', name: 'Keyboard-First Nav', kind: 'subskill', description: 'Fuzzy finders (fzf), command palettes, and split-pane terminal productivity.' },
  ],
  'eng-git-mastery': [
    { id: 'sat-gh-cli', name: 'GitHub CLI (gh)', kind: 'tool', description: 'Managing PRs, CI checks, releases, and API queries without leaving the terminal.' },
    { id: 'sat-git-bisect', name: 'Bisect & Worktrees', kind: 'subskill', description: 'Binary-searching regressions across commits and juggling parallel branches cleanly.' },
  ],
  'eng-api-tooling': [
    { id: 'sat-postman', name: 'Postman / Bruno', kind: 'tool', description: 'Shared API collections, environment variables, pre-request scripts, and smoke tests.' },
    { id: 'sat-swagger', name: 'OpenAPI / Swagger', kind: 'tool', description: 'Schema-first API documentation generating typed clients and mock servers.' },
    { id: 'sat-httpie', name: 'HTTPie / curl', kind: 'tool', description: 'Ergonomic terminal HTTP inspection, verbose TLS debugging, and JSON piping.' },
  ],
  'eng-code-review': [
    { id: 'sat-graphite', name: 'Stacked PRs', kind: 'tool', description: 'Splitting large features into tiny reviewable dependent pull requests.' },
    { id: 'sat-precommit', name: 'Pre-commit / Biome', kind: 'tool', description: 'Sub-second local formatting and lint checks before commits ever hit CI.' },
  ],
  'eng-reproducible-env': [
    { id: 'sat-docker-compose', name: 'Docker Compose', kind: 'tool', description: 'Spinning up local Postgres, Redis, Kafka, and app services with one command.' },
    { id: 'sat-mise-nix', name: 'mise / Devbox / Nix', kind: 'tool', description: 'Pinning exact Node, Python, Rust, and Go versions per repository automatically.' },
  ],
  'eng-cli-design': [
    { id: 'sat-clap-cobra', name: 'Clap / Cobra CLIs', kind: 'tool', description: 'Self-documenting CLI parsers with shell completions and structured subcommands.' },
    { id: 'sat-tui', name: 'Ratatui / BubbleTea', kind: 'tool', description: 'Interactive terminal UIs with live charts, tables, and responsive keyboard nav.' },
  ],
  'eng-issue-tracking': [
    { id: 'sat-jira', name: 'Jira Workflows', kind: 'tool', description: 'Epics, sprint boards, JQL queries, issue links, and automated GitHub PR transitions.' },
    { id: 'sat-linear', name: 'Linear Cycles', kind: 'tool', description: 'Fast keyboard-driven issue triage, cycles, roadmaps, and customer-request links.' },
  ],
  'eng-feature-flags': [
    { id: 'sat-launchdarkly', name: 'LaunchDarkly', kind: 'tool', description: 'Enterprise targeted feature flags, kill switches, and progressive rollout rules.' },
    { id: 'sat-posthog', name: 'PostHog Flags/Rep', kind: 'tool', description: 'Open-source feature flags unified with session replay, funnels, and A/B tests.' },
    { id: 'sat-openfeature', name: 'OpenFeature SDK', kind: 'tool', description: 'Vendor-neutral feature flag abstraction preventing SDK lock-in.' },
  ],
  'eng-product-analytics': [
    { id: 'sat-amplitude', name: 'Amplitude / Mixpanel', kind: 'tool', description: 'Retention cohorts, funnel conversion diagnostics, and self-serve product queries.' },
    { id: 'sat-tracking-plan', name: 'Typed Events Plan', kind: 'subskill', description: 'Schema-validated analytics events preventing silent metric breakage.' },
  ],
  'eng-design-collab': [
    { id: 'sat-figma', name: 'Figma Dev Mode', kind: 'tool', description: 'Inspecting component tokens, auto-layout specs, and design system variables.' },
    { id: 'sat-excalidraw', name: 'Excalidraw / Mermaid', kind: 'tool', description: 'Fast visual architecture sketches and version-controlled Markdown diagrams.' },
  ],
  'eng-oss-community': [
    { id: 'sat-renovate', name: 'Renovate / Dependabot', kind: 'tool', description: 'Automated dependency update PRs with grouping and CI auto-merge rules.' },
    { id: 'sat-gh-templates', name: 'Issue & PR Forms', kind: 'tool', description: 'Structured YAML issue forms capturing reproduction steps and environment info.' },
  ],
  'eng-testing-pyramid': [
    { id: 'sat-testcontainers', name: 'Testcontainers', kind: 'tool', description: 'Spinning up ephemeral real Docker databases and brokers inside integration tests.' },
    { id: 'sat-pytest-vitest', name: 'Vitest & Pytest', kind: 'tool', description: 'Fast parallel test runners with fixtures, parameterized matrices, and coverage.' },
  ],
  'eng-load-testing': [
    { id: 'sat-k6', name: 'Grafana k6', kind: 'tool', description: 'Developer-friendly JS load testing scripts with pass/fail p95/p99 thresholds in CI.' },
    { id: 'sat-locust', name: 'Locust Load Sim', kind: 'tool', description: 'Distributed Python user-behavior swarms stress-testing web and API endpoints.' },
    { id: 'sat-sentry', name: 'Sentry Release Ops', kind: 'tool', description: 'Real-time exception grouping, source-mapped stack traces, and regression alerts.' },
  ],
  'eng-contract-testing': [
    { id: 'sat-pact', name: 'Pact Contracts', kind: 'tool', description: 'Consumer-driven API contract verification decoupling microservice test deploys.' },
    { id: 'sat-flyway-atlas', name: 'Atlas / Flyway DB', kind: 'tool', description: 'Linted, versioned schema migrations preventing table-locking outages.' },
  ],
  'eng-apm-dashboards': [
    { id: 'sat-datadog', name: 'Datadog APM', kind: 'tool', description: 'Unified distributed traces, flamegraphs, logs, monitors, and infrastructure metrics.' },
    { id: 'sat-grafana-loki', name: 'Grafana & Loki', kind: 'tool', description: 'Open-source dashboards correlating Prometheus metrics, Loki logs, and Tempo traces.' },
  ],
  'eng-mutation-chaos': [
    { id: 'sat-stryker', name: 'Stryker Mutants', kind: 'tool', description: 'Injecting subtle AST bugs to verify your unit tests actually catch regressions.' },
    { id: 'sat-toxiproxy', name: 'Toxiproxy Faults', kind: 'tool', description: 'Simulating TCP latency, bandwidth caps, and dropped connections in local tests.' },
  ],
  'eng-apex-devex': [
    { id: 'sat-ast-grep', name: 'ast-grep Codemods', kind: 'tool', description: 'Structural AST search-and-replace migrating large codebases cleanly in seconds.' },
    { id: 'sat-goreleaser', name: 'GoReleaser / Csets', kind: 'tool', description: 'Automated multi-OS binaries, checksums, Homebrew taps, and changelog publishing.' },
  ],
  'eng-apex-delivery': [
    { id: 'sat-notion-conf', name: 'Notion / Confluence', kind: 'tool', description: 'Structured team wikis, RFC libraries, onboarding hubs, and decision logs.' },
    { id: 'sat-pagerduty', name: 'PagerDuty / Inc.io', kind: 'tool', description: 'On-call rotations, escalation policies, Slack incident rooms, and postmortem tracking.' },
  ],
  'eng-apex-quality': [
    { id: 'sat-sonarqube', name: 'SonarQube Gates', kind: 'tool', description: 'Continuous static quality gates catching code smells, coverage drops, and hotspots.' },
    { id: 'sat-checkly', name: 'Checkly Synthetics', kind: 'tool', description: 'Monitoring-as-code running Playwright checks globally every minute.' },
  ],
};
