import { BLANK_PROFILE } from '../data/demoProfile';
import type { ProofType, UserProfile } from '../types/skill';
import { isTauriRuntime, saveProfileAtomicNative } from './desktopBridge';
import { PROFILE_SCHEMA_VERSION, sanitizeUserProfile } from './profileSanitizer';

const STORAGE_KEY = 'cs-skill-atlas.profile.v2';

export function loadProfile(): UserProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return BLANK_PROFILE;
    const parsed = JSON.parse(raw) as unknown;
    return sanitizeUserProfile(parsed, BLANK_PROFILE).profile;
  } catch {
    return BLANK_PROFILE;
  }
}

export function saveProfile(profile: UserProfile): void {
  const payload = JSON.stringify({
    schemaVersion: PROFILE_SCHEMA_VERSION,
    ...profile,
  });

  try {
    window.localStorage.setItem(STORAGE_KEY, payload);
  } catch {
    // Ignore quota errors in private browsing
  }

  // Mirror atomically to disk when running inside the dedicated Tauri v2 Desktop App
  if (isTauriRuntime()) {
    void saveProfileAtomicNative(payload).catch(() => {});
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
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { isGithub: false };
    }
    if (parsed.hostname.toLowerCase() !== 'github.com' && parsed.hostname.toLowerCase() !== 'www.github.com') {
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
      repo: repo.replace(/\.git$/i, ''),
      kind,
      displaySlug: `${owner}/${repo.replace(/\.git$/i, '')}`,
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
  const versioned = {
    schemaVersion: PROFILE_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    ...profile,
  };
  const blob = new Blob([JSON.stringify(versioned, null, 2)], { type: 'application/json' });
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
