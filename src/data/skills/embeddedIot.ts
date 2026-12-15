import type { DomainSeed } from '../../types/skill';

export const EMBEDDED_IOT_DOMAIN: DomainSeed = {
  domainId: 'embedded-iot',
  gateway: {
    id: 'emb-gateway',
    name: 'Hardware & Binary Foundations',
    shortName: 'Hardware Core',
    description:
      'Bitwise manipulation, registers, GPIO, ADC/DAC, Ohm’s law, schematics reading, and bridging software instructions with physical voltages.',
    competencies: [
      'Control sensors and actuators via memory-mapped registers cleanly',
      'Read datasheets, timing diagrams, and basic circuit schematics',
      'Debug hardware-software interfaces with a multimeter and logic analyzer',
    ],
    tags: ['embedded', 'gpio', 'electronics', 'bitwise', 'hardware'],
  },
  branches: [
    {
      id: 'emb-mcu-firmware',
      name: 'Microcontrollers & Firmware',
      pillar: {
        id: 'emb-baremetal',
        name: 'Bare-Metal C / Embedded Rust',
        shortName: 'Bare-Metal',
        description:
          'Startup code, linker scripts, vector tables, volatile MMIO, HAL abstractions, zero-heap determinism, and Cortex-M / RISC-V / ESP32 MCUs.',
        competencies: [
          'Write bare-metal firmware from reset vector without vendor bloat',
          'Author custom linker scripts placing sections into Flash and SRAM accurately',
        ],
        tags: ['bare-metal', 'stm32', 'esp32', 'embedded-rust', 'cortex-m'],
      },
      foundations: [
        {
          id: 'emb-serial-buses',
          name: 'Serial Buses (SPI, I2C, UART, CAN)',
          shortName: 'SPI / I2C / CAN',
          description:
            'Clock polarity/phase, pull-ups, arbitration, DMA-backed transfers, CAN/CAN-FD automotive frames, RS-485, and USB device stacks.',
          competencies: [
            'Write clean DMA-driven SPI/I2C drivers directly from sensor datasheets',
            'Decode bus collisions and timing violations on a logic analyzer',
          ],
          tags: ['spi', 'i2c', 'uart', 'can', 'usb', 'dma'],
        },
        {
          id: 'emb-hw-debug',
          name: 'Hardware Debugging & Test Bench',
          shortName: 'JTAG & Scope',
          description:
            'SWD/JTAG probes, OpenOCD/probe-rs, RTT logging, oscilloscopes, logic analyzers, and Hardware-in-the-Loop (HIL) automated rigs.',
          competencies: [
            'Capture transient electrical/timing glitches with oscilloscope triggers',
            'Set up automated HIL tests flashing and validating real boards in CI',
          ],
          tags: ['jtag', 'swd', 'oscilloscope', 'hil', 'probe-rs'],
        },
      ],
      notable: {
        id: 'emb-rtos',
        name: 'Real-Time OS (FreeRTOS & Zephyr)',
        shortName: 'RTOS & Zephyr',
        description:
          'Hard vs soft real-time deadlines, priority inheritance, queues, software timers, ISR deferral, Zephyr DeviceTree, and Embassy async.',
        competencies: [
          'Architect deterministic multi-task firmware free of priority inversion',
          'Measure worst-case execution time (WCET) and interrupt latency',
        ],
        tags: ['rtos', 'freertos', 'zephyr', 'embassy', 'realtime'],
      },
      specializations: [
        {
          id: 'emb-power-mgmt',
          name: 'Ultra-Low-Power & Battery Systems',
          shortName: 'Low Power',
          description:
            'Sleep/deep-sleep states, RTC wakeups, clock gating, leakage hunting, power profilers (PPK2), and multi-year coin-cell engineering.',
          competencies: [
            'Profile microamp sleep currents and eliminate parasitic pin leakage',
            'Budget battery life accurately across active radio bursts and sleep cycles',
          ],
          tags: ['low-power', 'battery', 'sleep-modes', 'ppk2'],
        },
        {
          id: 'emb-bootloaders-ota',
          name: 'Secure Bootloaders & A/B OTA',
          shortName: 'Boot & OTA',
          description:
            'MCUboot, cryptographic firmware signing, A/B dual-slot rollback, brick-proof field updates, flash wear-leveling, and watchdog timers.',
          competencies: [
            'Implement cryptographically verified A/B OTA with automatic rollback on crash',
            'Protect flash integrity across unexpected power-loss events',
          ],
          tags: ['bootloader', 'ota', 'mcuboot', 'watchdog', 'secure-boot'],
        },
        {
          id: 'emb-embedded-linux',
          name: 'Embedded Linux, U-Boot & Yocto',
          shortName: 'Embedded Linux',
          description:
            'Cross-compilation, Device Trees (DTS), U-Boot, Buildroot/Yocto reproducible images, read-only rootfs, and systemd embedded appliances.',
          competencies: [
            'Build minimal custom Linux images with sub-3-second boot times',
            'Write Device Tree overlays to bring up custom board peripherals',
          ],
          tags: ['yocto', 'buildroot', 'uboot', 'devicetree', 'embedded-linux'],
        },
      ],
      mastery: [
        {
          id: 'emb-safety-critical',
          name: 'Safety-Critical Firmware (MISRA)',
          shortName: 'Safety-Critical',
          description:
            'Aerospace/automotive/medical rigor: MISRA-C, DO-178C / ISO 26262 concepts, static memory budgets, fault trees, and redundancy.',
          competencies: [
            'Enforce zero dynamic allocation and strict static analysis rulesets',
            'Design fail-safe fault-handling state machines with hardware watchdogs',
          ],
          tags: ['misra', 'iso26262', 'safety-critical', 'avionics'],
        },
        {
          id: 'emb-usb-audio-hid',
          name: 'Custom USB, HID & Audio Devices',
          shortName: 'USB / HID Dev',
          description:
            'USB descriptors, isochronous/bulk/interrupt endpoints, TinyUSB/embassy-usb, custom mechanical keyboards, and audio/MIDI interfaces.',
          competencies: [
            'Build custom composite USB devices enumerating natively across OSes',
            'Meet strict USB isochronous timing and descriptor compliance',
          ],
          tags: ['usb', 'hid', 'tinyusb', 'midi', 'firmware'],
        },
        {
          id: 'emb-fleet-ops',
          name: 'Device Fleet Telemetry & Shadowing',
          shortName: 'Fleet Ops',
          description:
            'Remote crash dumps (Memfault), fleet-wide staged rollouts, intermittent connectivity sync, and zero-touch factory provisioning.',
          competencies: [
            'Capture symbolized coredumps remotely from field-deployed MCUs',
            'Design zero-touch cryptographic device identity provisioning at manufacturing',
          ],
          tags: ['fleet', 'provisioning', 'telemetry', 'ota-rollouts'],
        },
      ],
      apex: {
        id: 'emb-apex-firmware',
        name: 'Microcontrollers & Firmware',
        shortName: 'Microcontrollers & Firmware',
        description:
          'Capstone mastery in bare-metal firmware, RTOS determinism, ultra-low-power design, brick-proof OTA, and embedded Linux systems.',
        competencies: [
          'Take custom embedded products from bare silicon bring-up to field-reliable fleets',
          'Debug fluently across datasheets, oscilloscopes, and deterministic C/Rust',
        ],
        tags: ['firmware', 'microcontrollers', 'rtos', 'capstone'],
      },
    },
    {
      id: 'emb-digital-fpga',
      name: 'Digital Electronics & FPGA',
      pillar: {
        id: 'emb-digital-logic',
        name: 'Boolean Logic & Sequential Circuits',
        shortName: 'Digital Logic',
        description:
          'Combinational gates, Karnaugh maps, flip-flops, finite state machines (Mealy/Moore), synchronous clocking, and metastability.',
        competencies: [
          'Design glitch-free synchronous state machines and multi-stage synchronizers',
          'Handle clock domain crossings (CDC) cleanly with dual-flop/async FIFOs',
        ],
        tags: ['digital-logic', 'fsm', 'cdc', 'boolean'],
      },
      foundations: [
        {
          id: 'emb-comp-arch',
          name: 'Computer Architecture & RISC-V',
          shortName: 'Comp Arch',
          description:
            'Single-cycle & 5-stage pipelined CPUs, hazard forwarding, branch predictors, cache hierarchies (L1/L2, MESI), and RISC-V ISA.',
          competencies: [
            'Design and simulate a pipelined RISC-V processor with hazard detection',
            'Model cache associativity, write-back policies, and memory stalls',
          ],
          tags: ['riscv', 'computer-architecture', 'pipeline', 'cache'],
        },
        {
          id: 'emb-hdl',
          name: 'HDL Design (SystemVerilog / Chisel)',
          shortName: 'Verilog & HDL',
          description:
            'Synthesizable RTL in SystemVerilog, VHDL, Chisel, or Amaranth; parameterized hardware generators and cycle-accurate simulation (Verilator).',
          competencies: [
            'Write clean, lint-free synthesizable RTL tested with Verilator/Cocotb',
            'Distinguish clearly between simulation constructs and physical hardware',
          ],
          tags: ['systemverilog', 'verilog', 'chisel', 'verilator', 'rtl'],
        },
      ],
      notable: {
        id: 'emb-fpga-synth',
        name: 'FPGA Synthesis & Timing Closure',
        shortName: 'FPGA & Timing',
        description:
          'LUTs, DSP slices, BRAM, place-and-route, static timing analysis (setup/hold slack), constraints (XDC/PCF), and AXI4-Stream buses.',
        competencies: [
          'Synthesize custom RTL onto real FPGA boards meeting strict clock frequencies',
          'Fix critical-path timing violations through pipelining and retiming',
        ],
        tags: ['fpga', 'timing-closure', 'axi', 'vivado', 'yosys'],
      },
      specializations: [
        {
          id: 'emb-pcb-design',
          name: 'PCB Design & Signal Integrity',
          shortName: 'PCB Design',
          description:
            'Multi-layer schematic capture and layout in KiCad, impedance-controlled differential pairs, decoupling, ground planes, and EMC/EMI hygiene.',
          competencies: [
            'Design, fabricate, and bring up a custom 4-layer MCU/sensor PCB in KiCad',
            'Route high-speed USB/SPI/DDR traces with clean return paths',
          ],
          tags: ['kicad', 'pcb', 'signal-integrity', 'hardware-design'],
        },
        {
          id: 'emb-hw-verif',
          name: 'Hardware Verification & Formal RTL',
          shortName: 'RTL Verify',
          description:
            'Cocotb Python testbenches, constrained-random verification, SystemVerilog Assertions (SVA), and SymbiYosys formal equivalence proofs.',
          competencies: [
            'Build self-checking scoreboard testbenches catching corner-case bus bugs',
            'Prove FIFO or arbiter liveness/safety formally using SymbiYosys',
          ],
          tags: ['cocotb', 'sva', 'formal-rtl', 'verification'],
        },
        {
          id: 'emb-hw-accel',
          name: 'FPGA Accelerators & Systolic Arrays',
          shortName: 'HW Accel',
          description:
            'Hardware matrix-multiply systolic arrays, line-rate packet parsers, HDMI/VGA video controllers, and PCIe DMA accelerators.',
          competencies: [
            'Build an FPGA accelerator streaming data over AXI/PCIe at deterministic latency',
            'Implement a hardware video generator or neural inference systolic core',
          ],
          tags: ['systolic-array', 'accelerator', 'fpga-ml', 'pcie'],
        },
      ],
      mastery: [
        {
          id: 'emb-soc-tapeout',
          name: 'Custom SoCs & Open-Source ASIC Flow',
          shortName: 'SoC & ASIC',
          description:
            'OpenLane/TinyTapeout RTL-to-GDSII flows, Sky130 PDKs, floorplanning, clock tree synthesis, DRC/LVS, and silicon tapeout.',
          competencies: [
            'Take an RTL design all the way through open-source RTL-to-GDSII tapeout',
            'Integrate CPU cores, interconnects, and custom peripherals into a SoC',
          ],
          tags: ['asic', 'openlane', 'tinytapeout', 'soc', 'gdsii'],
        },
        {
          id: 'emb-ooo-cpu',
          name: 'Superscalar & Out-of-Order Microarch',
          shortName: 'OoO Microarch',
          description:
            'Tomasulo algorithm, reorder buffers, register renaming, speculative execution, TAGE branch predictors, and memory disambiguation.',
          competencies: [
            'Design or extend an out-of-order RISC-V core or cycle-level microarch simulator',
            'Understand speculative execution security boundaries (Spectre/Meltdown)',
          ],
          tags: ['ooo-cpu', 'microarchitecture', 'tomasulo', 'superscalar'],
        },
        {
          id: 'emb-rf-sdr',
          name: 'RF Engineering & Software-Defined Radio',
          shortName: 'SDR & RF',
          description:
            'IQ sampling, modulation (FSK/QPSK/OFDM), GNU Radio, HackRF/RTL-SDR signal decoding, antenna matching, and spectrum analysis.',
          competencies: [
            'Demodulate and decode real-world wireless RF protocols via SDR',
            'Implement software-defined digital transceivers in GNU Radio or FPGA',
          ],
          tags: ['sdr', 'rf', 'gnuradio', 'ofdm', 'wireless'],
        },
      ],
      apex: {
        id: 'emb-apex-fpga',
        name: 'Digital Electronics & FPGA',
        shortName: 'Digital Electronics & FPGA',
        description:
          'Capstone mastery in custom RISC-V CPUs, FPGA accelerators, multi-layer PCB engineering, RTL formal verification, and open-source ASIC silicon.',
        competencies: [
          'Architect digital hardware from boolean gates to working FPGAs, PCBs, and silicon',
          'Bridge software compilers cleanly with custom hardware architectures',
        ],
        tags: ['fpga', 'asic', 'pcb', 'hardware', 'capstone'],
      },
    },
    {
      id: 'emb-iot-robotics',
      name: 'IoT, Robotics & Edge',
      pillar: {
        id: 'emb-sensors-control',
        name: 'Sensors, Actuators & PID Control',
        shortName: 'Control & PID',
        description:
          'IMUs, encoders, PWM motor control (FOC/BLDC), PID tuning, Kalman/complementary sensor fusion, and closed-loop feedback stability.',
        competencies: [
          'Fuse accelerometer and gyroscope readings cleanly via Kalman/Madgwick filters',
          'Tune stable closed-loop PID controllers for real physical actuators',
        ],
        tags: ['pid', 'kalman', 'imu', 'motors', 'control-theory'],
      },
      foundations: [
        {
          id: 'emb-wireless-iot',
          name: 'IoT Wireless (BLE, LoRa, Thread/Matter)',
          shortName: 'BLE & LoRa',
          description:
            'BLE GATT profiles, LoRaWAN long-range telemetry, Zigbee/Thread mesh, Matter smart-home standards, and Wi-Fi provisioning.',
          competencies: [
            'Build reliable BLE peripheral/central stacks and low-power LoRa nodes',
            'Balance range, airtime duty cycles, and power draw across RF protocols',
          ],
          tags: ['ble', 'lora', 'thread', 'matter', 'iot'],
        },
        {
          id: 'emb-industrial-proto',
          name: 'Edge Messaging (MQTT, CoAP, Modbus)',
          shortName: 'MQTT & Edge',
          description:
            'MQTT brokers with TLS/LWT, CoAP constrained REST, Modbus RTU/TCP, OPC-UA industrial telemetry, and store-and-forward edge gateways.',
          competencies: [
            'Design resilient store-and-forward telemetry across flaky cellular/RF links',
            'Secure edge-to-cloud ingestion with per-device X.509 certificates',
          ],
          tags: ['mqtt', 'coap', 'modbus', 'iiot', 'edge'],
        },
      ],
      notable: {
        id: 'emb-ros2',
        name: 'Robotics Middleware (ROS 2 & DDS)',
        shortName: 'ROS 2 & DDS',
        description:
          'Nodes, topics, services, actions, TF2 coordinate transform trees, URDF robot descriptions, DDS QoS policies, and Gazebo/Isaac simulation.',
        competencies: [
          'Build modular ROS 2 perception-planning-control stacks tested in simulation',
          'Maintain clean TF2 kinematic frames and deterministic bag replay',
        ],
        tags: ['ros2', 'dds', 'gazebo', 'robotics', 'tf2'],
      },
      specializations: [
        {
          id: 'emb-slam-nav',
          name: 'SLAM, Localization & Path Planning',
          shortName: 'SLAM & Nav',
          description:
            'Particle filters (AMCL), Graph-SLAM, Visual-Inertial Odometry, occupancy grids, RRT*/PRM motion planning, and Nav2 stacks.',
          competencies: [
            'Implement 2D/3D localization and obstacle-avoiding trajectory planning',
            'Fuse LiDAR, wheel odometry, and visual cues into coherent maps',
          ],
          tags: ['slam', 'vio', 'rrt', 'navigation', 'lidar'],
        },
        {
          id: 'emb-tinyml',
          name: 'Edge AI & TinyML (NPU / MCU)',
          shortName: 'TinyML / Edge AI',
          description:
            'INT8 quantization-aware training, pruning, TFLite Micro, CMSIS-NN, Jetson/Hailo NPUs, and sub-100KB keyword/vision inference.',
          competencies: [
            'Deploy real-time INT8 vision or audio models onto constrained MCUs/NPUs',
            'Optimize operator memory arenas and frame latency on edge hardware',
          ],
          tags: ['tinyml', 'edge-ai', 'tflite-micro', 'npu', 'jetson'],
        },
        {
          id: 'emb-kinematics',
          name: 'Kinematics, Dynamics & Optimal Control',
          shortName: 'Kinematics/MPC',
          description:
            'Forward/inverse kinematics, Jacobians, Lagrangian dynamics, LQR, and Model Predictive Control (MPC) for manipulators and drones.',
          competencies: [
            'Solve 6-DoF manipulator inverse kinematics and smooth collision-free trajectories',
            'Implement LQR or MPC controllers for agile underactuated systems',
          ],
          tags: ['kinematics', 'mpc', 'lqr', 'dynamics', 'drones'],
        },
      ],
      mastery: [
        {
          id: 'emb-sim2real',
          name: 'Embodied AI & Sim-to-Real Robotics',
          shortName: 'Sim-to-Real',
          description:
            'Domain randomization, physics-based RL in MuJoCo/Isaac Lab, Vision-Language-Action (VLA) policies, and zero-shot real-robot transfer.',
          competencies: [
            'Train locomotion or manipulation policies in simulation and transfer to hardware',
            'Close the sim-to-real gap via system identification and randomization',
          ],
          tags: ['sim2real', 'mujoco', 'isaac', 'vla', 'embodied-ai'],
        },
        {
          id: 'emb-swarms',
          name: 'Multi-Robot Swarms & Coordination',
          shortName: 'Robot Swarms',
          description:
            'Decentralized task allocation, formation control, collision-free multi-agent pathfinding (CBS/ORCA), and UWB/mesh relative localization.',
          competencies: [
            'Coordinate multi-agent robots without brittle single-point controllers',
            'Guarantee deadlock-free multi-robot trajectory deconfliction',
          ],
          tags: ['swarms', 'multi-robot', 'mapf', 'uwb'],
        },
        {
          id: 'emb-autonomous-sys',
          name: 'Full-Stack Autonomous Systems',
          shortName: 'Autonomy Stack',
          description:
            'End-to-end perception, prediction, planning, safety monitors, fail-operational redundancy, and field validation for autonomous vehicles/drones.',
          competencies: [
            'Integrate sensors, compute, firmware, and safety supervisors into a working robot',
            'Validate edge-case operational safety systematically in sim and field trials',
          ],
          tags: ['autonomy', 'drones', 'robotics-stack', 'safety'],
        },
      ],
      apex: {
        id: 'emb-apex-robotics',
        name: 'IoT, Robotics & Edge',
        shortName: 'IoT, Robotics & Edge',
        description:
          'Capstone mastery in autonomous robotics, SLAM, optimal control, TinyML edge intelligence, and resilient connected hardware ecosystems.',
        competencies: [
          'Design and deploy intelligent physical machines operating reliably in the real world',
          'Unite control theory, wireless IoT, embedded firmware, and perception',
        ],
        tags: ['robotics', 'iot', 'edge', 'autonomy', 'capstone'],
      },
    },
  ],
};
