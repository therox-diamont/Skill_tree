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

/**
 * Invokes the native Rust `scan_local_repos` command inside the Tauri v2 Desktop App.
 * Returns null if invoked outside the dedicated desktop runtime.
 */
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
