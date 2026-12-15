# Contributing to CS Atlas

Thank you for helping make **CS Atlas** a complete, practical map of Computer Science and software engineering! All UI copy, skill descriptions, and challenges are maintained in **English** to serve the broadest global community.

## Where Data Lives

- **Domain configs & colors**: `src/data/domains.ts`
- **Core domain skill trees (9 modular files)**: `src/data/skills/*.ts`
- **Orbiting Pro-Tool & Sub-Skill Satellites**: `src/data/satellites.ts`
- **Curated Proof Challenges (*Build to Prove It*)**: `src/data/challenges.ts`
- **Cross-Domain Synergies**: `CROSS_DOMAIN_SYNERGIES` in `src/data/skills/index.ts`

## Adding a Pro Tool or Sub-Skill Satellite

Open `src/data/satellites.ts` and add an entry under any existing parent skill ID:

```ts
'cloud-kubernetes': [
  {
    id: 'sat-helm-kust',
    name: 'Helm & Kustomize',
    kind: 'tool', // 'tool' renders as a diamond; 'subskill' renders as a star dot
    description: 'Templated chart packaging and declarative environment overlays for K8s.',
  },
],
```

The polar layout engine (`src/utils/atlasLayout.ts`) automatically calculates coordinates and edges.

## Adding a Proof Challenge

Open `src/data/challenges.ts` and add a bespoke challenge entry under `BESPOKE_CHALLENGES[skillId]` with:
- Clear `difficulty` (`starter` | `builder` | `hardcore`)
- Concrete engineering `prompt` (something verifiable in a real GitHub repo)
- Measurable `criteria` (tests, benchmarks, edge cases, diagrams)

## Before Opening a Pull Request

Always run both the automated graph validator and TypeScript production build:

```bash
npm run validate:atlas
npm run build
```

`validate:atlas` verifies unique IDs, valid prerequisites/edges, non-empty descriptions/challenges, and zero overlapping coordinates across all 660+ nodes.
