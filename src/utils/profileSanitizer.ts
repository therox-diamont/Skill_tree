import type {
  ProofItem,
  ProofType,
  ProofVerification,
  SkillStatus,
  UserProfile,
  UserSkillProgress,
} from '../types/skill';
import { MAX_NODES_PER_REPO, getCanonicalRepoKey } from './repoTrust';

export const PROFILE_SCHEMA_VERSION = 1;

const VALID_STATUSES = new Set<SkillStatus>([
  'unexplored',
  'learning',
  'prevalidated',
  'proficient',
  'proven',
]);
const VALID_PROOF_TYPES = new Set<ProofType>([
  'github-repo',
  'github-pr',
  'live-demo',
  'article',
  'certificate',
]);
const GITHUB_USERNAME_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

/**
 * Strictly validates that an external URL uses http: or https: only.
 * Rejects dangerous protocols such as javascript:, data:, vbscript:, or file:.
 */
export function sanitizeExternalUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Safe href helper for rendering links in JSX (falls back to '#' if ever malformed).
 */
export function safeExternalHref(rawUrl: string): string {
  return sanitizeExternalUrl(rawUrl) ?? '#';
}

export function sanitizeGithubUsername(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const cleaned = raw.trim().replace(/^@+/, '');
  return GITHUB_USERNAME_RE.test(cleaned) ? cleaned : '';
}

function clampString(val: unknown, maxLen: number, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  return val.trim().slice(0, maxLen);
}

function sanitizeVerification(raw: unknown): ProofVerification | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const v = raw as Record<string, unknown>;
  const status =
    v.status === 'verified' || v.status === 'unverified' || v.status === 'not-found'
      ? v.status
      : null;
  if (!status) return undefined;

  return {
    status,
    canonicalRepo: typeof v.canonicalRepo === 'string' ? v.canonicalRepo.slice(0, 140) : undefined,
    language: typeof v.language === 'string' ? v.language.slice(0, 48) : null,
    stars: typeof v.stars === 'number' && Number.isFinite(v.stars) && v.stars >= 0 ? Math.floor(v.stars) : undefined,
    isPublic: typeof v.isPublic === 'boolean' ? v.isPublic : undefined,
    ownerMatch: typeof v.ownerMatch === 'boolean' ? v.ownerMatch : undefined,
    pushedAt: typeof v.pushedAt === 'string' ? v.pushedAt.slice(0, 24) : undefined,
    checkedAt: clampString(v.checkedAt, 24, new Date().toISOString().slice(0, 10)),
  };
}

export interface SanitizeProfileResult {
  profile: UserProfile;
  warnings: string[];
  rejectedUnsafeUrls: number;
  rejectedOverCap: number;
}

/**
 * Validates and sanitizes an untrusted profile object (from localStorage or JSON import):
 * - Enforces https/http-only URLs (blocks javascript:/data: XSS links)
 * - Enforces MAX_NODES_PER_REPO (3) across the entire imported profile
 * - Clamps field lengths and strips malformed entries
 */
