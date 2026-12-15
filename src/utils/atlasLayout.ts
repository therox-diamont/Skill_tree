import { getChallengesForNode } from '../data/challenges';
import { DOMAIN_MAP } from '../data/domains';
import { SATELLITE_CLUSTERS } from '../data/satellites';
import type {
  DomainSeed,
  SatelliteSeed,
  SkillEdge,
  SkillNode,
  SkillSeed,
  SkillTier,
  UserProfile,
} from '../types/skill';

export const ATLAS_RINGS = [185, 390, 570, 760, 985, 1205, 1435, 1580] as const;
export const ATLAS_WORLD_RADIUS = 1900;

const DEG_TO_RAD = Math.PI / 180;

const TIER_NODE_RADIUS: Record<SkillTier, number> = {
  origin: 20,
  gateway: 11.5,
  pillar: 9.5,
  core: 6.5,
  notable: 9.5,
  specialization: 6.8,
  mastery: 7.2,
  apex: 13,
  satellite: 4.4,
};

function polarToCartesian(radius: number, angleDeg: number): { x: number; y: number; angleRad: number } {
  const angleRad = angleDeg * DEG_TO_RAD;
  return {
    x: Math.cos(angleRad) * radius,
    y: Math.sin(angleRad) * radius,
    angleRad,
  };
}

function makeNode(
  seed: SkillSeed,
  domainId: SkillNode['domainId'],
  tier: SkillTier,
  radius: number,
  angleDeg: number,
  prerequisites: string[],
  branchId?: string,
  branchName?: string
): SkillNode {
  const { x, y, angleRad } = polarToCartesian(radius, angleDeg);
  const satSeeds = SATELLITE_CLUSTERS[seed.id] ?? [];
  const mergedTools = Array.from(
    new Set([
      ...(seed.tools ?? []),
      ...satSeeds.filter((s) => s.kind === 'tool').map((s) => s.name),
    ])
  );
  const challenges =
    seed.challenges ??
    getChallengesForNode({
      id: seed.id,
      name: seed.name,
      domainId,
      tier,
      competencies: seed.competencies,
      tools: mergedTools,
    });

  return {
    id: seed.id,
    name: seed.name,
    shortName: seed.shortName ?? seed.name,
    domainId,
    branchId,
    branchName,
    tier,
    description: seed.description,
    competencies: seed.competencies,
    tools: mergedTools,
    challenges,
    tags: seed.tags,
    prerequisites,
    x,
    y,
    radius,
    angleRad,
    nodeRadius: TIER_NODE_RADIUS[tier],
  };
}

function makeSatelliteNode(
  sat: SatelliteSeed,
  parent: SkillNode,
  radius: number,
  angleDeg: number
): SkillNode {
  const { x, y, angleRad } = polarToCartesian(radius, angleDeg);
  const competencies = [
    `Apply ${sat.name} cleanly inside a real ${parent.shortName} project`,
    `Explain when to choose ${sat.name} and common production pitfalls`,
  ];
  const tools = sat.kind === 'tool' ? [sat.name] : [];
  const challenges = getChallengesForNode({
    id: sat.id,
    name: sat.name,
    domainId: parent.domainId,
    tier: 'satellite',
    competencies,
    tools,
  });

  return {
    id: sat.id,
    name: sat.name,
    shortName: sat.name,
    domainId: parent.domainId,
    branchId: parent.branchId,
    branchName: parent.branchName,
    tier: 'satellite',
    satelliteKind: sat.kind,
    parentId: parent.id,
    description: sat.description,
    competencies,
    tools,
    challenges,
    tags: sat.tags ?? [sat.kind, ...parent.tags.slice(0, 3)],
    prerequisites: [parent.id],
    x,
    y,
    radius,
    angleRad,
    nodeRadius: TIER_NODE_RADIUS.satellite,
  };
}

export interface BranchOverview {
  id: string;
  name: string;
  domainId: Exclude<SkillNode['domainId'], 'core'>;
  apexId: string;
  centerX: number;
  centerY: number;
  nodeIds: string[];
}

export interface AtlasGraph {
  nodes: SkillNode[];
  edges: SkillEdge[];
  nodeMap: Record<string, SkillNode>;
  childrenMap: Record<string, string[]>;
  parentsMap: Record<string, string[]>;
  satellitesMap: Record<string, string[]>;
  synergyMap: Record<string, string[]>;
  branches: BranchOverview[];
}

