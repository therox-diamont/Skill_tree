import React, { useMemo, useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { DOMAINS, getDomainColor } from '../data/domains';
import type { ProofItem, SkillNode, UserProfile } from '../types/skill';
import type { AtlasGraph } from '../utils/atlasLayout';
import { exportProfileJson } from '../utils/storage';
import { MAX_NODES_PER_REPO, getRepoAllocation } from '../utils/repoTrust';
import { GitHubIcon } from './GitHubIcon';

interface PortfolioModalProps {
  graph: AtlasGraph;
  profile: UserProfile;
  mode: 'edit' | 'recruiter';
  onClose: () => void;
  onUpdateProfileMeta: (patch: Partial<Pick<UserProfile, 'displayName' | 'githubUsername' | 'headline' | 'bio'>>) => void;
  onImportProfile: (profile: UserProfile) => void;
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
  onLoadDemo,
  onResetBlank,
  onJumpToNode,
  onJumpToDomain,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'profile'>('overview');
  const [importError, setImportError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as UserProfile;
        if (!parsed || typeof parsed !== 'object' || !parsed.skills) {
          throw new Error('Invalid skill atlas JSON format.');
        }
        onImportProfile(parsed);
        setImportError(null);
      } catch (err) {
        setImportError(err instanceof Error ? err.message : 'Failed to parse JSON.');
      }
    };
    reader.readAsText(file);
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
            <h2 className="modal-title">{profile.displayName} — CS SKILL PORTFOLIO</h2>
            <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 3 }}>
              {profile.headline}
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
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#94a3b8' }}>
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
                              href={proof.url}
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
                            <span className={`trust-pill ${alloc.isAtLimit ? 'is-capped' : 'is-quota'}`}>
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
                <p style={{ fontSize: 11.5, color: '#64748b', marginTop: 10, lineHeight: 1.5 }}>
                  Changes save automatically to your browser’s local storage. Export your JSON
                  anytime to version-control your skill tree progress in GitHub or share it with
                  recruiters.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