export function sanitizeUserProfile(
  raw: unknown,
  fallback: UserProfile
): SanitizeProfileResult {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Invalid profile JSON: expected a JSON object.');
  }
  const obj = raw as Record<string, unknown>;
  if (!obj.skills || typeof obj.skills !== 'object' || Array.isArray(obj.skills)) {
    throw new Error('Invalid profile JSON: missing "skills" object.');
  }

  const warnings: string[] = [];
  let rejectedUnsafeUrls = 0;
  let rejectedOverCap = 0;

  const repoUsage = new Map<string, Set<string>>();
  const cleanSkills: Record<string, UserSkillProgress> = {};

  for (const [nodeId, rawEntry] of Object.entries(obj.skills as Record<string, unknown>)) {
    if (!nodeId || nodeId.length > 80 || !rawEntry || typeof rawEntry !== 'object') continue;
    const entry = rawEntry as Record<string, unknown>;

    const status: SkillStatus =
      typeof entry.status === 'string' && VALID_STATUSES.has(entry.status as SkillStatus)
        ? (entry.status as SkillStatus)
        : 'unexplored';

    const cleanProofs: ProofItem[] = [];
    const rawProofs = Array.isArray(entry.proofs) ? entry.proofs : [];

    for (const rp of rawProofs) {
      if (!rp || typeof rp !== 'object') continue;
      const p = rp as Record<string, unknown>;
      const safeUrl = sanitizeExternalUrl(p.url);
      if (!safeUrl) {
        rejectedUnsafeUrls += 1;
        continue;
      }

      const repoKey = getCanonicalRepoKey(safeUrl);
      if (repoKey) {
        if (!repoUsage.has(repoKey)) repoUsage.set(repoKey, new Set());
        const nodesForRepo = repoUsage.get(repoKey)!;
        // Enforce duplicate-on-node and strict 3-node-per-repo cap even on hand-edited JSON imports
        if (nodesForRepo.has(nodeId)) {
          continue;
        }
        if (nodesForRepo.size >= MAX_NODES_PER_REPO) {
          rejectedOverCap += 1;
          continue;
        }
        nodesForRepo.add(nodeId);
      }

      const type: ProofType =
        typeof p.type === 'string' && VALID_PROOF_TYPES.has(p.type as ProofType)
          ? (p.type as ProofType)
          : 'github-repo';

      const cleanTags = Array.isArray(p.tags)
        ? p.tags
            .filter((t): t is string => typeof t === 'string')
            .map((t) => t.trim().slice(0, 32))
            .filter(Boolean)
            .slice(0, 8)
        : [];

      cleanProofs.push({
        id: clampString(p.id, 64, `proof-${cleanProofs.length + 1}`),
        title: clampString(p.title, 120, 'Linked Project'),
        url: safeUrl,
        type,
        summary: clampString(p.summary, 420),
        tags: cleanTags,
        challengeId: typeof p.challengeId === 'string' ? p.challengeId.slice(0, 80) : undefined,
        verification: sanitizeVerification(p.verification),
        addedAt: clampString(p.addedAt, 24, new Date().toISOString().slice(0, 10)),
      });
    }

    let cleanCriteria: Record<string, number[]> | undefined;
    if (entry.completedCriteria && typeof entry.completedCriteria === 'object') {
      cleanCriteria = {};
      for (const [chId, indices] of Object.entries(
        entry.completedCriteria as Record<string, unknown>
      )) {
        if (Array.isArray(indices)) {
          cleanCriteria[chId.slice(0, 80)] = Array.from(
            new Set(
              indices.filter(
                (n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n < 20
              )
            )
          );
        }
      }
    }

    let cleanQuizResult: UserSkillProgress['quizResult'];
    if (entry.quizResult && typeof entry.quizResult === 'object') {
      const q = entry.quizResult as Record<string, unknown>;
      if (
        typeof q.passed === 'boolean' &&
        typeof q.score === 'number' &&
        typeof q.total === 'number' &&
        Number.isFinite(q.score) &&
        Number.isFinite(q.total) &&
        q.total > 0 &&
        q.total <= 20
      ) {
        const total = Math.floor(q.total);
        const score = Math.max(0, Math.min(total, Math.floor(q.score)));
        cleanQuizResult = {
          passed: q.passed,
          score,
          total,
          passThreshold:
            typeof q.passThreshold === 'number' && Number.isFinite(q.passThreshold)
              ? Math.max(1, Math.min(total, Math.floor(q.passThreshold)))
              : Math.ceil(total * 0.7),
          repoFullName:
            typeof q.repoFullName === 'string' ? q.repoFullName.slice(0, 140) : undefined,
          projectQuestionsCount:
            typeof q.projectQuestionsCount === 'number' && Number.isFinite(q.projectQuestionsCount)
              ? Math.max(0, Math.min(total, Math.floor(q.projectQuestionsCount)))
              : undefined,
          completedAt: clampString(q.completedAt, 24, new Date().toISOString().slice(0, 10)),
        };
      }
    }

    cleanSkills[nodeId] = {
      status,
      notes: typeof entry.notes === 'string' ? entry.notes.slice(0, 2000) : undefined,
      proofs: cleanProofs,
      completedCriteria: cleanCriteria,
      quizResult: cleanQuizResult,
    };
  }

  if (rejectedUnsafeUrls > 0) {
    warnings.push(
      `Blocked ${rejectedUnsafeUrls} invalid or unsafe URL(s) (only http/https links are allowed).`
    );
  }
  if (rejectedOverCap > 0) {
    warnings.push(
      `Trimmed ${rejectedOverCap} proof link(s) exceeding the trust guardrail of ${MAX_NODES_PER_REPO} skills per repository.`
    );
  }

  return {
    profile: {
      displayName: clampString(obj.displayName, 80, fallback.displayName),
      githubUsername: sanitizeGithubUsername(obj.githubUsername),
      headline: clampString(obj.headline, 140, fallback.headline),
      bio: clampString(obj.bio, 500, fallback.bio),
      onboardingDismissed:
        typeof obj.onboardingDismissed === 'boolean'
          ? obj.onboardingDismissed
          : fallback.onboardingDismissed,
      skills: cleanSkills,
    },
    warnings,
    rejectedUnsafeUrls,
    rejectedOverCap,
  };
}
