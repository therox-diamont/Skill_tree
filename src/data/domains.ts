import type { DomainConfig, DomainId } from '../types/skill';

export const CORE_COLOR = '#facc15';
export const CORE_GLOW = 'rgba(250, 204, 21, 0.55)';

/**
 * 9 balanced radial sectors (40° each = 360°) starting at 12 o'clock (-90°) clockwise.
 */
export const DOMAINS: DomainConfig[] = [
  {
    id: 'web-ui',
    name: 'WEB & UI',
    shortName: 'Web & UI',
    tagline: 'Frontend architecture, interactive interfaces, web standards & fullstack platforms',
    color: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.52)',
    dimColor: 'rgba(56, 189, 248, 0.22)',
    angleDeg: -90,
  },
  {
    id: 'systems-os',
    name: 'SYSTEMS & OS',
    shortName: 'Systems & OS',
    tagline: 'Operating systems, kernels, compilers, low-level performance & virtualization',
    color: '#f97316',
    glowColor: 'rgba(249, 115, 22, 0.52)',
    dimColor: 'rgba(249, 115, 22, 0.22)',
    angleDeg: -50,
  },
  {
    id: 'data-ai',
    name: 'DATA & AI',
    shortName: 'Data & AI',
    tagline: 'Statistical learning, deep neural architectures, computer vision, LLMs & MLOps',
    color: '#818cf8',
    glowColor: 'rgba(129, 140, 248, 0.52)',
    dimColor: 'rgba(129, 140, 248, 0.22)',
    angleDeg: -10,
  },
  {
    id: 'security-crypto',
    name: 'SECURITY & CRYPTO',
    shortName: 'Security & Crypto',
    tagline: 'Applied cryptography, offensive security, reverse engineering & zero-trust defense',
    color: '#fb7185',
    glowColor: 'rgba(251, 113, 133, 0.52)',
    dimColor: 'rgba(251, 113, 133, 0.22)',
    angleDeg: 30,
  },
  {
    id: 'cloud-distributed',
    name: 'CLOUD & DISTRIBUTED',
    shortName: 'Cloud & Distributed',
    tagline: 'Networking protocols, consensus algorithms, observability & cloud-native infrastructure',
    color: '#2dd4bf',
    glowColor: 'rgba(45, 212, 191, 0.52)',
    dimColor: 'rgba(45, 212, 191, 0.22)',
    angleDeg: 70,
  },
  {
    id: 'algorithms-theory',
    name: 'ALGORITHMS & THEORY',
    shortName: 'Algorithms & Theory',
    tagline: 'Complexity theory, formal verification, database engines & software architecture',
    color: '#34d399',
    glowColor: 'rgba(52, 211, 153, 0.52)',
    dimColor: 'rgba(52, 211, 153, 0.22)',
    angleDeg: 110,
  },
  {
    id: 'graphics-media',
    name: 'GRAPHICS & MEDIA',
    shortName: 'Graphics & Media',
    tagline: 'Real-time 3D rendering, shaders, signal processing, codecs & game engines',
    color: '#f472b6',
    glowColor: 'rgba(244, 114, 182, 0.52)',
    dimColor: 'rgba(244, 114, 182, 0.22)',
    angleDeg: 150,
  },
  {
    id: 'embedded-iot',
    name: 'EMBEDDED & IOT',
    shortName: 'Embedded & IoT',
    tagline: 'Microcontrollers, RTOS firmware, digital electronics, FPGA & autonomous robotics',
    color: '#fbbf24',
    glowColor: 'rgba(251, 191, 36, 0.52)',
    dimColor: 'rgba(251, 191, 36, 0.22)',
    angleDeg: -170,
  },
  {
    id: 'engineering-tools',
    name: 'ENGINEERING & PRO TOOLS',
    shortName: 'Engineering & Tools',
    tagline: 'Professional workflows, Git mastery, Agile/Jira, QA testing, CLI craft & tech leadership',
    color: '#a3e635',
    glowColor: 'rgba(163, 230, 53, 0.5)',
    dimColor: 'rgba(163, 230, 53, 0.22)',
    angleDeg: -130,
  },
];

export const DOMAIN_MAP: Record<Exclude<DomainId, 'core'>, DomainConfig> = DOMAINS.reduce(
  (acc, domain) => {
    acc[domain.id] = domain;
    return acc;
  },
  {} as Record<Exclude<DomainId, 'core'>, DomainConfig>
);

export function getDomainColor(domainId: DomainId): string {
  if (domainId === 'core') return CORE_COLOR;
  return DOMAIN_MAP[domainId].color;
}

export function getDomainGlow(domainId: DomainId): string {
  if (domainId === 'core') return CORE_GLOW;
  return DOMAIN_MAP[domainId].glowColor;
}

export function getDomainLabel(domainId: DomainId): string {
  if (domainId === 'core') return 'Computer Science Core';
  return DOMAIN_MAP[domainId].shortName;
}
