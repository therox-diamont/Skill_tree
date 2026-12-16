export interface ScannedLocalRepo {
  name: string;
  path: string;
  githubUrl: string | null;
  detectedStack: string[];
  suggestedSkillIds: string[];
}

declare global {
  interface Window {
    __TAURI_INTERNALS__?: unknown;
  }
}

export function isTauriRuntime(): boolean {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
}

export async function scanLocalRepositories(rootDir?: string): Promise<ScannedLocalRepo[]> {
  if (!isTauriRuntime()) {
    throw new Error('Local repository scanning is only available in the CS Atlas Desktop App.');
  }
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<ScannedLocalRepo[]>('scan_local_repos', {
    rootDir: rootDir?.trim() ? rootDir.trim() : null,
  });
}

export async function getDefaultScanDirectory(): Promise<string> {
  if (!isTauriRuntime()) return '~/Projects';
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<string>('get_default_projects_dir');
}

/**
 * Atomically saves the serialized profile JSON to the OS app-data directory
 * (temp file + fsync + backup rotation + atomic rename) inside Tauri v2 Desktop.
 */
export async function saveProfileAtomicNative(profileJson: string): Promise<void> {
  if (!isTauriRuntime()) return;
  const { invoke } = await import('@tauri-apps/api/core');
  await invoke('save_profile_atomic', { profileJson });
}

/**
 * Loads the persisted profile JSON from the OS app-data directory (with automatic .bak fallback).
 */
export async function loadProfileNative(): Promise<string | null> {
  if (!isTauriRuntime()) return null;
  const { invoke } = await import('@tauri-apps/api/core');
  return invoke<string | null>('load_profile_native');
}
