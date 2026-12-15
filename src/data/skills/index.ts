import { buildAtlasGraph } from '../../utils/atlasLayout';
import { ALGORITHMS_THEORY_DOMAIN } from './algorithmsTheory';
import { CLOUD_DISTRIBUTED_DOMAIN } from './cloudDistributed';
import { DATA_AI_DOMAIN } from './dataAi';
import { EMBEDDED_IOT_DOMAIN } from './embeddedIot';
import { ENGINEERING_TOOLS_DOMAIN } from './engineeringTools';
import { GRAPHICS_MEDIA_DOMAIN } from './graphicsMedia';
import { SECURITY_CRYPTO_DOMAIN } from './securityCrypto';
import { SYSTEMS_OS_DOMAIN } from './systemsOs';
import { WEB_UI_DOMAIN } from './webUi';

/**
 * Cross-domain synergy constellations linking adjacent and complementary disciplines around the Atlas.
 * These render as delicate dashed arcs and illuminate when either skill is inspected.
 */
const CROSS_DOMAIN_SYNERGIES: Array<[string, string]> = [
  // Web & UI <-> Systems & OS
  ['web-wasm', 'sys-llvm-codegen'],
  ['web-backend-runtimes', 'sys-ipc-syscalls'],
  // Systems & OS <-> Data & AI
  ['sys-gpu-compute', 'ai-custom-kernels'],
  ['sys-dsl-mlir', 'ai-inference-opt'],
  // Data & AI <-> Security & Crypto
  ['ai-safety-redteam', 'sec-web-appsec'],
  ['ai-evals', 'sec-privacy-eng'],
  // Security & Crypto <-> Cloud & Distributed
  ['sec-tls-pki', 'cloud-dns-http3'],
  ['sec-container-k8s-sec', 'cloud-kubernetes'],
  ['sec-iam-zerotrust', 'cloud-sdn-mesh'],
  // Cloud & Distributed <-> Algorithms & Theory
  ['cloud-consensus', 'algo-tla-modelcheck'],
  ['cloud-dist-storage', 'algo-storage-engines'],
  ['cloud-crdts', 'algo-newsql'],
  // Algorithms & Theory <-> Graphics & Media
  ['algo-strings-geom', 'gfx-spatial-accel'],
  ['algo-compression', 'gfx-video-codecs'],
  // Graphics & Media <-> Embedded & IoT
  ['gfx-dsp', 'emb-rf-sdr'],
  ['gfx-physics', 'emb-kinematics'],
  // Embedded & IoT <-> Engineering & Pro Tools
  ['emb-hw-debug', 'eng-testing-pyramid'],
  ['emb-fleet-ops', 'eng-apm-dashboards'],
  // Engineering & Pro Tools <-> Web & UI
  ['eng-design-collab', 'web-design-systems'],
  ['eng-api-tooling', 'web-http-apis'],
  ['eng-testing-pyramid', 'web-testing-fe'],
  // Engineering & Pro Tools <-> Cloud & Security
  ['eng-reproducible-env', 'cloud-containers-ci'],
  ['eng-apm-dashboards', 'cloud-observability'],
  ['eng-static-quality', 'sec-static-sast'],
  // Deep cross-atlas bridges
  ['web-webgl-ui', 'gfx-shaders-pbr'],
  ['web-local-first', 'cloud-crdts'],
  ['sys-drivers', 'emb-baremetal'],
  ['sys-ebpf', 'sec-detection-siem'],
  ['ai-3d-vision', 'emb-slam-nav'],
  ['ai-edge-slms', 'emb-tinyml'],
];

export const ALL_DOMAIN_SEEDS = [
  WEB_UI_DOMAIN,
  SYSTEMS_OS_DOMAIN,
  DATA_AI_DOMAIN,
  SECURITY_CRYPTO_DOMAIN,
  CLOUD_DISTRIBUTED_DOMAIN,
  ALGORITHMS_THEORY_DOMAIN,
  GRAPHICS_MEDIA_DOMAIN,
  EMBEDDED_IOT_DOMAIN,
  ENGINEERING_TOOLS_DOMAIN,
];

export const ATLAS_GRAPH = buildAtlasGraph(ALL_DOMAIN_SEEDS, CROSS_DOMAIN_SYNERGIES);
