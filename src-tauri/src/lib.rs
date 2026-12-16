use serde::Serialize;
use std::collections::BTreeSet;
use std::fs::{self, File};
use std::io::Write;
use std::path::{Path, PathBuf};
use tauri::Manager;

const MAX_PROFILE_BYTES: usize = 2 * 1024 * 1024; // 2 MB hard safety ceiling
const PROFILE_FILENAME: &str = "cs-atlas-profile.json";
const PROFILE_TMP_FILENAME: &str = "cs-atlas-profile.json.tmp";
const PROFILE_BAK_FILENAME: &str = "cs-atlas-profile.json.bak";

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ScannedLocalRepo {
    pub name: String,
    pub path: String,
    pub github_url: Option<String>,
    pub detected_stack: Vec<String>,
    pub suggested_skill_ids: Vec<String>,
}

/// Normalizes SSH or HTTPS GitHub remotes into a clean public https://github.com/owner/repo URL.
fn parse_github_remote(git_config: &str) -> Option<String> {
    let mut in_origin = false;
    for raw_line in git_config.lines() {
        let line = raw_line.trim();
        if line.starts_with('[') {
            in_origin = line.eq_ignore_ascii_case("[remote \"origin\"]");
            continue;
        }
        if !in_origin {
            continue;
        }
        if let Some(rest) = line.strip_prefix("url") {
            let val = rest.trim_start().strip_prefix('=')?.trim();
            if let Some(ssh) = val.strip_prefix("git@github.com:") {
                let clean = ssh.trim_end_matches(".git").trim_end_matches('/');
                let mut parts = clean.split('/').filter(|p| !p.is_empty());
                if let (Some(owner), Some(repo)) = (parts.next(), parts.next()) {
                    if is_safe_slug(owner) && is_safe_slug(repo) {
                        return Some(format!("https://github.com/{owner}/{repo}"));
                    }
                }
            }
            if val.starts_with("https://github.com/") || val.starts_with("http://github.com/") {
                let after = val.split("github.com/").nth(1)?;
                let clean = after.trim_end_matches(".git").trim_end_matches('/');
                let mut parts = clean.split('/').filter(|p| !p.is_empty());
                if let (Some(owner), Some(repo)) = (parts.next(), parts.next()) {
                    if is_safe_slug(owner) && is_safe_slug(repo) {
                        return Some(format!("https://github.com/{owner}/{repo}"));
                    }
                }
            }
        }
    }
    None
}

fn is_safe_slug(s: &str) -> bool {
    !s.is_empty()
        && s.len() <= 100
        && s.chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.'))
        && !s.contains("..")
}

/// Blocks scanning filesystem roots or sensitive OS system directories.
fn is_blocked_system_dir(path: &Path) -> bool {
    if path.parent().is_none() {
        return true; // Root directory (/ or C:\)
    }
    let normalized = path.to_string_lossy().to_lowercase();
    let blocked_prefixes = [
        "/etc",
        "/proc",
        "/sys",
        "/dev",
        "/boot",
        "/sbin",
        "/usr/sbin",
        "c:\\windows",
        "c:\\program files",
    ];
    blocked_prefixes
        .iter()
        .any(|prefix| normalized == *prefix || normalized.starts_with(&format!("{prefix}/")) || normalized.starts_with(&format!("{prefix}\\")))
}

/// Inspects top-level project files to infer real CS Atlas skills and tools used in a repository.
fn detect_stack_and_skills(repo_dir: &Path) -> (Vec<String>, Vec<String>) {
    let mut stack = BTreeSet::new();
    let mut skills = BTreeSet::new();

    let exists = |name: &str| repo_dir.join(name).exists();

    if exists("Cargo.toml") {
        stack.insert("Rust".to_string());
        skills.insert("sys-c-cpp-rust".to_string());
    }
    if exists("package.json") {
        stack.insert("JavaScript/Node".to_string());
        skills.insert("web-js-ts".to_string());
        if let Ok(pkg) = fs::read_to_string(repo_dir.join("package.json")) {
            let lower = pkg.to_lowercase();
            if lower.contains("\"typescript\"") {
                stack.insert("TypeScript".to_string());
                skills.insert("web-js-ts".to_string());
            }
            if lower.contains("\"react\"") || lower.contains("\"vue\"") || lower.contains("\"svelte\"") {
                stack.insert("Frontend UI".to_string());
                skills.insert("web-component-model".to_string());
            }
            if lower.contains("\"playwright\"") || lower.contains("\"vitest\"") {
                stack.insert("Testing".to_string());
                skills.insert("eng-testing-pyramid".to_string());
            }
        }
    }
    if exists("pyproject.toml") || exists("requirements.txt") {
        stack.insert("Python".to_string());
        skills.insert("ai-gateway".to_string());
    }
    if exists("go.mod") {
        stack.insert("Go".to_string());
        skills.insert("cloud-gateway".to_string());
    }
    if exists("Dockerfile") || exists("docker-compose.yml") || exists("compose.yaml") {
        stack.insert("Docker".to_string());
        skills.insert("cloud-containers-ci".to_string());
    }
    if exists("CMakeLists.txt") || exists("Makefile") {
        stack.insert("C/C++ / Make".to_string());
        skills.insert("sys-gateway".to_string());
    }
    if exists(".github/workflows") {
        stack.insert("GitHub Actions".to_string());
        skills.insert("eng-git-mastery".to_string());
    }
    if exists("src-tauri/tauri.conf.json") {
        stack.insert("Tauri Desktop".to_string());
        skills.insert("sys-c-cpp-rust".to_string());
    }
    if exists("terraform.tf") || exists("main.tf") {
        stack.insert("Terraform".to_string());
        skills.insert("cloud-iac".to_string());
    }

    if skills.is_empty() {
        skills.insert("cs-core".to_string());
    }

    (
        stack.into_iter().collect(),
        skills.into_iter().take(3).collect(),
    )
}

