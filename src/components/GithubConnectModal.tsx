import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Filter,
  KeyRound,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { getDomainColor } from '../data/domains';
import type { ProofItem, UserProfile } from '../types/skill';
import type { AtlasGraph } from '../utils/atlasLayout';
import {
  scanGithubAccount,
  type RepoQualityGrade,
  type ScannedGithubRepo,
} from '../utils/githubScanner';
import { safeExternalHref } from '../utils/profileSanitizer';
import { MAX_NODES_PER_REPO, validateRepoLink } from '../utils/repoTrust';
import { GitHubIcon } from './GitHubIcon';

export interface BatchRepoLinkEntry {
  nodeId: string;
  proof: Omit<ProofItem, 'id' | 'addedAt'>;
}

interface GithubConnectModalProps {
  graph: AtlasGraph;
  profile: UserProfile;
  isFirstLaunch: boolean;
  onClose: () => void;
  onDismissOnboarding: () => void;
  onApplySync: (username: string, entries: BatchRepoLinkEntry[], sessionToken?: string) => void;
}

const GRADE_STYLE: Record<RepoQualityGrade, { label: string; color: string; bg: string }> = {
  solid: { label: 'High Signal', color: '#34d399', bg: 'rgba(52, 211, 153, 0.14)' },
  light: { label: 'Light Project', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)' },
  'low-signal': { label: 'Low-Signal / Toy', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.14)' },
};

