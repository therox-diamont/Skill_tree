import type { DomainSeed } from '../../types/skill';

export const GRAPHICS_MEDIA_DOMAIN: DomainSeed = {
  domainId: 'graphics-media',
  gateway: {
    id: 'gfx-gateway',
    name: 'Visual Math & Pixel Pipelines',
    shortName: 'Graphics Core',
    description:
      'Vectors, matrices, quaternions, color spaces (sRGB/linear/OKLCH), framebuffers, rasterization basics, and digital sampling theory.',
    competencies: [
      'Implement a software 2D/3D rasterizer drawing triangles to a pixel buffer',
      'Reason cleanly about coordinate spaces, gamma correction, and alpha blending',
      'Understand Nyquist sampling, aliasing, and filtering fundamentals',
    ],
    tags: ['graphics', 'linear-algebra', 'rasterization', 'color-science'],
  },
  branches: [
    {
      id: 'gfx-video-audio-signal',
      name: 'Video, Audio & Signal Processing',
      pillar: {
        id: 'gfx-dsp',
        name: 'Digital Signal Processing & FFT',
        shortName: 'DSP & FFT',
        description:
          'Fourier transforms (DFT/FFT), convolution, FIR/IIR filters, spectrograms, windowing, resampling, and real-time audio buffers.',
        competencies: [
          'Implement an FFT spectrum analyzer and biquad audio filter from scratch',
          'Avoid audio glitches by eliminating allocations and locks on audio threads',
        ],
        tags: ['dsp', 'fft', 'filters', 'signal-processing'],
      },
      foundations: [
        {
          id: 'gfx-audio-synth',
          name: 'Audio Synthesis & WebAudio / VST',
          shortName: 'Audio & Synth',
          description:
            'Oscillators, ADSR envelopes, FM/wavetable synthesis, spatial HRTF binaural audio, MIDI, WebAudio AudioWorklets, and JUCE/CLAP plugins.',
          competencies: [
            'Build a polyphonic synthesizer or DSP effect plugin running glitch-free',
            'Implement 3D spatialized soundscapes with Doppler and reverb',
          ],
          tags: ['audio', 'synth', 'webaudio', 'vst', 'juce'],
        },
        {
          id: 'gfx-image-proc',
          name: 'Image Processing & Computational Photo',
          shortName: 'Image Proc',
          description:
            'Morphology, bilateral/guided filtering, HDR tone mapping, seam carving, optical flow, stitching panoramas, and RAW demosaicing.',
          competencies: [
            'Build GPU-accelerated image filters and HDR exposure fusion pipelines',
            'Implement feature matching and homography stitching cleanly',
          ],
          tags: ['image-processing', 'hdr', 'opencv', 'computational-photo'],
        },
      ],
      notable: {
        id: 'gfx-video-codecs',
        name: 'Video Codecs & FFmpeg Pipelines',
        shortName: 'Video Codecs',
        description:
          'YUV chroma subsampling, DCT/wavelets, motion estimation (I/P/B frames), H.264/HEVC/AV1, containers (MP4/MKV), and hardware NVENC/VAAPI.',
        competencies: [
          'Build automated hardware-accelerated transcoding and ABR ladders with FFmpeg',
          'Inspect bitstreams, GOP structures, VMAF quality, and muxing timestamps',
        ],
        tags: ['ffmpeg', 'av1', 'h264', 'codecs', 'video'],
      },
      specializations: [
        {
          id: 'gfx-streaming',
          name: 'Live Streaming (HLS, DASH, WebRTC)',
          shortName: 'Live Streaming',
          description:
            'Low-latency HLS/DASH, WebRTC SFUs (LiveKit/Mediasoup), adaptive bitrate control, jitter buffers, and simulcast/SVC.',
          competencies: [
            'Build a sub-second live video streaming or multi-party WebRTC app',
            'Tune adaptive bitrate switching and packet-loss concealment',
          ],
          tags: ['webrtc', 'hls', 'dash', 'sfu', 'streaming'],
        },
        {
          id: 'gfx-dataviz-geo',
          name: 'Data Visualization & Cartography',
          shortName: 'Dataviz & GIS',
          description:
            'Visual encoding theory, force-directed & radial graph layouts, WebGL map tiles (Mapbox/Deck.gl), GeoJSON/PMTiles, and millions-of-points plots.',
          competencies: [
            'Render interactive multi-million-point maps or network atlases at 60fps',
            'Design clear, perceptually accurate color ramps and visual encodings',
          ],
          tags: ['dataviz', 'gis', 'deckgl', 'cartography', 'graphs'],
        },
        {
          id: 'gfx-creative-coding',
          name: 'Generative Art & Creative Coding',
          shortName: 'Creative Code',
          description:
            'Signed Distance Fields (SDF), reaction-diffusion, strange attractors, audio-reactive shaders, and real-time VJ/installation visuals.',
          competencies: [
            'Craft mesmerizing real-time procedural visual systems via fragment shaders',
            'Combine audio FFT features with interactive GPU particle simulations',
          ],
          tags: ['creative-coding', 'sdf', 'generative-art', 'glsl'],
        },
      ],
      mastery: [
        {
          id: 'gfx-browser-media',
          name: 'WebCodecs & Browser NLE Editors',
          shortName: 'WebCodecs',
          description:
            'Hardware-accelerated browser decoding/encoding with WebCodecs, OffscreenCanvas compositing, WASM FFmpeg, and timeline scrubbing.',
          competencies: [
            'Build a frame-accurate browser video/audio timeline editor with WebCodecs',
            'Manage video frame GPU memory cleanly without tab crashes',
          ],
          tags: ['webcodecs', 'video-editor', 'wasm', 'canvas'],
        },
        {
          id: 'gfx-color-hdr',
          name: 'Color Management & HDR Mastering',
          shortName: 'Color & HDR',
          description:
            'ACES color pipelines, ICC profiles, Wide Color Gamut (Display P3 / Rec.2020), PQ/HLG transfer curves, and filmic LUTs.',
          competencies: [
            'Implement physically accurate ACES/AgX tone mapping in rendering pipelines',
            'Preserve color fidelity across capture, compositing, and HDR displays',
          ],
          tags: ['aces', 'hdr', 'color-management', 'rec2020'],
        },
        {
          id: 'gfx-spatial-audio',
          name: 'Acoustic Simulation & Raytraced Audio',
          shortName: 'Acoustics Sim',
          description:
            'Impulse response convolution, geometric acoustic ray tracing, occlusion/diffraction, and ambisonic soundfields.',
          competencies: [
            'Simulate realistic room acoustics dynamically responding to 3D geometry',
            'Implement real-time partitioned FFT convolution reverb',
          ],
          tags: ['acoustics', 'ambisonics', 'convolution', 'audio-raytracing'],
        },
      ],
      apex: {
        id: 'gfx-apex-media',
        name: 'Video, Streaming & Signal',
        shortName: 'Video, Streaming & Dataviz',
        description:
          'Capstone mastery in digital signal processing, audio synthesis, video codecs, live WebRTC streaming, and high-density data visualization.',
        competencies: [
          'Engineer end-to-end real-time audio/video, streaming, or visual analytics platforms',
          'Master signal math alongside hardware-accelerated media pipelines',
        ],
        tags: ['media', 'streaming', 'dsp', 'dataviz', 'capstone'],
      },
    },
    {
      id: 'gfx-3d-shaders',
      name: 'Real-Time 3D & Shaders',
      pillar: {
        id: 'gfx-gpu-apis',
        name: 'Modern GPU APIs (Vulkan / WebGPU)',
        shortName: 'Vulkan / WebGPU',
        description:
          'Command buffers, descriptor sets/bind groups, render passes, synchronization barriers, swapchains, and explicit GPU memory management.',
        competencies: [
          'Build a multi-pass 3D renderer from scratch in WebGPU, Vulkan, or Metal',
          'Capture and debug GPU frames with RenderDoc cleanly',
        ],
        tags: ['vulkan', 'webgpu', 'metal', 'opengl', 'renderdoc'],
      },
      foundations: [
        {
          id: 'gfx-shaders-pbr',
          name: 'Shaders (GLSL/WGSL) & PBR',
          shortName: 'Shaders & PBR',
          description:
            'Vertex, fragment, and compute shaders; Cook-Torrance microfacet BRDF, metallic-roughness PBR, normal mapping, and IBL environment lighting.',
          competencies: [
            'Implement physically based rendering with HDR image-based lighting',
            'Write clean, branch-minimal WGSL/GLSL/HLSL shaders',
          ],
          tags: ['glsl', 'wgsl', 'pbr', 'shaders', 'brdf'],
        },
        {
          id: 'gfx-spatial-accel',
          name: 'Spatial Acceleration (BVH & Octrees)',
          shortName: 'BVH & Culling',
          description:
            'Bounding Volume Hierarchies (SAH), Octrees, frustum & occlusion culling, mesh LODs, and GPU instanced indirect drawing.',
          competencies: [
            'Construct fast SAH BVHs for ray intersection and visibility culling',
            'Render hundreds of thousands of instances via GPU-driven indirect draw',
          ],
          tags: ['bvh', 'octree', 'culling', 'lod', 'gpu-driven'],
        },
      ],
      notable: {
        id: 'gfx-lighting-shadows',
        name: 'Deferred Rendering & Shadow Tech',
        shortName: 'Deferred & Shadows',
        description:
          'G-Buffers, clustered/tiled forward+ shading, Cascaded Shadow Maps, PCSS, SSAO/GTAO, bloom, volumetric fog, and temporal anti-aliasing (TAA).',
          competencies: [
            'Implement clustered shading supporting hundreds of dynamic point lights',
            'Eliminate shadow acne and peter-panning across wide outdoor scenes',
          ],
          tags: ['deferred', 'clustered', 'shadows', 'ssao', 'taa'],
      },
      specializations: [
        {
          id: 'gfx-raytracing',
          name: 'Path Tracing & Global Illumination',
          shortName: 'Path Tracing',
          description:
            'Monte Carlo rendering equation, importance sampling, MIS, hardware RT cores (DXR/VK_KHR_ray_tracing), ReSTIR, and real-time denoisers.',
          competencies: [
            'Write a physically accurate path tracer supporting glass, metals, and emissives',
            'Reduce variance using Multiple Importance Sampling and temporal denoising',
          ],
          tags: ['raytracing', 'path-tracing', 'gi', 'monte-carlo', 'restir'],
        },
        {
          id: 'gfx-procgen',
          name: 'Procedural Generation & Terrains',
          shortName: 'ProcGen',
          description:
            'Simplex/Worley noise, hydraulic erosion, marching cubes/dual contouring, Wave Function Collapse, L-systems, and clipmap terrains.',
          competencies: [
            'Generate infinite streamed procedural worlds or voxel meshes on the GPU',
            'Implement Wave Function Collapse or hydraulic erosion cleanly',
          ],
          tags: ['procgen', 'noise', 'voxels', 'wfc', 'terrain'],
        },
        {
          id: 'gfx-geometry-proc',
          name: 'Geometry Processing & Meshlets',
          shortName: 'Mesh Processing',
          description:
            'Half-edge meshes, subdivision surfaces, mesh simplification, UV unwrapping, signed distance volumes, and Nanite-style mesh shaders.',
          competencies: [
            'Manipulate 3D meshes topologically with half-edge structures',
            'Implement meshlet clustering or quadric error mesh simplification',
          ],
          tags: ['meshes', 'half-edge', 'mesh-shaders', 'cad', 'geometry'],
        },
      ],
      mastery: [
        {
          id: 'gfx-compute-sims',
          name: 'GPU Compute Fluids & Particles',
          shortName: 'GPU Fluids',
          description:
            'Eulerian/FLIP/MPM fluid solvers, millions of GPU curl-noise particles, cloth/hair compute shaders, and volumetric cloud raymarching.',
          competencies: [
            'Implement a real-time 2D/3D Navier-Stokes or MPM simulation in compute shaders',
            'Raymarch volumetric clouds with multi-scattering at interactive framerates',
          ],
          tags: ['compute-shaders', 'fluids', 'mpm', 'raymarching', 'particles'],
        },
        {
          id: 'gfx-render-graphs',
          name: 'Frame Graphs & Engine Renderers',
          shortName: 'Render Graphs',
          description:
            'Declarative render-graph compilers that automatically schedule GPU barriers, transient memory aliasing, and async compute queues.',
          competencies: [
            'Design a render graph automatically resolving pass dependencies and resource lifetimes',
            'Overlap shadow/post-process work cleanly on async compute queues',
          ],
          tags: ['render-graph', 'vulkan', 'async-compute', 'architecture'],
        },
        {
          id: 'gfx-neural-rendering',
          name: 'Neural Rendering & Upscaling',
          shortName: 'Neural Render',
          description:
            'Real-time 3D Gaussian Splatting renderers, neural radiance caching, temporal upscaling (FSR/DLSS integration), and differentiable rendering.',
          competencies: [
            'Build an interactive WebGPU/Vulkan 3D Gaussian Splatting viewer',
            'Integrate motion vectors for crisp temporal super-resolution',
          ],
          tags: ['gaussian-splatting', 'neural-rendering', 'upscaling'],
        },
      ],
      apex: {
        id: 'gfx-apex-3d',
        name: 'Real-Time 3D & Shaders',
        shortName: 'Real-Time 3D & Shaders',
        description:
          'Capstone mastery in Vulkan/WebGPU renderers, physically based path tracing, GPU compute simulations, and cutting-edge real-time graphics.',
        competencies: [
          'Architect custom real-time 3D engines, path tracers, and GPU pipelines',
          'Push visual fidelity while holding rock-solid frame budgets',
        ],
        tags: ['3d-graphics', 'shaders', 'raytracing', 'capstone'],
      },
    },
    {
      id: 'gfx-games-sim',
      name: 'Game Engines & Simulation',
      pillar: {
        id: 'gfx-game-loop-ecs',
        name: 'Game Architecture & ECS',
        shortName: 'Game Loop & ECS',
        description:
          'Fixed-timestep simulation loops, interpolation, archetype/sparse-set Entity-Component-System (ECS), asset pipelines, and hot-reloading.',
        competencies: [
          'Implement an archetype or sparse-set ECS with deterministic update ordering',
          'Decouple fixed physics simulation ticks from variable rendering framerates',
        ],
        tags: ['ecs', 'game-engine', 'bevy', 'gamedev', 'simulation'],
      },
      foundations: [
        {
          id: 'gfx-physics',
          name: 'Physics Engines & Collision',
          shortName: 'Physics Sim',
          description:
            'Broadphase (SAP/BVH), narrowphase (GJK/EPA/SAT), impulse-based rigid-body solvers, XPBD constraints, and continuous collision detection.',
          competencies: [
            'Build a 2D/3D rigid-body physics engine with GJK/EPA and constraint joints',
            'Prevent fast-moving tunneling via swept CCD tests',
          ],
          tags: ['physics', 'gjk', 'xpbd', 'collision', 'rigid-body'],
        },
        {
          id: 'gfx-game-ai',
          name: 'Pathfinding, NavMeshes & Game AI',
          shortName: 'Game AI',
          description:
            'Recast NavMeshes, funnel smoothing, flow fields, steering behaviors (Boids/ORCA), Behavior Trees, Utility AI, and GOAP planners.',
          competencies: [
            'Implement NavMesh pathfinding with dynamic crowd avoidance (ORCA)',
            'Architect expressive agent behaviors using Behavior Trees or GOAP',
          ],
          tags: ['navmesh', 'behavior-trees', 'goap', 'boids', 'pathfinding'],
        },
      ],
      notable: {
        id: 'gfx-animation-ik',
        name: 'Skeletal Animation & Inverse Kinematics',
        shortName: 'Animation & IK',
        description:
          'Skinning matrices, dual quaternions, blend trees, FABRIK/CCD inverse kinematics, motion matching, and procedural foot placement.',
        competencies: [
          'Implement GPU skeletal skinning and state-driven animation blending',
          'Build real-time IK solvers for terrain-aware character limbs',
        ],
        tags: ['animation', 'ik', 'skinning', 'motion-matching'],
      },
      specializations: [
        {
          id: 'gfx-netcode',
          name: 'Multiplayer Netcode & Rollback',
          shortName: 'Netcode',
          description:
            'Client-side prediction, server reconciliation, lag compensation, snapshot interpolation, delta compression, and GGPO deterministic rollback.',
          competencies: [
            'Build responsive authoritative multiplayer netcode handling 150ms+ jitter',
            'Implement bit-packed delta snapshots and deterministic rollback',
          ],
          tags: ['netcode', 'rollback', 'multiplayer', 'ggpo', 'udp'],
        },
        {
          id: 'gfx-xr-spatial',
          name: 'XR, VR/AR & Spatial Computing',
          shortName: 'XR / VR / AR',
          description:
            'OpenXR, stereo rendering, foveated rendering, 6-DoF tracking, passthrough anchors, hand-tracking ergonomics, and comfort latency (<20ms).',
          competencies: [
            'Build comfortable 90fps+ stereo XR interactions with zero motion sickness',
            'Integrate spatial anchors, hand gestures, and physics-based grabbing',
          ],
          tags: ['xr', 'vr', 'ar', 'openxr', 'spatial-computing'],
        },
        {
          id: 'gfx-tools-editors',
          name: 'Engine Tooling & Scene Editors',
          shortName: 'Engine Tools',
          description:
            'Immediate-mode UI (Dear ImGui), gizmos, node-based material/shader graphs, live profilers, and serialization/prefab workflows.',
          competencies: [
            'Build an interactive level/scene inspector with gizmos and undo/redo',
            'Design fast binary asset cooking and hot-reload pipelines',
          ],
          tags: ['imgui', 'tools', 'editor', 'gizmos', 'assets'],
        },
      ],
      mastery: [
        {
          id: 'gfx-determinism',
          name: 'Deterministic Lockstep & Replays',
          shortName: 'Determinism',
          description:
            'Cross-platform fixed-point or IEEE-754 deterministic math, desync checksums, instant replay scrubbing, and RTS thousands-of-units sim.',
          competencies: [
            'Guarantee bit-identical simulation replays across runs and machines',
            'Build automated desync diagnostic diffs for multiplayer simulations',
          ],
          tags: ['determinism', 'lockstep', 'replays', 'simulation'],
        },
        {
          id: 'gfx-world-streaming',
          name: 'Open-World Streaming & Large Coords',
          shortName: 'World Stream',
          description:
            'Floating-origin double-precision coordinates, asynchronous chunk loading, HLOD hierarchies, and memory-budgeted streaming managers.',
          competencies: [
            'Eliminate floating-point jitter across kilometer-scale worlds',
            'Stream geometry and textures seamlessly in background threads without hitching',
          ],
          tags: ['world-streaming', 'hlod', 'open-world', 'async-loading'],
        },
        {
          id: 'gfx-custom-engine',
          name: 'Custom Multi-Platform Game Engine',
          shortName: 'Custom Engine',
          description:
            'Uniting ECS, renderer, physics, audio, scripting (Lua/WASM), and editor tooling into a cohesive engine shipping a playable game.',
          competencies: [
            'Ship a playable title or interactive demo powered by your own engine',
            'Embed sandboxed scripting with fast hot-reload iteration loops',
          ],
          tags: ['game-engine', 'scripting', 'architecture', 'gamedev'],
        },
      ],
      apex: {
        id: 'gfx-apex-engines',
        name: 'Game Engines & Simulation',
        shortName: 'Game Engines & Simulation',
        description:
          'Capstone mastery in custom game engines, physics solvers, multiplayer rollback netcode, spatial XR, and deterministic large-scale simulation.',
        competencies: [
          'Architect complete real-time interactive simulation and game engine systems',
          'Deliver silky 60–120fps experiences across graphics, physics, and networking',
        ],
        tags: ['game-engines', 'simulation', 'netcode', 'capstone'],
      },
    },
  ],
};
