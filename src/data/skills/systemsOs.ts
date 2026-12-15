import type { DomainSeed } from '../../types/skill';

export const SYSTEMS_OS_DOMAIN: DomainSeed = {
  domainId: 'systems-os',
  gateway: {
    id: 'sys-gateway',
    name: 'Systems Programming Core',
    shortName: 'Systems Core',
    description:
      'Understanding how software executes directly on hardware: memory layout, stacks vs heaps, pointers, system calls, and POSIX interfaces.',
    competencies: [
      'Trace program execution from source code to CPU instructions and syscalls',
      'Manage manual memory lifecycles safely without leaks or undefined behavior',
      'Use Linux tooling (strace, ldd, objdump, gdb) to diagnose runtime faults',
    ],
    tags: ['c', 'rust', 'posix', 'memory', 'linux'],
  },
  branches: [
    {
      id: 'sys-kernel-os',
      name: 'Kernel & Operating Systems',
      pillar: {
        id: 'sys-processes-threads',
        name: 'Processes, Threads & Scheduling',
        shortName: 'Scheduling',
        description:
          'Context switching, preemptive multitasking, CFS/EEVDF schedulers, signals, fork/exec lifecycle, and synchronization primitives.',
        competencies: [
          'Implement a custom shell with pipes, redirection, and job control',
          'Build mutexes, semaphores, and condition variables safely',
        ],
        tags: ['os', 'threads', 'scheduler', 'posix', 'signals'],
      },
      foundations: [
        {
          id: 'sys-virtual-memory',
          name: 'Virtual Memory & Paging',
          shortName: 'Virtual Mem',
          description:
            'Page tables, TLBs, copy-on-write, memory-mapped files (mmap), page faults, and custom dynamic allocators (malloc/slab).',
          competencies: [
            'Implement a custom memory allocator (free list, buddy, or slab)',
            'Explain multi-level page table walks and TLB shootdowns',
          ],
          tags: ['mmap', 'paging', 'tlb', 'allocator'],
        },
        {
          id: 'sys-ipc-syscalls',
          name: 'System Calls & IPC',
          shortName: 'Syscalls & IPC',
          description:
            'User/kernel mode transitions, pipes, Unix domain sockets, shared memory rings, futexes, and asynchronous I/O (epoll/kqueue).',
          competencies: [
            'Build high-concurrency event loops over epoll/kqueue',
            'Design zero-copy shared memory IPC channels between processes',
          ],
          tags: ['syscalls', 'ipc', 'epoll', 'shared-memory'],
        },
      ],
      notable: {
        id: 'sys-filesystems',
        name: 'File Systems & Storage I/O',
        shortName: 'File Systems',
        description:
          'Inodes, VFS layers, journaling (ext4), copy-on-write trees (Btrfs/ZFS), page cache, FUSE userspace filesystems, and NVMe queues.',
        competencies: [
          'Implement a working FUSE or toy disk filesystem with crash recovery',
          'Reason about fsync, write barriers, and durability guarantees',
        ],
        tags: ['filesystem', 'fuse', 'vfs', 'ext4', 'nvme'],
      },
      specializations: [
        {
          id: 'sys-ebpf',
          name: 'eBPF & Kernel Observability',
          shortName: 'eBPF',
          description:
            'Writing verifier-safe eBPF programs for XDP packet filtering, dynamic syscall tracing, LSM security hooks, and zero-overhead profiling.',
          competencies: [
            'Write eBPF kprobes/tracepoints or XDP programs with CO-RE',
            'Stream kernel telemetry efficiently via ring buffers',
          ],
          tags: ['ebpf', 'xdp', 'linux-kernel', 'tracing'],
        },
        {
          id: 'sys-drivers',
          name: 'Device Drivers & Interrupts',
          shortName: 'Drivers & IRQ',
          description:
            'PCIe enumeration, MMIO registers, DMA ring buffers, top/bottom-half interrupt handling, and character/block driver development.',
          competencies: [
            'Write a Linux kernel module or bare-metal virtio driver',
            'Manage DMA coherent buffers and interrupt latency safely',
          ],
          tags: ['drivers', 'dma', 'interrupts', 'kernel-module'],
        },
        {
          id: 'sys-io-uring',
          name: 'Async Kernel I/O (io_uring)',
          shortName: 'io_uring',
          description:
            'Submission/completion ring buffers, registered buffers, batched async syscalls, and thread-per-core storage/network servers.',
          competencies: [
            'Build a high-throughput async I/O engine using io_uring',
            'Eliminate syscall overhead via submission queue polling',
          ],
          tags: ['io_uring', 'async-io', 'linux', 'high-throughput'],
        },
      ],
      mastery: [
        {
          id: 'sys-custom-os',
          name: 'OS Kernel From Scratch',
          shortName: 'Custom Kernel',
          description:
            'Booting on x86-64/RISC-V/ARM64: GDT/IDT, page frame allocators, preemptive scheduler, user-mode ELF execution, and syscall ABI.',
          competencies: [
            'Boot a hobby OS kernel in QEMU with multitasking and virtual memory',
            'Load and run isolated Ring-3 userland binaries',
          ],
          tags: ['osdev', 'kernel', 'bootloader', 'riscv', 'x86-64'],
        },
        {
          id: 'sys-linux-internals',
          name: 'Linux Kernel Hacking & Patching',
          shortName: 'Linux Internals',
          description:
            'Navigating Linux kernel subsystems (mm, sched, net, fs), RCU synchronization, lockdep verification, and upstream patch workflows.',
          competencies: [
            'Compile, boot, and debug custom Linux kernels with KGDB/QEMU',
            'Understand Read-Copy-Update (RCU) and kernel lock hierarchies',
          ],
          tags: ['linux', 'rcu', 'kernel-dev', 'mm'],
        },
        {
          id: 'sys-microkernels',
          name: 'Microkernels & Capability OS',
          shortName: 'Microkernels',
          description:
            'Capability-based security (seL4), IPC fastpaths, formal isolation proofs, and unikernel architectures.',
          competencies: [
            'Contrast monolithic, microkernel, and unikernel trust boundaries',
            'Design capability-isolated userspace system services',
          ],
          tags: ['microkernel', 'sel4', 'unikernel', 'capabilities'],
        },
      ],
      apex: {
        id: 'sys-apex-kernel',
        name: 'Kernel & Operating Systems',
        shortName: 'Kernel & Operating Systems',
        description:
          'Capstone mastery of operating system architecture, custom kernels, filesystems, eBPF subsystems, and hardware-software boundaries.',
        competencies: [
          'Build or extend operating system kernels and storage/networking subsystems',
          'Debug the hardest hardware/kernel boundary bugs with confidence',
        ],
        tags: ['kernel', 'operating-systems', 'capstone'],
      },
    },
    {
      id: 'sys-lowlevel-compilers',
      name: 'Low-Level & Compilers',
      pillar: {
        id: 'sys-c-cpp-rust',
        name: 'C, C++ & Rust Systems Craft',
        shortName: 'C / C++ / Rust',
        description:
          'Ownership, lifetimes, zero-cost abstractions, RAII, FFI boundaries, undefined behavior sanitizers, and deterministic resource control.',
        competencies: [
          'Write idiomatic, memory-safe Rust and modern C++20/23',
          'Audit unsafe blocks and C ABI FFI interfaces with ASan/MSan/Miri',
        ],
        tags: ['rust', 'cpp', 'c', 'ffi', 'sanitizers'],
      },
      foundations: [
        {
          id: 'sys-assembly',
          name: 'CPU Architecture & Assembly',
          shortName: 'Assembly',
          description:
            'x86-64 and ARM64 ISAs, calling conventions (System V ABI), pipelining, branch prediction, out-of-order execution, and register allocation.',
          competencies: [
            'Read disassembled compiler output to verify codegen quality',
            'Write hand-tuned assembly routines respecting ABI invariants',
          ],
          tags: ['x86-64', 'arm64', 'assembly', 'abi', 'cpu'],
        },
        {
          id: 'sys-parsing-ast',
          name: 'Lexing, Parsing & ASTs',
          shortName: 'Parsers & AST',
          description:
            'Recursive descent, Pratt parsing, LR/GLR parser generators, syntax trees, error recovery, and incremental parsing (Tree-sitter).',
          competencies: [
            'Build a clean lexer and Pratt parser with rich diagnostic spans',
            'Design typed ASTs and semantic symbol tables',
          ],
          tags: ['parser', 'lexer', 'ast', 'pratt', 'tree-sitter'],
        },
      ],
      notable: {
        id: 'sys-typecheck-ir',
        name: 'Type Checking & Intermediate Reps',
        shortName: 'Types & SSA IR',
        description:
          'Bidirectional type checking, Hindley-Milner inference, control-flow graphs (CFGs), Static Single Assignment (SSA), and dataflow analysis.',
        competencies: [
          'Implement Hindley-Milner type inference or borrow-style analysis',
          'Lower high-level ASTs into SSA intermediate representation',
        ],
        tags: ['ssa', 'ir', 'type-checker', 'cfg', 'compiler'],
      },
      specializations: [
        {
          id: 'sys-llvm-codegen',
          name: 'LLVM, Optimization & Codegen',
          shortName: 'LLVM & Codegen',
          description:
            'Writing optimization passes (inlining, GVN, loop unrolling, vectorization), instruction selection, and targeting LLVM/Cranelift backends.',
          competencies: [
            'Emit executable machine code via LLVM or Cranelift',
            'Implement classic dataflow optimizations (DCE, constant folding, LICM)',
          ],
          tags: ['llvm', 'cranelift', 'optimization', 'codegen'],
        },
        {
          id: 'sys-linkers-elf',
          name: 'Linkers, Loaders & Binary Formats',
          shortName: 'Linkers & ELF',
          description:
            'ELF/Mach-O/PE internals, symbol resolution, relocations, PLT/GOT dynamic linking, DWARF debug info, and LTO.',
          competencies: [
            'Inspect and parse ELF headers, sections, and relocation tables',
            'Explain dynamic loading, PIC, and link-time optimization',
          ],
          tags: ['elf', 'linker', 'loader', 'dwarf', 'lto'],
        },
        {
          id: 'sys-vm-gc',
          name: 'Bytecode VMs & Garbage Collection',
          shortName: 'VMs & GC',
          description:
            'Stack vs register bytecode interpreters, mark-sweep, generational copying, tri-color concurrent GC, and NaN-boxing.',
          competencies: [
            'Build a fast bytecode VM with mark-and-sweep or generational GC',
            'Analyze GC pause latency vs throughput trade-offs',
          ],
          tags: ['vm', 'bytecode', 'garbage-collection', 'runtime'],
        },
      ],
      mastery: [
        {
          id: 'sys-jit',
          name: 'JIT Compilation & Deoptimization',
          shortName: 'JIT Compilers',
          description:
            'Tiered compilation, inline caches, speculative optimization, on-stack replacement (OSR), and runtime machine-code emission.',
          competencies: [
            'Emit executable machine code at runtime with W^X memory protection',
            'Implement polymorphic inline caches or trace-based JIT',
          ],
          tags: ['jit', 'osr', 'inline-cache', 'v8', 'wasmtime'],
        },
        {
          id: 'sys-lsp-devtools',
          name: 'Language Servers & Static Analysis',
          shortName: 'LSP & Linters',
          description:
            'Building incremental query-based compilers (Salsa), LSP servers, IDE refactoring engines, and custom static analyzers.',
          competencies: [
            'Implement an LSP server with go-to-definition, hover, and live diagnostics',
            'Build incremental recomputation caches for sub-10ms editor feedback',
          ],
          tags: ['lsp', 'static-analysis', 'salsa', 'ide-tooling'],
        },
        {
          id: 'sys-dsl-mlir',
          name: 'Domain-Specific Compilers & MLIR',
          shortName: 'DSLs & MLIR',
          description:
            'Multi-level IR dialects for GPU kernels, SQL query compilation, shader graphs, or tensor accelerators.',
          competencies: [
            'Design a domain-specific compiler targeting CPU/GPU accelerators',
            'Lower high-level algebraic dialects into fused native loops',
          ],
          tags: ['mlir', 'dsl', 'tensor-compiler', 'triton'],
        },
      ],
      apex: {
        id: 'sys-apex-compilers',
        name: 'Low-Level & Compilers',
        shortName: 'Low-Level & Compilers',
        description:
          'Capstone mastery in programming language implementation, optimizing compilers, JIT runtimes, linkers, and static analysis infrastructure.',
        competencies: [
          'Design and ship a complete compiled language, JIT runtime, or compiler backend',
          'Reason effortlessly across high-level semantics and emitted machine instructions',
        ],
        tags: ['compilers', 'languages', 'low-level', 'capstone'],
      },
    },
    {
      id: 'sys-virt-perf',
      name: 'Virtualization & High-Perf Systems',
      pillar: {
        id: 'sys-concurrency',
        name: 'Memory Models & Concurrency',
        shortName: 'Concurrency',
        description:
          'C++/Rust memory ordering (Acquire/Release, SeqCst), atomic CAS loops, false sharing, and deadlock-free multi-threaded design.',
        competencies: [
          'Diagnose subtle data races using ThreadSanitizer and Loom',
          'Avoid cache-line ping-ponging and false sharing in hot paths',
        ],
        tags: ['atomics', 'memory-model', 'concurrency', 'multithreading'],
      },
      foundations: [
        {
          id: 'sys-containers-linux',
          name: 'Linux Namespaces & cgroups',
          shortName: 'Containers',
          description:
            'How containers actually work under the hood: PID/net/mount namespaces, cgroups v2 resource limits, overlayfs, and seccomp.',
          competencies: [
            'Build a minimal container runtime in C/Go/Rust using clone/unshare',
            'Configure cgroups v2 CPU/memory isolation and seccomp filters',
          ],
          tags: ['namespaces', 'cgroups', 'overlayfs', 'oci'],
        },
        {
          id: 'sys-profiling',
          name: 'Hardware Profiling & Flamegraphs',
          shortName: 'Profiling',
          description:
            'Hardware performance counters (IPC, L1/L3 cache misses, branch mispredicts) with perf, VTune, Tracy, and differential flamegraphs.',
          competencies: [
            'Identify cache-bound vs compute-bound bottlenecks with perf stat',
            'Drive systematic, benchmark-verified 10x performance optimizations',
          ],
          tags: ['perf', 'flamegraph', 'benchmarking', 'cache'],
        },
      ],
      notable: {
        id: 'sys-simd-dataoriented',
        name: 'SIMD & Data-Oriented Design',
        shortName: 'SIMD & DOD',
        description:
          'Struct-of-Arrays layouts, cache-oblivious algorithms, AVX2/AVX-512/NEON intrinsics, and branchless vector processing.',
        competencies: [
          'Vectorize parsing, hashing, or numerical kernels using SIMD intrinsics',
          'Refactor pointer-heavy OOP graphs into cache-friendly flat arrays',
        ],
        tags: ['simd', 'avx2', 'neon', 'data-oriented', 'cache-friendly'],
      },
      specializations: [
        {
          id: 'sys-lockfree',
          name: 'Lock-Free Data Structures',
          shortName: 'Lock-Free',
          description:
            'SPSC/MPMC ring buffers, Michael-Scott queues, hazard pointers, epoch-based memory reclamation, and ABA problem prevention.',
          competencies: [
            'Implement a wait-free SPSC ring buffer or lock-free work-stealing deque',
            'Design safe memory reclamation without garbage collection',
          ],
          tags: ['lock-free', 'ring-buffer', 'epoch', 'hazard-pointers'],
        },
        {
          id: 'sys-hypervisors',
          name: 'Hypervisors & Virtualization (KVM)',
          shortName: 'Hypervisors',
          description:
            'Hardware-assisted virtualization (VT-x/AMD-V), KVM ioctl API, VirtIO paravirtual devices, MicroVMs (Firecracker), and live migration.',
          competencies: [
            'Build a minimal VMM using Linux /dev/kvm',
            'Explain EPT/NPT nested paging and VMExit performance costs',
          ],
          tags: ['kvm', 'qemu', 'firecracker', 'vmm', 'virtio'],
        },
        {
          id: 'sys-kernel-bypass',
          name: 'Kernel Bypass & Ultra-Low Latency',
          shortName: 'Kernel Bypass',
          description:
            'DPDK, RDMA, Solarflare/ef_vi, CPU pinning, isolated cores, NUMA-aware memory allocation, and sub-microsecond tail latency.',
          competencies: [
            'Design deterministic low-jitter pipelines with CPU/NUMA pinning',
            'Measure and crush p99.99 tail latencies under load',
          ],
          tags: ['dpdk', 'rdma', 'numa', 'low-latency', 'hft'],
        },
      ],
      mastery: [
        {
          id: 'sys-emulators',
          name: 'Hardware Emulators & Binary Trans.',
          shortName: 'Emulators',
          description:
            'Cycle-accurate CPU/PPU/APU emulation, dynamic binary translation (TCG/Rosetta), and deterministic replay debugging.',
          competencies: [
            'Write a working console or RISC-V/x86 emulator passing test ROMs',
            'Implement dynamic recompilation or cycle-accurate bus timing',
          ],
          tags: ['emulator', 'binary-translation', 'chip8', 'gameboy', 'riscv'],
        },
        {
          id: 'sys-sandboxing',
          name: 'Isolation & Multi-Tenant Sandboxes',
          shortName: 'Sandboxing',
          description:
            'Combining MicroVMs, gVisor, seccomp-BPF, Landlock, and WebAssembly component isolation to execute untrusted code safely.',
          competencies: [
            'Design defense-in-depth sandboxes with millisecond cold starts',
            'Audit syscall attack surfaces and side-channel mitigations',
          ],
          tags: ['sandbox', 'microvm', 'seccomp', 'landlock', 'gvisor'],
        },
        {
          id: 'sys-gpu-compute',
          name: 'Heterogeneous & GPU Systems',
          shortName: 'CUDA / GPU',
          description:
            'CUDA/ROCm warp execution, shared memory bank conflicts, coalesced global loads, tensor cores, and CPU-GPU pipeline overlap.',
          competencies: [
            'Write custom CUDA kernels approaching peak hardware memory bandwidth',
            'Profile warp divergence and occupancy with Nsight Compute',
          ],
          tags: ['cuda', 'gpu', 'rocm', 'parallel-computing'],
        },
      ],
      apex: {
        id: 'sys-apex-virt',
        name: 'Virtualization & High-Perf Systems',
        shortName: 'Virtualization & Hypervisors',
        description:
          'Capstone mastery in hypervisors, secure sandboxes, SIMD/GPU acceleration, lock-free engines, and mechanical-sympathy systems engineering.',
        competencies: [
          'Engineer software that saturates modern silicon safely and deterministically',
          'Architect virtualization, emulation, or ultra-low-latency runtimes',
        ],
        tags: ['virtualization', 'hypervisors', 'hpc', 'capstone'],
      },
    },
  ],
};