export const GithubConnectModal: React.FC<GithubConnectModalProps> = ({
  graph,
  profile,
  isFirstLaunch,
  onClose,
  onDismissOnboarding,
  onApplySync,
}) => {
  const [username, setUsername] = useState(profile.githubUsername || '');
  const [showTokenInput, setShowTokenInput] = useState(false);
  const [token, setToken] = useState('');
  const [scanning, setScanning] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [rateLimitNote, setRateLimitNote] = useState<string | undefined>(undefined);

  const [results, setResults] = useState<ScannedGithubRepo[] | null>(null);
  const [selectedRepoIds, setSelectedRepoIds] = useState<Set<number>>(new Set());
  const [repoSkillPicks, setRepoSkillPicks] = useState<Record<number, string[]>>({});
  const [showFilteredOut, setShowFilteredOut] = useState(false);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = username.trim().replace(/^@+/, '');
    if (!cleaned) {
      setError('Enter your GitHub username to scan your repositories.');
      return;
    }

    setScanning(true);
    setError(null);
    setRateLimitNote(undefined);
    setProgressMsg(`Connecting to GitHub for @${cleaned}...`);

    try {
      const res = await scanGithubAccount(cleaned, graph, {
        token: token.trim() || undefined,
        deepInspect: true,
        onProgress: setProgressMsg,
      });

      setResults(res.repos);
      setRateLimitNote(res.rateLimitNote);

      // Auto-select substantial (solid & light) non-fork repos; exclude low-signal/toy/fork repos by default
      const initialSelected = new Set<number>();
      const initialPicks: Record<number, string[]> = {};
      for (const item of res.repos) {
        initialPicks[item.repo.id] = [...item.suggestedSkillIds].slice(0, MAX_NODES_PER_REPO);
        if (item.quality.grade === 'solid' || (item.quality.grade === 'light' && !item.repo.fork)) {
          initialSelected.add(item.repo.id);
        }
      }
      setSelectedRepoIds(initialSelected);
      setRepoSkillPicks(initialPicks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not scan GitHub repositories.');
    } finally {
      setScanning(false);
      setProgressMsg('');
    }
  };

  const { qualityRepos, filteredRepos } = useMemo(() => {
    if (!results) return { qualityRepos: [], filteredRepos: [] };
    return {
      qualityRepos: results.filter((r) => r.quality.grade !== 'low-signal'),
      filteredRepos: results.filter((r) => r.quality.grade === 'low-signal'),
    };
  }, [results]);

  const toggleRepo = (repoId: number) => {
    setSelectedRepoIds((prev) => {
      const next = new Set(prev);
      if (next.has(repoId)) next.delete(repoId);
      else next.add(repoId);
      return next;
    });
  };

  const toggleRepoSkill = (repoId: number, skillId: string) => {
    setRepoSkillPicks((prev) => {
      const current = prev[repoId] ?? [];
      if (current.includes(skillId)) {
        return { ...prev, [repoId]: current.filter((id) => id !== skillId) };
      }
      if (current.length >= MAX_NODES_PER_REPO) return prev;
      return { ...prev, [repoId]: [...current, skillId] };
    });
  };

  const totalSelectedLinks = useMemo(() => {
    if (!results) return 0;
    let count = 0;
    for (const item of results) {
      if (!selectedRepoIds.has(item.repo.id)) continue;
      count += (repoSkillPicks[item.repo.id] ?? []).length;
    }
    return count;
  }, [results, selectedRepoIds, repoSkillPicks]);

  const handleConfirmSync = () => {
    const cleaned = username.trim().replace(/^@+/, '');
    if (!results) return;

    const entries: BatchRepoLinkEntry[] = [];
    const now = new Date().toISOString().slice(0, 10);

    for (const item of results) {
      if (!selectedRepoIds.has(item.repo.id)) continue;
      const picks = (repoSkillPicks[item.repo.id] ?? []).slice(0, MAX_NODES_PER_REPO);

      for (const skillId of picks) {
        const check = validateRepoLink(item.repo.html_url, skillId, profile);
        if (!check.allowed) continue;

        const tags = Array.from(
          new Set(
            [item.repo.language, ...(item.repo.topics ?? []).slice(0, 3)].filter(
              (t): t is string => Boolean(t)
            )
          )
        );

        entries.push({
          nodeId: skillId,
          proof: {
            title: item.repo.name,
            url: item.repo.html_url,
            type: 'github-repo',
            summary:
              item.repo.description?.trim() ||
              `Auto-mapped from GitHub (${item.matchReasons.join(', ')}).`,
            tags,
            verification: {
              status: 'verified',
              canonicalRepo: item.repo.full_name,
              language: item.repo.language,
              stars: item.repo.stargazers_count,
              isPublic: !item.repo.private,
              ownerMatch: true,
              pushedAt: item.repo.pushed_at?.slice(0, 10),
              checkedAt: now,
            },
          },
        });
      }
    }

    onApplySync(cleaned, entries, token.trim() || undefined);
  };

  const renderRepoRow = (item: ScannedGithubRepo) => {
    const isChecked = selectedRepoIds.has(item.repo.id);
    const picks = repoSkillPicks[item.repo.id] ?? [];
    const gradeMeta = GRADE_STYLE[item.quality.grade];

    return (
      <div
        key={item.repo.id}
        className={`scan-repo-card ${isChecked ? 'is-selected' : ''} ${
          item.quality.grade === 'low-signal' ? 'is-low-signal' : ''
        }`}
      >
        <div className="scan-repo-top">
          <button
            type="button"
            className="scan-check-row"
            onClick={() => toggleRepo(item.repo.id)}
          >
            <span className={`check-box ${isChecked ? 'is-checked' : ''}`}>
              {isChecked && <Check size={10} strokeWidth={3} />}
            </span>
            <span style={{ fontWeight: 600, fontSize: 13, color: '#f8fafc' }}>
              {item.repo.name}
            </span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              className="diff-badge"
              style={{ color: gradeMeta.color, background: gradeMeta.bg }}
              title={`Code substance score: ${item.quality.score}/100`}
            >
              {gradeMeta.label} · {item.quality.score}
            </span>
            <a
              href={safeExternalHref(item.repo.html_url)}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-mini-btn"
              title="Open repository on GitHub"
            >
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        {item.repo.description && (
          <p className="scan-repo-desc">{item.repo.description}</p>
        )}

        {/* Quality Highlights or Low-Signal Filler Flags */}
        <div className="proof-trust-strip" style={{ marginTop: 6, marginBottom: 6 }}>
          {item.repo.language && <span className="tag-chip">{item.repo.language}</span>}
          <span className="tag-chip">{item.repo.size} KB</span>
          {item.repo.private && (
            <span className="trust-pill is-quota">Private</span>
          )}
          {item.quality.highlights.slice(0, 3).map((h) => (
            <span key={h} className="trust-pill is-verified">
              {h}
            </span>
          ))}
          {item.quality.flags.map((flag) => (
            <span key={flag} className="trust-pill is-capped">
              <AlertTriangle size={10} />
              {flag}
            </span>
          ))}
        </div>

        {/* Matched Atlas Skill Chips (clickable to toggle, capped at 3) */}
        <div className="scan-skill-row">
          <span style={{ fontSize: 10.5, color: '#94a3b8' }}>
            Mapped skills ({picks.length}/{MAX_NODES_PER_REPO}):
          </span>
          <div className="conn-chips">
            {item.suggestedSkillIds.map((sid) => {
              const skill = graph.nodeMap[sid];
              if (!skill) return null;
              const picked = picks.includes(sid);
              return (
                <button
                  key={sid}
                  type="button"
                  className={`conn-chip ${picked && isChecked ? 'tool-sat-chip is-proven' : ''}`}
                  style={{ padding: '3px 8px', fontSize: 11, opacity: picked ? 1 : 0.48 }}
                  onClick={() => toggleRepoSkill(item.repo.id, sid)}
                >
                  <span
                    className="search-dot"
                    style={{ background: getDomainColor(skill.domainId) }}
                  />
                  <span>{skill.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className="modal-backdrop"
      onClick={() => {
        if (isFirstLaunch) onDismissOnboarding();
        else onClose();
      }}
    >
      <div
        className="modal-card"
        style={{ maxWidth: 720 }}
        role="dialog"
        aria-modal="true"
        aria-label="Connect GitHub & Auto-Map Skills"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="brand-orb" style={{ width: 24, height: 24 }} />
            <div>
              <h2 className="modal-title">
                {isFirstLaunch ? 'WELCOME TO YOUR CS ATLAS' : 'CONNECT GITHUB & AUTO-SCAN'}
              </h2>
              <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 2 }}>
                Local-first personal map · Link your GitHub to auto-detect skills & filter out empty/toy repos
              </p>
            </div>
          </div>
          <button
            type="button"
            id="close-github-connect-btn"
            className="icon-mini-btn"
            aria-label="Close"
            onClick={() => {
              if (isFirstLaunch) onDismissOnboarding();
              else onClose();
            }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Step 1: Username & Optional Private-Repo Token Form */}
          <form onSubmit={handleScan} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="trust-rule-note">
              <ShieldCheck size={14} color="#34d399" />
              <span>
                Everything stays <strong>100% local on your device</strong>. Scanning filters out
                empty repos, forks, and throwaway snippets (max{' '}
                <strong>{MAX_NODES_PER_REPO} skills/repo</strong>) and{' '}
                <strong>pre-validates</strong> matched nodes — pass a quick ≤10-question project &amp;
                skill quiz to officially acquire each node.
              </span>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <input
                  id="github-connect-username"
                  type="text"
                  className="field-input"
                  placeholder="Your GitHub username (e.g. octocat)"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  autoFocus
                />
              </div>
              <button
                type="submit"
                id="scan-github-btn"
                className="btn-primary"
                disabled={scanning}
              >
                {scanning ? (
                  <Loader2 size={14} className="spin" />
                ) : results ? (
                  <RefreshCw size={14} />
                ) : (
                  <GitHubIcon size={14} color="#090d19" />
                )}
                <span>{scanning ? 'Scanning...' : results ? 'Re-Scan' : 'Scan My GitHub'}</span>
              </button>
            </div>

            <div>
              <button
                type="button"
                className="contribute-link"
                onClick={() => setShowTokenInput((v) => !v)}
              >
                <KeyRound size={12} />
                <span>
                  {showTokenInput
                    ? 'Hide private-repo access token'
                    : 'Optional: include private repos with a read-only GitHub token'}
                </span>
              </button>
              {showTokenInput && (
                <div style={{ marginTop: 8 }}>
                  <input
                    type="password"
                    className="field-input"
                    placeholder="github_pat_... (kept in memory only, never saved to disk)"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                  />
                </div>
              )}
            </div>
          </form>

          {progressMsg && (
            <div className="verify-banner is-ok">
              <Loader2 size={13} className="spin" />
              <span>{progressMsg}</span>
            </div>
          )}

          {error && (
            <div className="form-error-box" role="alert">
              <AlertTriangle size={14} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          {rateLimitNote && (
            <div className="verify-banner is-warn">
              <AlertTriangle size={13} />
              <span>{rateLimitNote}</span>
            </div>
          )}

          {/* Step 2: Scan Results with Smart Quality Filter */}
          {results && (
            <>
              <div className="scan-summary-bar">
                <span>
                  Found <strong>{results.length}</strong> repositories:{' '}
                  <strong style={{ color: '#34d399' }}>{qualityRepos.length} substantial</strong>
                  {' · '}
                  <strong style={{ color: '#fbbf24' }}>
                    {filteredRepos.length} low-signal / toy / fork filtered out
                  </strong>
                </span>
              </div>

              {qualityRepos.length === 0 ? (
                <div className="empty-proofs">
                  No substantial original repositories matched automatically. You can still inspect
                  the filtered-out list below or link projects manually on any node.
                </div>
              ) : (
                <div className="proof-list">{qualityRepos.map(renderRepoRow)}</div>
              )}

              {/* Collapsible Filtered-Out Low-Signal / Filler Repos */}
              {filteredRepos.length > 0 && (
                <div>
                  <button
                    type="button"
                    id="toggle-filtered-repos-btn"
                    className="filtered-toggle-btn"
                    onClick={() => setShowFilteredOut((v) => !v)}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                      <Filter size={13} color="#fbbf24" />
                      <span>
                        Filtered Out — Low-Signal, Empty, Toy or Fork Repos ({filteredRepos.length})
                      </span>
                    </span>
                    {showFilteredOut ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                  </button>
                  {showFilteredOut && (
                    <div className="proof-list" style={{ marginTop: 8 }}>
                      {filteredRepos.map(renderRepoRow)}
                    </div>
                  )}
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  paddingTop: 10,
                  borderTop: '1px solid rgba(148,163,184,0.14)',
                }}
              >
                <span style={{ fontSize: 12, color: '#94a3b8' }}>
                  <strong>{selectedRepoIds.size}</strong> repo{selectedRepoIds.size === 1 ? '' : 's'} →{' '}
                  <strong style={{ color: '#c084fc' }}>{totalSelectedLinks}</strong> pre-validated skill
                  {totalSelectedLinks === 1 ? '' : 's'}
                </span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      if (isFirstLaunch) onDismissOnboarding();
                      else onClose();
                    }}
                  >
                    Skip
                  </button>
                  <button
                    type="button"
                    id="apply-github-sync-btn"
                    className="btn-primary"
                    disabled={selectedRepoIds.size === 0 || totalSelectedLinks === 0}
                    onClick={handleConfirmSync}
                  >
                    <Sparkles size={14} />
                    Pre-Validate in Atlas
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Clean Empty-State Footer on First Launch before scanning */}
          {!results && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                paddingTop: 12,
                borderTop: '1px solid rgba(148,163,184,0.14)',
              }}
            >
              <span style={{ fontSize: 11.5, color: '#64748b' }}>
                No account linked yet. You can connect or re-scan anytime from the top bar.
              </span>
              <button
                type="button"
                id="skip-onboarding-btn"
                className="btn-secondary"
                onClick={() => {
                  if (isFirstLaunch) onDismissOnboarding();
                  else onClose();
                }}
              >
                Explore Empty Atlas First
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