export function buildAtlasGraph(
  domainSeeds: DomainSeed[],
  synergyPairs: Array<[string, string]>
): AtlasGraph {
  const nodes: SkillNode[] = [];
  const edges: SkillEdge[] = [];
  const branches: BranchOverview[] = [];

  const attachSatellites = (
    parent: SkillNode,
    placements: Array<{ r: number; angleDeg: number }>,
    branchNodeIds?: string[]
  ) => {
    const sats = SATELLITE_CLUSTERS[parent.id];
    if (!sats || sats.length === 0) return;
    sats.forEach((sat, idx) => {
      const slot = placements[idx % placements.length];
      const satNode = makeSatelliteNode(sat, parent, slot.r, slot.angleDeg);
      nodes.push(satNode);
      branchNodeIds?.push(satNode.id);
      edges.push({
        id: `sat:${parent.id}->${satNode.id}`,
        from: parent.id,
        to: satNode.id,
        domainId: parent.domainId,
        kind: 'satellite',
      });
    });
  };

  // Ring 0: Central Golden Origin Node
  const originTools = ['Git', 'Terminal / CLI', 'Markdown', 'Debugger'];
  const originCompetencies = [
    'Break ambiguous problems into clean, testable abstractions',
    'Collaborate fluently with Git, code review, and clear technical writing',
    'Debug systematically by forming and testing falsifiable hypotheses',
  ];
  const originNode: SkillNode = {
    id: 'cs-core',
    name: 'Computer Science Fundamentals',
    shortName: 'CS Fundamentals',
    domainId: 'core',
    tier: 'origin',
    description:
      'The shared core of Computer Science: problem solving, computational thinking, binary representation, version control, debugging, and lifelong systems curiosity.',
    competencies: originCompetencies,
    tools: originTools,
    challenges: getChallengesForNode({
      id: 'cs-core',
      name: 'Computer Science Fundamentals',
      domainId: 'core',
      tier: 'origin',
      competencies: originCompetencies,
      tools: originTools,
    }),
    tags: ['fundamentals', 'cs', 'git', 'problem-solving', 'core'],
    prerequisites: [],
    x: 0,
    y: 0,
    radius: 0,
    angleRad: 0,
    nodeRadius: TIER_NODE_RADIUS.origin,
  };
  nodes.push(originNode);

  // Build each of the 9 radial domain sectors (40° each)
  const gatewayIds: string[] = [];

  for (const seed of domainSeeds) {
    const domain = DOMAIN_MAP[seed.domainId];
    const baseAngle = domain.angleDeg;

    // Ring 1: Gateway Node + 2 flanking satellites
    const gateway = makeNode(seed.gateway, seed.domainId, 'gateway', 185, baseAngle, ['cs-core']);
    nodes.push(gateway);
    gatewayIds.push(gateway.id);
    edges.push({
      id: `cs-core->${gateway.id}`,
      from: 'cs-core',
      to: gateway.id,
      domainId: seed.domainId,
      kind: 'primary',
    });

    attachSatellites(gateway, [
      { r: 262, angleDeg: baseAngle - 5.2 },
      { r: 262, angleDeg: baseAngle + 5.2 },
    ]);

    // 3 branches per 40° domain at -12°, 0°, +12°
    const branchOffsets = [-12.0, 0, 12.0];

    seed.branches.forEach((branch, branchIdx) => {
      const branchAngle = baseAngle + branchOffsets[branchIdx];
      const isCenterBranch = branchIdx === 1;
      const branchNodeIds: string[] = [];

      // Ring 2: Pillar + 2 orbiting satellites
      const pillarRadius = isCenterBranch ? 380 : 398;
      const pillar = makeNode(
        branch.pillar,
        seed.domainId,
        'pillar',
        pillarRadius,
        branchAngle,
        [gateway.id],
        branch.id,
        branch.name
      );
      nodes.push(pillar);
      branchNodeIds.push(pillar.id);
      edges.push({
        id: `${gateway.id}->${pillar.id}`,
        from: gateway.id,
        to: pillar.id,
        domainId: seed.domainId,
        kind: 'primary',
      });

      attachSatellites(
        pillar,
        [
          { r: pillarRadius + 74, angleDeg: branchAngle - 2.3 },
          { r: pillarRadius + 74, angleDeg: branchAngle + 2.3 },
        ],
        branchNodeIds
      );

      // Ring 2.5: Two Foundational Twin Nodes flanking the spine
      const fOffsets = [-3.3, 3.3];
      const foundationRadius = isCenterBranch ? 560 : 578;
      const foundationNodes = branch.foundations.map((fSeed, idx) => {
        const node = makeNode(
          fSeed,
          seed.domainId,
          'core',
          foundationRadius,
          branchAngle + fOffsets[idx],
          [pillar.id],
          branch.id,
          branch.name
        );
        nodes.push(node);
        branchNodeIds.push(node.id);
        edges.push({
          id: `${pillar.id}->${node.id}`,
          from: pillar.id,
          to: node.id,
          domainId: seed.domainId,
          kind: 'primary',
        });
        return node;
      });

      // Ring 3: Central Notable Milestone + 3 crescent constellation satellites
      const notableRadius = isCenterBranch ? 750 : 768;
      const notable = makeNode(
        branch.notable,
        seed.domainId,
        'notable',
        notableRadius,
        branchAngle,
        foundationNodes.map((n) => n.id),
        branch.id,
        branch.name
      );
      nodes.push(notable);
      branchNodeIds.push(notable.id);
      foundationNodes.forEach((fNode) => {
        edges.push({
          id: `${fNode.id}->${notable.id}`,
          from: fNode.id,
          to: notable.id,
          domainId: seed.domainId,
          kind: 'primary',
        });
      });

      attachSatellites(
        notable,
        [
          { r: notableRadius - 82, angleDeg: branchAngle },
          { r: notableRadius + 38, angleDeg: branchAngle - 3.5 },
          { r: notableRadius + 38, angleDeg: branchAngle + 3.5 },
        ],
        branchNodeIds
      );

      // Ring 3.8: 3 Specializations + 2 compact orbiting tool satellites each
      const specAngles = [-3.9, 0, 3.9];
      const specRadii = isCenterBranch ? [965, 1005, 965] : [955, 995, 955];
      const specNodes = branch.specializations.map((sSeed, idx) => {
        const specAngle = branchAngle + specAngles[idx];
        const specR = specRadii[idx];
        const node = makeNode(
          sSeed,
          seed.domainId,
          'specialization',
          specR,
          specAngle,
          [notable.id],
          branch.id,
          branch.name
        );
        nodes.push(node);
        branchNodeIds.push(node.id);
        edges.push({
          id: `${notable.id}->${node.id}`,
          from: notable.id,
          to: node.id,
          domainId: seed.domainId,
          kind: 'primary',
        });

        // Carefully tuned collision-free satellite micro-orbits between Ring 3.8 and Ring 4.5
        const satSlots =
          idx === 0
            ? [
                { r: specR + 82, angleDeg: branchAngle - 4.7 },
                { r: specR + 108, angleDeg: branchAngle - 2.3 },
              ]
            : idx === 1
              ? [
                  { r: specR + 94, angleDeg: branchAngle - 1.15 },
                  { r: specR + 94, angleDeg: branchAngle + 1.15 },
                ]
              : [
                  { r: specR + 108, angleDeg: branchAngle + 2.3 },
                  { r: specR + 82, angleDeg: branchAngle + 4.7 },
                ];

        attachSatellites(node, satSlots, branchNodeIds);
        return node;
      });

      // Ring 4.5: 3 Mastery Cluster Nodes converging toward Apex
      const mastAngles = [-3.5, 0, 3.5];
      const mastRadii = isCenterBranch ? [1205, 1245, 1205] : [1185, 1222, 1185];
      const masteryNodes = branch.mastery.map((mSeed, idx) => {
        const parentSpec = specNodes[idx];
        const node = makeNode(
          mSeed,
          seed.domainId,
          'mastery',
          mastRadii[idx],
          branchAngle + mastAngles[idx],
          [parentSpec.id],
          branch.id,
          branch.name
        );
        nodes.push(node);
        branchNodeIds.push(node.id);
        edges.push({
          id: `${parentSpec.id}->${node.id}`,
          from: parentSpec.id,
          to: node.id,
          domainId: seed.domainId,
          kind: 'primary',
        });
        return node;
      });

      // Subtle lateral constellation ties inside the mastery cluster
      edges.push(
        {
          id: `${masteryNodes[0].id}<->${masteryNodes[1].id}`,
          from: masteryNodes[0].id,
          to: masteryNodes[1].id,
          domainId: seed.domainId,
          kind: 'ring',
        },
        {
          id: `${masteryNodes[1].id}<->${masteryNodes[2].id}`,
          from: masteryNodes[1].id,
          to: masteryNodes[2].id,
          domainId: seed.domainId,
          kind: 'ring',
        }
      );

      // Ring 5: Outer Apex Mastery Node + 2 crown-wing capstone satellites
      const apexRadius = isCenterBranch ? 1480 : 1405;
      const apex = makeNode(
        branch.apex,
        seed.domainId,
        'apex',
        apexRadius,
        branchAngle,
        masteryNodes.map((n) => n.id),
        branch.id,
        branch.name
      );
      nodes.push(apex);
      branchNodeIds.push(apex.id);
      masteryNodes.forEach((mNode) => {
        edges.push({
          id: `${mNode.id}->${apex.id}`,
          from: mNode.id,
          to: apex.id,
          domainId: seed.domainId,
          kind: 'primary',
        });
      });

      attachSatellites(
        apex,
        [
          { r: apexRadius - 62, angleDeg: branchAngle - 2.6 },
          { r: apexRadius - 62, angleDeg: branchAngle + 2.6 },
        ],
        branchNodeIds
      );

      const midPos = polarToCartesian(920, branchAngle);
      branches.push({
        id: branch.id,
        name: branch.name,
        domainId: seed.domainId,
        apexId: apex.id,
        centerX: midPos.x,
        centerY: midPos.y,
        nodeIds: branchNodeIds,
      });
    });
  }

  // Connect inner Ring-1 gateways into a subtle 9-sided golden ring
  for (let i = 0; i < gatewayIds.length; i++) {
    const a = gatewayIds[i];
    const b = gatewayIds[(i + 1) % gatewayIds.length];
    edges.push({
      id: `ring:${a}-${b}`,
      from: a,
      to: b,
      domainId: 'core',
      kind: 'ring',
    });
  }

  // Build fast lookup maps
  const nodeMap: Record<string, SkillNode> = {};
  const childrenMap: Record<string, string[]> = {};
  const parentsMap: Record<string, string[]> = {};
  const satellitesMap: Record<string, string[]> = {};
  const synergyMap: Record<string, string[]> = {};

  for (const node of nodes) {
    nodeMap[node.id] = node;
    childrenMap[node.id] = [];
    parentsMap[node.id] = [...node.prerequisites];
    satellitesMap[node.id] = [];
    synergyMap[node.id] = [];
  }

  for (const edge of edges) {
    if (edge.kind === 'primary') {
      childrenMap[edge.from]?.push(edge.to);
    } else if (edge.kind === 'satellite') {
      satellitesMap[edge.from]?.push(edge.to);
    }
  }

  // Add cross-domain synergy links
  for (const [a, b] of synergyPairs) {
    if (nodeMap[a] && nodeMap[b]) {
      edges.push({
        id: `synergy:${a}<->${b}`,
        from: a,
        to: b,
        domainId: nodeMap[a].domainId,
        kind: 'synergy',
      });
      synergyMap[a].push(b);
      synergyMap[b].push(a);
    }
  }

  return {
    nodes,
    edges,
    nodeMap,
    childrenMap,
    parentsMap,
    satellitesMap,
    synergyMap,
    branches,
  };
}