fn expand_home(input: &str) -> PathBuf {
    if let Some(stripped) = input.strip_prefix("~/") {
        if let Ok(home) = std::env::var("HOME").or_else(|_| std::env::var("USERPROFILE")) {
            return PathBuf::from(home).join(stripped);
        }
    }
    PathBuf::from(input)
}

fn scan_dir_recursive(dir: &Path, depth: usize, out: &mut Vec<ScannedLocalRepo>) {
    if depth > 2 || out.len() >= 60 || dir.is_symlink() {
        return;
    }
    let git_config_path = dir.join(".git").join("config");
    if git_config_path.is_file() && !git_config_path.is_symlink() {
        let name = dir
            .file_name()
            .and_then(|s| s.to_str())
            .unwrap_or("repository")
            .to_string();
        let github_url = fs::read_to_string(&git_config_path)
            .ok()
            .and_then(|cfg| parse_github_remote(&cfg));
        let (detected_stack, suggested_skill_ids) = detect_stack_and_skills(dir);
        out.push(ScannedLocalRepo {
            name,
            path: dir.to_string_lossy().to_string(),
            github_url,
            detected_stack,
            suggested_skill_ids,
        });
        return;
    }

    let Ok(entries) = fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        let path = entry.path();
        if path.is_symlink() || !path.is_dir() {
            continue;
        }
        let Some(fname) = path.file_name().and_then(|s| s.to_str()) else {
            continue;
        };
        if fname.starts_with('.')
            || matches!(
                fname,
                "node_modules" | "target" | "dist" | "build" | ".venv" | "vendor"
            )
        {
            continue;
        }
        scan_dir_recursive(&path, depth + 1, out);
    }
}

/// Crash-safe atomic persistence: validates JSON, writes to .tmp, fsyncs, rotates .bak, then atomically renames.
fn write_profile_atomic_to_dir(dir: &Path, profile_json: &str) -> Result<(), String> {
    if profile_json.len() > MAX_PROFILE_BYTES {
        return Err("Profile payload exceeds 2 MB safety limit.".to_string());
    }
    let parsed: serde_json::Value =
        serde_json::from_str(profile_json).map_err(|_| "Refused to save invalid JSON payload.".to_string())?;
    if !parsed.is_object() {
        return Err("Profile payload must be a JSON object.".to_string());
    }

    fs::create_dir_all(dir).map_err(|e| format!("Failed to create app data directory: {e}"))?;

    let tmp_path = dir.join(PROFILE_TMP_FILENAME);
    let main_path = dir.join(PROFILE_FILENAME);
    let bak_path = dir.join(PROFILE_BAK_FILENAME);

    {
        let mut tmp_file =
            File::create(&tmp_path).map_err(|e| format!("Failed to create temp file: {e}"))?;
        tmp_file
            .write_all(profile_json.as_bytes())
            .map_err(|e| format!("Failed to write profile bytes: {e}"))?;
        tmp_file
            .sync_all()
            .map_err(|e| format!("Failed to sync profile to disk: {e}"))?;
    }

    if main_path.exists() {
        let _ = fs::copy(&main_path, &bak_path);
    }

    fs::rename(&tmp_path, &main_path)
        .map_err(|e| format!("Failed to atomically commit profile: {e}"))?;
    Ok(())
}

/// Loads persisted profile JSON, falling back automatically to the rolling .bak copy if corrupted.
fn load_profile_from_dir(dir: &Path) -> Option<String> {
    for candidate in [dir.join(PROFILE_FILENAME), dir.join(PROFILE_BAK_FILENAME)] {
        if let Ok(raw) = fs::read_to_string(&candidate) {
            if raw.len() <= MAX_PROFILE_BYTES && serde_json::from_str::<serde_json::Value>(&raw).is_ok() {
                return Some(raw);
            }
        }
    }
    None
}

