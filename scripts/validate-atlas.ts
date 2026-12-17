import { DEMO_PROFILE } from '../src/data/demoProfile';
import { DOMAINS } from '../src/data/domains';
import { ATLAS_GRAPH } from '../src/data/skills';
import { analyzeRepoQuality, suggestSkillsForRepo } from '../src/utils/githubScanner';
import { sanitizeUserProfile } from '../src/utils/profileSanitizer';
import {
  MAX_QUIZ_QUESTIONS,
  buildProjectQuestions,
  buildSkillConceptQuestions,
  extractSymbolsFromSource,
  parseManifestDetails,
} from '../src/utils/repoQuizEngine';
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

// Scanner quality self-test: toy/empty/fork repos flagged as low-signal, real repos classified solid
const toyQuality = analyzeRepoQuality(
  {
    id: 1,
    name: 'hello-world',
    full_name: 'dev/hello-world',
    html_url: 'https://github.com/dev/hello-world',
    description: null,
    language: null,
    fork: false,
    size: 4,
    stargazers_count: 0,
    created_at: '2026-12-10T10:00:00Z',
    pushed_at: '2026-12-10T10:05:00Z',
  },
  ['README.md']
);
if (toyQuality.grade !== 'low-signal') {
  errors.push(`Scanner self-test failed: expected toy repo to be low-signal, got ${toyQuality.grade}`);
}

const solidRepo = {
  id: 2,
  name: 'raft-engine-rust',
  full_name: 'dev/raft-engine-rust',
  html_url: 'https://github.com/dev/raft-engine-rust',
  description: 'Fault-tolerant Raft consensus engine with deterministic simulation tests',
  language: 'Rust',
  topics: ['raft', 'distributed-systems', 'rust'],
  fork: false,
  size: 420,
  stargazers_count: 5,
  created_at: '2026-10-01T10:00:00Z',
  pushed_at: '2026-12-10T10:00:00Z',
};
const solidQuality = analyzeRepoQuality(solidRepo, ['Cargo.toml', 'src', 'tests', '.github', 'README.md']);
if (solidQuality.grade !== 'solid') {
  errors.push(`Scanner self-test failed: expected real Rust Raft repo to be solid, got ${solidQuality.grade}`);
}
const matched = suggestSkillsForRepo(solidRepo, ['Cargo.toml', 'src', 'tests', '.github'], ATLAS_GRAPH);
if (matched.skillIds.length === 0 || matched.skillIds.length > MAX_NODES_PER_REPO) {
  errors.push(`Scanner self-test failed: invalid matched skill count ${matched.skillIds.length}`);
}

// Quiz engine self-test: symbol extraction, manifest parsing, project + skill questions <= 10
const extracted = extractSymbolsFromSource(
  'export function computeRaftVote() {}\nexport class LedgerStore {}',
  'src/consensus.ts'
);
if (!extracted.includes('computeRaftVote') || !extracted.includes('LedgerStore')) {
  errors.push(`Quiz self-test failed: expected symbols computeRaftVote & LedgerStore, got ${extracted.join(',')}`);
}
const parsedManifest = parseManifestDetails(
  'package.json',
  JSON.stringify({ dependencies: { react: '^19.0.0', 'lucide-react': '^1.0.0' }, scripts: { build: 'vite build' } })
);
if (!parsedManifest.dependencies.includes('react') || !parsedManifest.scripts.includes('build')) {
  errors.push('Quiz self-test failed: package.json manifest parsing failed');
}
const projQs = buildProjectQuestions({
  fullName: 'dev/raft-engine-rust',
  defaultBranch: 'main',
  description: 'Raft engine',
  languages: [{ name: 'Rust', pct: 92 }],
  totalFiles: 28,
  directories: ['src/consensus', 'tests'],
  rootFiles: ['Cargo.toml', 'README.md'],
  manifestFile: 'Cargo.toml',
  dependencies: ['tokio', 'serde'],
  scripts: [],
  workflowFiles: ['ci.yml'],
  readmeHeadings: ['Consensus Architecture'],
  inspectedSourceFiles: [{ path: 'src/consensus/raft.rs', symbols: ['RaftNode', 'append_entries'] }],
  inspectionMode: 'deep',
});
const conceptQs = buildSkillConceptQuestions(ATLAS_GRAPH.nodeMap['cloud-consensus'], ATLAS_GRAPH, 5);
const totalQuizQs = projQs.length + conceptQs.length;
if (projQs.length < 3 || conceptQs.length < 4 || totalQuizQs > MAX_QUIZ_QUESTIONS) {
  errors.push(
    `Quiz self-test failed: unexpected question counts (project=${projQs.length}, concept=${conceptQs.length})`
  );
}
for (const q of [...projQs, ...conceptQs]) {
  if (q.choices.length !== 4 || q.correctIndex < 0 || q.correctIndex > 3) {
    errors.push(`Quiz self-test failed: malformed choices on question ${q.id}`);
  }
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
