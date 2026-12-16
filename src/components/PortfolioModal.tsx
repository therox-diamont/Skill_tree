import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  FolderSearch,
  Loader2,
  Monitor,
  Plus,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { DOMAINS, getDomainColor } from '../data/domains';
import type { ProofItem, SkillNode, UserProfile } from '../types/skill';
import type { AtlasGraph } from '../utils/atlasLayout';
import {
  getDefaultScanDirectory,
  isTauriRuntime,
  scanLocalRepositories,
  type ScannedLocalRepo,
} from '../utils/desktopBridge';
import { MAX_NODES_PER_REPO, getRepoAllocation, validateRepoLink } from '../utils/repoTrust';
import { safeExternalHref, sanitizeUserProfile } from '../utils/profileSanitizer';
import { exportProfileJson } from '../utils/storage';
import { GitHubIcon } from './GitHubIcon';

interface PortfolioModalProps {
  graph: AtlasGraph;
  profile: UserProfile;
  mode: 'edit' | 'recruiter';
  onClose: () => void;
  onUpdateProfileMeta: (
    patch: Partial<Pick<UserProfile, 'displayName' | 'githubUsername' | 'headline' | 'bio'>>
  ) => void;
  onImportProfile: (profile: UserProfile) => void;
  onAddProof: (nodeId: string, proof: Omit<ProofItem, 'id' | 'addedAt'>) => void;
  onLoadDemo: () => void;
  onResetBlank: () => void;
  onJumpToNode: (nodeId: string) => void;
  onJumpToDomain: (angleDeg: number) => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({
  graph,
  profile,
  mode,
  onClose,
  onUpdateProfileMeta,
  onImportProfile,
  onAddProof,
  onLoadDemo,
  onResetBlank,
  onJumpToNode,
  onJumpToDomain,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'desktop' | 'profile'>('overview');
  const [importError, setImportError] = useState<string | null>(null);
  const [importNotices, setImportNotices] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isDesktop = isTauriRuntime();
  const [scanPath, setScanPath] = useState('~/Projects');
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);
  const [scannedRepos, setScannedRepos] = useState<ScannedLocalRepo[]>([]);

  useEffect(() => {
    if (isDesktop) {
      getDefaultScanDirectory()
        .then((dir) => setScanPath(dir))
        .catch(() => {});
    }
  }, [isDesktop]);

  const allProofEntries = useMemo(() => {
    const entries: Array<{ node: SkillNode; proof: ProofItem }> = [];
    for (const node of graph.nodes) {
      const proofs = profile.skills[node.id]?.proofs ?? [];
      for (const proof of proofs) {
        entries.push({ node, proof });
      }
    }
    return entries;
  }, [graph.nodes, profile.skills]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setImportError('Profile file is too large (max 2 MB).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as unknown;
        const result = sanitizeUserProfile(parsed, profile);
        onImportProfile(result.profile);
        setImportError(null);
        setImportNotices(
          result.warnings.length > 0
            ? result.warnings
            : ['Profile imported and verified cleanly.']
        );
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Failed to parse JSON.');
        setImportNotices([]);
      }
    };
    reader.readAsText(file);
  };

  const handleRunLocalScan = async () => {
    setScanning(true);
    setScanError(null);
    try {
      const repos = await scanLocalRepositories(scanPath);
      setScannedRepos(repos);
    } catch (err) {
      setScanError(err instanceof Error ? err.message : 'Failed to scan local folder.');
    } finally {
      setScanning(false);
    }
  };