#[tauri::command]
fn get_default_projects_dir() -> String {
    if let Ok(home) = std::env::var("HOME").or_else(|_| std::env::var("USERPROFILE")) {
        let home_path = PathBuf::from(&home);
        for candidate in ["Projects", "projects", "dev", "code", "workspace"] {
            let p = home_path.join(candidate);
            if p.is_dir() {
                return p.to_string_lossy().to_string();
            }
        }
        return home;
    }
    ".".to_string()
}

#[tauri::command]
fn scan_local_repos(root_dir: Option<String>) -> Result<Vec<ScannedLocalRepo>, String> {
    let raw_target = root_dir
        .filter(|s| !s.trim().is_empty())
        .map(|s| expand_home(&s))
        .unwrap_or_else(|| PathBuf::from(get_default_projects_dir()));

    let canonical = fs::canonicalize(&raw_target)
        .map_err(|_| format!("Directory does not exist: {}", raw_target.to_string_lossy()))?;

    if !canonical.is_dir() {
        return Err("Target path is not a directory.".to_string());
    }
    if is_blocked_system_dir(&canonical) {
        return Err("Scanning root or protected OS system directories is blocked for security.".to_string());
    }

    let mut repos = Vec::new();
    scan_dir_recursive(&canonical, 0, &mut repos);
    repos.sort_by(|a, b| a.name.to_lowercase().cmp(&b.name.to_lowercase()));
    Ok(repos)
}

#[tauri::command]
fn save_profile_atomic(app: tauri::AppHandle, profile_json: String) -> Result<(), String> {
    let data_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to resolve OS app data dir: {e}"))?;
    write_profile_atomic_to_dir(&data_dir, &profile_json)
}

#[tauri::command]
fn load_profile_native(app: tauri::AppHandle) -> Result<Option<String>, String> {
    let data_dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("Failed to resolve OS app data dir: {e}"))?;
    Ok(load_profile_from_dir(&data_dir))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            get_default_projects_dir,
            scan_local_repos,
            save_profile_atomic,
            load_profile_native
        ])
        .run(tauri::generate_context!())
        .expect("error while running CS Atlas desktop application");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_ssh_and_https_github_remotes_and_blocks_unsafe_urls() {
        let ssh_cfg = "[remote \"origin\"]\n    url = git@github.com:therox-diamont/Skill_tree.git\n";
        assert_eq!(
            parse_github_remote(ssh_cfg).as_deref(),
            Some("https://github.com/therox-diamont/Skill_tree")
        );

        let https_cfg = "[remote \"origin\"]\n    url = https://github.com/therox-diamont/Skill_tree.git\n";
        assert_eq!(
            parse_github_remote(https_cfg).as_deref(),
            Some("https://github.com/therox-diamont/Skill_tree")
        );

        let evil_cfg = "[remote \"origin\"]\n    url = javascript:alert(1)//github.com/a/b\n";
        assert_eq!(parse_github_remote(evil_cfg), None);
    }

    #[test]
    fn blocks_sensitive_system_directories() {
        assert!(is_blocked_system_dir(Path::new("/")));
        assert!(is_blocked_system_dir(Path::new("/etc")));
        assert!(is_blocked_system_dir(Path::new("/proc/self")));
        assert!(!is_blocked_system_dir(Path::new("/home/user/Projects")));
    }

    #[test]
    fn atomic_save_rotates_backup_and_recovers_from_corruption() {
        let tmp_dir = std::env::temp_dir().join(format!("cs-atlas-test-{}", std::process::id()));
        let _ = fs::remove_dir_all(&tmp_dir);

        // Reject invalid JSON
        assert!(write_profile_atomic_to_dir(&tmp_dir, "not-valid-json").is_err());

        // Write v1 then v2 so .bak holds v1
        let v1 = r#"{"schemaVersion":1,"displayName":"V1","skills":{}}"#;
        let v2 = r#"{"schemaVersion":1,"displayName":"V2","skills":{}}"#;
        write_profile_atomic_to_dir(&tmp_dir, v1).expect("save v1");
        write_profile_atomic_to_dir(&tmp_dir, v2).expect("save v2");
        assert_eq!(load_profile_from_dir(&tmp_dir).as_deref(), Some(v2));

        // Simulate disk corruption on main profile -> auto-recovers from .bak (v1)
        fs::write(tmp_dir.join(PROFILE_FILENAME), "{corrupted").expect("corrupt main");
        assert_eq!(load_profile_from_dir(&tmp_dir).as_deref(), Some(v1));

        let _ = fs::remove_dir_all(&tmp_dir);
    }
}