/** Computes all ancestor node IDs and edge keys leading from CS Core to a target node */
export function getAncestorPath(
  nodeId: string,
  graph: AtlasGraph
): { nodeIds: Set<string>; edgeKeys: Set<string> } {
  const nodeIds = new Set<string>();
  const edgeKeys = new Set<string>();
  const queue: string[] = [nodeId];
  nodeIds.add(nodeId);

  while (queue.length > 0) {
    const curr = queue.shift()!;
    const parents = graph.parentsMap[curr] ?? [];
    for (const p of parents) {
      edgeKeys.add(`${p}->${curr}`);
      if (!nodeIds.has(p)) {
        nodeIds.add(p);
        queue.push(p);
      }
    }
  }

  return { nodeIds, edgeKeys };
}

export interface PathReadiness {
  totalAncestors: number;
  provenAncestors: number;
  missingNodes: SkillNode[];
  nextRecommended: SkillNode | null;
  pct: number;
}

/** Analyzes how ready a user is to achieve any target node by inspecting its full prerequisite path */
export function getPathReadiness(
  nodeId: string,
  graph: AtlasGraph,
  profile: UserProfile
): PathReadiness {
  const { nodeIds } = getAncestorPath(nodeId, graph);
  const ancestors = Array.from(nodeIds)
    .filter((id) => id !== nodeId)
    .map((id) => graph.nodeMap[id])
    .filter(Boolean)
    .sort((a, b) => a.radius - b.radius);

  const missingNodes = ancestors.filter((n) => {
    const st = profile.skills[n.id]?.status ?? 'unexplored';
    return st !== 'proven' && st !== 'proficient';
  });

  const totalAncestors = ancestors.length;
  const provenAncestors = totalAncestors - missingNodes.length;
  const pct = totalAncestors === 0 ? 100 : Math.round((provenAncestors / totalAncestors) * 100);

  return {
    totalAncestors,
    provenAncestors,
    missingNodes,
    nextRecommended: missingNodes[0] ?? null,
    pct,
  };
}
