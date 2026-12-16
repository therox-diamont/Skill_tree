import type { ProofVerification, UserProfile } from '../types/skill';
import { parseGithubUrl } from './storage';

/**
 * Credibility guardrail: a single repository can prove at most 3 distinct skills
 * across the entire Atlas so portfolios stay focused and trustworthy for recruiters.
 */
export const MAX_NODES_PER_REPO = 3;

/**
 * Normalizes any repository/project URL to a canonical identity key so variants like
 * trailing slashes, `.git`, `/tree/main`, query strings, or uppercase letters
 * all count against the same repository allocation quota.
 */
export function getCanonicalRepoKey(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  const gh = parseGithubUrl(withProto);
  if (gh.isGithub && gh.owner && gh.repo) {
    const cleanRepo = gh.repo.replace(/\.git$/i, '').toLowerCase();
    return `github:${gh.owner.toLowerCase()}/${cleanRepo}`;
  }

  try {
    const u = new URL(withProto);
    const cleanPath = u.pathname.replace(/\/+$/, '').toLowerCase();
    return `url:${u.hostname.toLowerCase()}${cleanPath}`;
  } catch {
    return `raw:${trimmed.toLowerCase()}`;
  }
}

export interface RepoAllocation {
  canonicalKey: string;
  nodeIds: string[];
  count: number;
  remaining: number;
  isAtLimit: boolean;
}

/**
 * Builds a map of canonical repo key -> distinct skill node IDs currently using it.
 */
export function buildRepoUsageMap(profile: UserProfile): Record<string, string[]> {
  const map: Record<string, Set<string>> = {};

  for (const [nodeId, progress] of Object.entries(profile.skills)) {
    for (const proof of progress.proofs ?? []) {
      const key = getCanonicalRepoKey(proof.url);
      if (!key) continue;
      if (!map[key]) map[key] = new Set();
      map[key].add(nodeId);
    }
  }

  const out: Record<string, string[]> = {};
  for (const [key, set] of Object.entries(map)) {
    out[key] = Array.from(set);
  }
  return out;
}

export function getRepoAllocation(url: string, profile: UserProfile): RepoAllocation {
  const canonicalKey = getCanonicalRepoKey(url);
  if (!canonicalKey) {
    return {
      canonicalKey: '',
      nodeIds: [],
      count: 0,
      remaining: MAX_NODES_PER_REPO,
      isAtLimit: false,
    };
  }
  const usage = buildRepoUsageMap(profile);
  const nodeIds = usage[canonicalKey] ?? [];
  const count = nodeIds.length;
  return {
    canonicalKey,
    nodeIds,
    count,
    remaining: Math.max(0, MAX_NODES_PER_REPO - count),
    isAtLimit: count >= MAX_NODES_PER_REPO,
  };
}

export interface RepoLinkValidation {
  allowed: boolean;
  reason?: 'invalid-url' | 'duplicate-on-node' | 'repo-cap-reached';
  message?: string;
  allocation: RepoAllocation;
}

/**
 * Validates whether `url` can be linked to `targetNodeId` under the 3-node-per-repo trust rule.
 */
export function validateRepoLink(
  url: string,
  targetNodeId: string,
  profile: UserProfile
): RepoLinkValidation {
  const trimmed = url.trim();
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProto);
    if (!parsed.hostname.includes('.')) {
      throw new Error('Invalid hostname');
    }
  } catch {
    return {
      allowed: false,
      reason: 'invalid-url',
      message: 'Please enter a valid repository or project URL (e.g. https://github.com/owner/repo).',
      allocation: getRepoAllocation('', profile),
    };
  }

  const allocation = getRepoAllocation(withProto, profile);
  if (allocation.nodeIds.includes(targetNodeId)) {
    return {
      allowed: false,
      reason: 'duplicate-on-node',
      message: 'This repository is already linked to this skill node.',
      allocation,
    };
  }

  if (allocation.count >= MAX_NODES_PER_REPO) {
    return {
      allowed: false,
      reason: 'repo-cap-reached',
      message: `Trust guardrail: one repository can prove at most ${MAX_NODES_PER_REPO} skills across the Atlas. Unlink it from an existing skill or choose another project.`,
      allocation,
    };
  }

  return { allowed: true, allocation };
}

/**
 * Verifies a public GitHub repository via GitHub's public REST API.
 * Gracefully falls back to 'unverified' if offline, rate-limited, or non-GitHub URL.
 */
export async function verifyGithubRepoUrl(
  rawUrl: string,
  profileGithubUsername?: string
): Promise<ProofVerification> {
  const now = new Date().toISOString().slice(0, 10);
  const withProto = /^https?:\/\//i.test(rawUrl.trim()) ? rawUrl.trim() : `https://${rawUrl.trim()}`;
  const gh = parseGithubUrl(withProto);

  if (!gh.isGithub || !gh.owner || !gh.repo) {
    return { status: 'unverified', checkedAt: now };
  }

  const cleanRepo = gh.repo.replace(/\.git$/i, '');
  const slug = `${gh.owner}/${cleanRepo}`;

  try {
    const res = await fetch(`https://api.github.com/repos/${gh.owner}/${cleanRepo}`, {
      headers: { Accept: 'application/vnd.github+json' },
    });

    if (res.status === 404) {
      return {
        status: 'not-found',
        canonicalRepo: slug,
        isPublic: false,
        checkedAt: now,
      };
    }

    if (!res.ok) {
      return { status: 'unverified', canonicalRepo: slug, checkedAt: now };
    }

    const data = (await res.json()) as {
      full_name?: string;
      language?: string | null;
      stargazers_count?: number;
      private?: boolean;
      pushed_at?: string;
      owner?: { login?: string };
    };

    const ownerMatch = Boolean(
      profileGithubUsername &&
        data.owner?.login &&
        profileGithubUsername.trim().toLowerCase() === data.owner.login.toLowerCase()
    );

    return {
      status: 'verified',
      canonicalRepo: data.full_name ?? slug,
      language: data.language ?? null,
      stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : 0,
      isPublic: !data.private,
      ownerMatch,
      pushedAt: data.pushed_at ? data.pushed_at.slice(0, 10) : undefined,
      checkedAt: now,
    };
  } catch {
    return { status: 'unverified', canonicalRepo: slug, checkedAt: now };
  }
}