  const handleQuickLinkScanned = (repo: ScannedLocalRepo, skillId: string) => {
    if (!repo.githubUrl) return;
    const check = validateRepoLink(repo.githubUrl, skillId, profile);
    if (!check.allowed) {
      setScanError(check.message ?? 'Cannot link this repository.');
      return;
    }
    setScanError(null);
    onAddProof(skillId, {
      title: repo.name,
      url: repo.githubUrl,
      type: 'github-repo',
      summary: `Scanned locally (${repo.detectedStack.join(', ') || 'Git repository'}) and linked from CS Atlas Desktop.`,
      tags: repo.detectedStack.slice(0, 4),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-label="Portfolio and Proofs"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 className="modal-title">{profile.displayName} — PERSONAL CS PROGRESS</h2>
            <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 3 }}>
              {profile.headline} · Stored locally in your session
              {profile.githubUsername && (
                <>
                  {' · '}
                  <a
                    href={`https://github.com/${profile.githubUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#38bdf8' }}
                  >
                    @{profile.githubUsername}
                  </a>
                </>
              )}
            </p>
          </div>
          <button type="button" className="icon-mini-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 16,
            padding: '10px 20px 0',
            borderBottom: '1px solid rgba(148,163,184,0.14)',
          }}
        >
          <button
            type="button"
            className={`minimap-tab ${activeTab === 'overview' ? 'is-active' : ''}`}
            style={{ paddingBottom: 10 }}
            onClick={() => setActiveTab('overview')}
          >
            Domain Mastery & Proofs ({allProofEntries.length})
          </button>
          <button
            type="button"
            className={`minimap-tab ${activeTab === 'desktop' ? 'is-active' : ''}`}
            style={{ paddingBottom: 10 }}
            onClick={() => setActiveTab('desktop')}
          >
            Desktop Repo Scanner
          </button>
          <button
            type="button"
            className={`minimap-tab ${activeTab === 'profile' ? 'is-active' : ''}`}
            style={{ paddingBottom: 10 }}
            onClick={() => setActiveTab('profile')}
          >
            Profile & JSON Sync
          </button>
        </div>

        <div className="modal-body">
          {activeTab === 'overview' && (
            <>
              <p className="inspector-desc">{profile.bio}</p>

              <div>
                <div className="inspector-section-label">
                  <span>Progress Across All 9 CS Domains</span>
                </div>
                <div className="domain-progress-grid">
                  {DOMAINS.map((d) => {
                    const domainNodes = graph.nodes.filter((n) => n.domainId === d.id);
                    const proven = domainNodes.filter(
                      (n) => profile.skills[n.id]?.status === 'proven'
                    ).length;
                    const pct = Math.round((proven / domainNodes.length) * 100);
                    return (
                      <button
                        key={d.id}
                        type="button"
                        className="domain-stat-card"
                        onClick={() => {
                          onJumpToDomain(d.angleDeg);
                          onClose();
                        }}
                      >
                        <div className="domain-stat-top">
                          <span style={{ color: d.color }}>{d.shortName}</span>
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: 11,
                              color: '#94a3b8',
                            }}
                          >
                            {proven}/{domainNodes.length}
                          </span>
                        </div>
                        <div className="domain-stat-bar">
                          <div
                            className="domain-stat-fill"
                            style={{ width: `${pct}%`, background: d.color }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="inspector-section-label">
                  <span>Verified GitHub Proofs Index</span>
                </div>
                {allProofEntries.length === 0 ? (
                  <div className="empty-proofs">
                    No GitHub proofs attached yet. Click any node in Builder mode to link your
                    repositories and showcase your work.
                  </div>
                ) : (
                  <div className="proof-list">
                    {allProofEntries.map(({ node, proof }) => {
                      const alloc = getRepoAllocation(proof.url, profile);
                      return (
                        <div key={`${node.id}-${proof.id}`} className="proof-card">
                          <div className="proof-card-top">
                            <a
                              href={safeExternalHref(proof.url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="proof-card-link"
                            >
                              <GitHubIcon size={14} color="#38bdf8" />
                              <span>{proof.title}</span>
                              <ExternalLink size={11} color="#64748b" />
                            </a>
                            <button
                              type="button"
                              className="conn-chip"
                              style={{ padding: '2px 8px', fontSize: 10.5 }}
                              onClick={() => {
                                onJumpToNode(node.id);
                                onClose();
                              }}
                            >
                              <span
                                className="search-dot"
                                style={{ background: getDomainColor(node.domainId) }}
                              />
                              {node.shortName}
                            </button>
                          </div>
                          <div className="proof-trust-strip" style={{ marginTop: 4 }}>
                            {proof.verification?.status === 'verified' && (
                              <span className="trust-pill is-verified">Verified on GitHub</span>
                            )}
                            <span
                              className={`trust-pill ${alloc.isAtLimit ? 'is-capped' : 'is-quota'}`}
                            >
                              {alloc.count}/{MAX_NODES_PER_REPO} skills
                            </span>
                          </div>
                          <p className="proof-summary">{proof.summary}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'desktop' && (
            <>
              <div className="trust-rule-note">
                <Monitor size={14} color="#38bdf8" />
                <span>
                  {isDesktop
                    ? 'Running inside CS Atlas Desktop (Tauri v2). Scan a local folder to auto-detect GitHub repos & stack.'
                    : 'This native Rust feature unlocks inside the dedicated CS Atlas Desktop App (macOS, Windows, Linux).'}
                </span>
              </div>

              {isDesktop ? (
                <>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      className="field-input"
                      value={scanPath}
                      onChange={(e) => setScanPath(e.target.value)}
                      placeholder="/Users/you/Projects"
                    />
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={scanning}
                      onClick={() => void handleRunLocalScan()}
                    >
                      {scanning ? (
                        <Loader2 size={14} className="spin" />
                      ) : (
                        <FolderSearch size={14} />
                      )}
                      Scan Folder
                    </button>
                  </div>

                  {scanError && <div className="form-error-box">{scanError}</div>}

                  {scannedRepos.length > 0 && (
                    <div className="proof-list">
                      {scannedRepos.map((repo) => {
                        const alloc = repo.githubUrl
                          ? getRepoAllocation(repo.githubUrl, profile)
                          : null;
                        return (
                          <div key={repo.path} className="proof-card">
                            <div className="proof-card-top">
                              <strong style={{ fontSize: 13 }}>{repo.name}</strong>
                              {alloc && (
                                <span
                                  className={`trust-pill ${alloc.isAtLimit ? 'is-capped' : 'is-quota'}`}
                                >
                                  {alloc.count}/{MAX_NODES_PER_REPO} skills
                                </span>
                              )}
                            </div>
                            <span className="proof-slug">
                              {repo.githubUrl ?? 'No GitHub origin remote detected'}
                            </span>
                            <div className="proof-tags" style={{ marginBottom: 8 }}>
                              {repo.detectedStack.map((st) => (
                                <span key={st} className="tag-chip">
                                  {st}
                                </span>
                              ))}
                            </div>
                            {repo.githubUrl && mode === 'edit' && (
                              <div className="conn-chips">
                                {repo.suggestedSkillIds.map((sid) => {
                                  const skill = graph.nodeMap[sid];
                                  if (!skill) return null;
                                  const alreadyLinked = alloc?.nodeIds.includes(sid);
                                  return (
                                    <button
                                      key={sid}
                                      type="button"
                                      disabled={Boolean(alreadyLinked || alloc?.isAtLimit)}
                                      className="conn-chip"
                                      onClick={() => handleQuickLinkScanned(repo, sid)}
                                    >
                                      <Plus size={11} />
                                      <span>
                                        {alreadyLinked
                                          ? `Linked: ${skill.shortName}`
                                          : `Link to ${skill.shortName}`}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              ) : (
                <div className="proof-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: '#f8fafc' }}>
                    Run CS Atlas as a Native Desktop App (Tauri v2)
                  </div>
                  <p className="proof-summary" style={{ marginBottom: 0 }}>
                    The dedicated desktop app bundles the exact same 675-node Atlas into a lightweight
                    native binary (~10 MB) and adds a Rust-powered local Git scanner that discovers your
                    repositories, extracts GitHub remotes, and suggests matching skill nodes while
                    enforcing the 3-skills-per-repo guardrail.
                  </p>
                  <div
                    style={{
                      padding: '9px 11px',
                      borderRadius: 8,
                      background: 'rgba(6,10,21,0.85)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11.5,
                      color: '#bae6fd',
                    }}
                  >
                    npm run desktop:dev &nbsp;&nbsp;# launch native desktop window
                    <br />
                    npm run desktop:build # build .dmg / .msi / .AppImage
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === 'profile' && (
            <>
              <div className="form-grid-2">
                <div>
                  <label className="field-label" htmlFor="profile-name">
                    Display Name
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    disabled={mode === 'recruiter'}
                    className="field-input"
                    value={profile.displayName}
                    onChange={(e) => onUpdateProfileMeta({ displayName: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label" htmlFor="profile-gh">
                    GitHub Username
                  </label>
                  <input
                    id="profile-gh"
                    type="text"
                    disabled={mode === 'recruiter'}
                    className="field-input"
                    placeholder="therox-diamont"
                    value={profile.githubUsername}
                    onChange={(e) => onUpdateProfileMeta({ githubUsername: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="profile-headline">
                  Headline
                </label>
                <input
                  id="profile-headline"
                  type="text"
                  disabled={mode === 'recruiter'}
                  className="field-input"
                  value={profile.headline}
                  onChange={(e) => onUpdateProfileMeta({ headline: e.target.value })}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="profile-bio">
                  Bio (Shown to Recruiters)
                </label>
                <textarea
                  id="profile-bio"
                  disabled={mode === 'recruiter'}
                  className="field-textarea"
                  value={profile.bio}
                  onChange={(e) => onUpdateProfileMeta({ bio: e.target.value })}
                />
              </div>

              <div>
                <div className="inspector-section-label">
                  <span>Backup, Export & Starter Presets</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => exportProfileJson(profile)}
                  >
                    <Download size={14} />
                    Export Profile JSON
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={14} />
                    Import JSON
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                  />
                  <button type="button" className="btn-secondary" onClick={onLoadDemo}>
                    <Sparkles size={14} color="#facc15" />
                    Load Demo Showcase
                  </button>
                  <button type="button" className="btn-secondary" onClick={onResetBlank}>
                    <RotateCcw size={14} />
                    Start Blank Slate
                  </button>
                </div>
                {importError && (
                  <p style={{ color: '#fb7185', fontSize: 12, marginTop: 8 }}>{importError}</p>
                )}
                {importNotices.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 8 }}>
                    {importNotices.map((msg, i) => (
                      <div key={i} className="verify-banner is-ok">
                        <span>{msg}</span>
                      </div>
                    ))}
                  </div>
                )}
                <p style={{ fontSize: 11.5, color: '#64748b', marginTop: 10, lineHeight: 1.5 }}>
                  Changes save automatically to local storage. Export your JSON anytime to
                  version-control your skill tree progress in GitHub or share it with recruiters.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
