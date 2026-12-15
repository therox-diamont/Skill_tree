import { DEMO_PROFILE } from '../data/demoProfile';
import type { ProofType, UserProfile } from '../types/skill';

const STORAGE_KEY = 'cs-skill-atlas.profile.v1';

export function loadProfile(): UserProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEMO_PROFILE;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    if (!parsed || typeof parsed !== 'object' || !parsed.skills) {
      return DEMO_PROFILE;
    }
    return {
      displayName: typeof parsed.displayName === 'string' ? parsed.displayName : DEMO_PROFILE.displayName,
      githubUsername: typeof parsed.githubUsername === 'string' ? parsed.githubUsername : '',
      headline: typeof parsed.headline === 'string' ? parsed.headline : DEMO_PROFILE.headline,
      bio: typeof parsed.bio === 'string' ? parsed.bio : DEMO_PROFILE.bio,
      skills: parsed.skills,
    };
  } catch {
    return DEMO_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore quota errors in private browsing
  }
}

export interface ParsedGithubLink {
  isGithub: boolean;
  owner?: string;
  repo?: string;
  kind?: 'repo' | 'pr' | 'commit' | 'issue';
  displaySlug?: string;
}

export function parseGithubUrl(url: string): ParsedGithubLink {
  try {
    const parsed = new URL(url.trim());
    if (!parsed.hostname.includes('github.com')) {
      return { isGithub: false };
    }
    const parts = parsed.pathname.split('/').filter(Boolean);
    if (parts.length < 2) {
      return { isGithub: true };
    }
    const [owner, repo, sub] = parts;
    let kind: ParsedGithubLink['kind'] = 'repo';
    if (sub === 'pull') kind = 'pr';
    else if (sub === 'commit') kind = 'commit';
    else if (sub === 'issues') kind = 'issue';
    return {
      isGithub: true,
      owner,
      repo,
      kind,
      displaySlug: `${owner}/${repo}`,
    };
  } catch {
    return { isGithub: false };
  }
}

export function inferProofType(url: string): ProofType {
  const gh = parseGithubUrl(url);
  if (gh.isGithub) {
    if (gh.kind === 'pr' || gh.kind === 'commit') return 'github-pr';
    return 'github-repo';
  }
  return 'live-demo';
}

export function exportProfileJson(profile: UserProfile): void {
  const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const slug = (profile.githubUsername || profile.displayName || 'cs-atlas')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-');
  a.download = `${slug}-skill-atlas.json`;
  a.click();
  URL.revokeObjectURL(url);
}
