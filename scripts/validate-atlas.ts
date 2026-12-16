import { DEMO_PROFILE } from '../src/data/demoProfile';
import { DOMAINS } from '../src/data/domains';
import { ATLAS_GRAPH } from '../src/data/skills';
import { sanitizeUserProfile } from '../src/utils/profileSanitizer';
import { MAX_NODES_PER_REPO, buildRepoUsageMap } from '../src/utils/repoTrust';

const errors: string[] = [];
const seenIds = new Set<string>();

for (const node of ATLAS_GRAPH.nodes) {
  if (seenIds.has(node.id)) {
    errors.push(`Duplicate node ID: ${node.id}`);
  }
  seenIds.add(node.id);

  if (!node.name.trim()) errors.push(`Empty name on ${node.id}`);
  if (!node.description.trim()) errors.push(`Empty description on ${node.id}`);
  if (node.challenges.length === 0) errors.push(`Missing challenges on ${node.id}`);

  for (const pre of node.prerequisites) {
    if (!ATLAS_GRAPH.nodeMap[pre]) {
      errors.push(`Broken prerequisite "${pre}" on node "${node.id}"`);
    }
  }
}

for (const edge of ATLAS_GRAPH.edges) {
  if (!ATLAS_GRAPH.nodeMap[edge.from]) {
    errors.push(`Broken edge.from "${edge.from}" on edge "${edge.id}"`);
  }
  if (!ATLAS_GRAPH.nodeMap[edge.to]) {
    errors.push(`Broken edge.to "${edge.to}" on edge "${edge.id}"`);
  }
}

// Check pairwise minimum separation to guarantee zero overlapping nodes
let minDist = Infinity;
let closestPair: [string, string] = ['', ''];
let collisionCount = 0;

for (let i = 0; i < ATLAS_GRAPH.nodes.length; i++) {
  const a = ATLAS_GRAPH.nodes[i];
  for (let j = i + 1; j < ATLAS_GRAPH.nodes.length; j++) {
    const b = ATLAS_GRAPH.nodes[j];
    const dist = Math.hypot(a.x - b.x, a.y - b.y);
    const minAllowed = a.nodeRadius + b.nodeRadius + 4;
    if (dist < minDist) {
      minDist = dist;
      closestPair = [a.id, b.id];
    }
    if (dist < minAllowed) {
      collisionCount += 1;
      errors.push(
        `Node overlap (${dist.toFixed(1)}px < ${minAllowed.toFixed(1)}px): ${a.id} and ${b.id}`
      );
    }
  }
}

// Verify demo profile obeys MAX_NODES_PER_REPO guardrail
const demoUsage = buildRepoUsageMap(DEMO_PROFILE);
for (const [repoKey, nodeIds] of Object.entries(demoUsage)) {
  if (nodeIds.length > MAX_NODES_PER_REPO) {
    errors.push(
      `Demo repo "${repoKey}" linked to ${nodeIds.length} nodes (max ${MAX_NODES_PER_REPO}): ${nodeIds.join(', ')}`
    );
  }
}

// Security self-test: sanitizer must block javascript: XSS URLs and enforce 3-node cap on JSON import
const adversarialProfile = {
  displayName: 'Test',
  githubUsername: 'valid-user',
  headline: 'Tester',
  bio: 'Security check',
  skills: {
    'cs-core': {
      status: 'proven',
      proofs: [
        { id: 'x1', title: 'XSS', url: 'javascript:alert(1)', type: 'github-repo', summary: '', tags: [] },
        { id: 'g1', title: 'R', url: 'https://github.com/org/same-repo', type: 'github-repo', summary: '', tags: [] },
      ],
    },
    'web-gateway': {
      status: 'proven',
      proofs: [{ id: 'g2', title: 'R', url: 'https://github.com/ORG/same-repo.git', type: 'github-repo', summary: '', tags: [] }],
    },
    'sys-gateway': {
      status: 'proven',
      proofs: [{ id: 'g3', title: 'R', url: 'https://github.com/org/same-repo/', type: 'github-repo', summary: '', tags: [] }],
    },
    'ai-gateway': {
      status: 'proven',
      proofs: [{ id: 'g4', title: 'R', url: 'https://github.com/org/same-repo', type: 'github-repo', summary: '', tags: [] }],
    },
  },
};
const secCheck = sanitizeUserProfile(adversarialProfile, DEMO_PROFILE);
if (secCheck.rejectedUnsafeUrls !== 1) {
  errors.push(`Security self-test failed: expected 1 blocked unsafe URL, got ${secCheck.rejectedUnsafeUrls}`);
}
if (secCheck.rejectedOverCap !== 1) {
  errors.push(`Security self-test failed: expected 1 blocked over-cap repo link, got ${secCheck.rejectedOverCap}`);
}

const satelliteCount = ATLAS_GRAPH.nodes.filter((n) => n.tier === 'satellite').length;
const coreSkillCount = ATLAS_GRAPH.nodes.length - satelliteCount;
const challengeCount = ATLAS_GRAPH.nodes.reduce((sum, n) => sum + n.challenges.length, 0);

console.log('=== CS Atlas Graph Integrity Report ===');
console.log(`Domains:          ${DOMAINS.length}`);
console.log(`Total Nodes:      ${ATLAS_GRAPH.nodes.length} (${coreSkillCount} skills + ${satelliteCount} pro-tool/sub-skill satellites)`);
console.log(`Total Edges:      ${ATLAS_GRAPH.edges.length}`);
console.log(`Proof Challenges: ${challengeCount}`);
console.log(`Closest Pair:     ${closestPair[0]} <-> ${closestPair[1]} (${minDist.toFixed(1)}px)`);
console.log(`Collisions:       ${collisionCount}`);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const err of errors.slice(0, 25)) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log('\nPASS: All nodes, edges, prerequisites, challenges, and coordinates are valid.');
