use serde::Serialize;
use std::collections::BTreeSet;
use std::fs;
use std::path::{Path, PathBuf};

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
                if clean.contains('/') {
                    return Some(format!("https://github.com/{clean}"));
                }
            }
            if val.contains("github.com/") {
                let after = val.split("github.com/").nth(1)?;
                let clean = after.trim_end_matches(".git").trim_end_matches('/');
                let mut parts = clean.split('/').filter(|p| !p.is_empty());
                if let (Some(owner), Some(repo)) = (parts.next(), parts.next()) {
                    return Some(format!("https://github.com/{owner}/{repo}"));
                }
            }
        }
    }
    None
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
    if depth > 2 || out.len() >= 60 {
        return;
    }
    let git_config_path = dir.join(".git").join("config");
    if git_config_path.is_file() {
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
        if !path.is_dir() {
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
    let target = root_dir
        .filter(|s| !s.trim().is_empty())
        .map(|s| expand_home(&s))
        .unwrap_or_else(|| PathBuf::from(get_default_projects_dir()));

    if !target.is_dir() {
        return Err(format!(
            "Directory does not exist: {}",
            target.to_string_lossy()
        ));
    }

    let mut repos = Vec::new();
    scan_dir_recursive(&target, 0, &mut repos);
    repos.sort_by(|a, b| a.name.to_lowercase().cmp(&b.name.to_lowercase()));
    Ok(repos)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            get_default_projects_dir,
            scan_local_repos
        ])
        .run(tauri::generate_context!())
        .expect("error while running CS Atlas desktop application");
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_ssh_and_https_github_remotes() {
        let ssh_cfg = r#"
[remote "origin"]
    url = git@github.com:therox-diamont/Skill_tree.git
"#;
        assert_eq!(
            parse_github_remote(ssh_cfg).as_deref(),
            Some("https://github.com/therox-diamont/Skill_tree")
        );

        let https_cfg = r#"
[remote "origin"]
    url = https://github.com/therox-diamont/Skill_tree.git
"#;
        assert_eq!(
            parse_github_remote(https_cfg).as_deref(),
            Some("https://github.com/therox-diamont/Skill_tree")
        );
    }
}
