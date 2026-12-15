import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Flame,
  GitPullRequest,
  Globe,
  Link2,
  Plus,
  Sparkles,
  Target,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import { getDomainColor, getDomainLabel } from '../data/domains';
import type {
  ChallengeDifficulty,
  ProofItem,
  ProofType,
  SkillChallenge,
  SkillNode,
  SkillStatus,
  UserProfile,
  UserSkillProgress,
} from '../types/skill';
import { getPathReadiness, type AtlasGraph } from '../utils/atlasLayout';
import { inferProofType, parseGithubUrl } from '../utils/storage';
import { GitHubIcon } from './GitHubIcon';

interface SkillInspectorProps {
  node: SkillNode;
  graph: AtlasGraph;
  profile: UserProfile;
  progress: UserSkillProgress;
  mode: 'edit' | 'recruiter';
  onClose: () => void;
  onSelectNode: (nodeId: string) => void;
  onUpdateStatus: (nodeId: string, status: SkillStatus) => void;
  onUpdateNotes: (nodeId: string, notes: string) => void;
  onAddProof: (nodeId: string, proof: Omit<ProofItem, 'id' | 'addedAt'>) => void;
  onRemoveProof: (nodeId: string, proofId: string) => void;
}

const STATUS_OPTIONS: Array<{ value: SkillStatus; label: string; color: string }> = [
  { value: 'unexplored', label: 'Unexplored', color: '#64748b' },
  { value: 'learning', label: 'Learning', color: '#fbbf24' },
  { value: 'proficient', label: 'Proficient', color: '#38bdf8' },
  { value: 'proven', label: 'Proven', color: '#34d399' },
];

const DIFFICULTY_META: Record<ChallengeDifficulty, { label: string; color: string; bg: string }> = {
  starter: { label: 'Starter', color: '#34d399', bg: 'rgba(52, 211, 153, 0.14)' },
  builder: { label: 'Builder', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)' },
  hardcore: { label: 'Hardcore', color: '#fb7185', bg: 'rgba(251, 113, 133, 0.15)' },
};

function ProofTypeIcon({ type }: { type: ProofType }) {
  switch (type) {
    case 'github-repo':
      return <GitHubIcon size={14} color="#38bdf8" />;
    case 'github-pr':
      return <GitPullRequest size={14} color="#34d399" />;
    case 'live-demo':
      return <Globe size={14} color="#fbbf24" />;
    case 'article':
      return <FileText size={14} color="#f472b6" />;
    case 'certificate':
      return <Award size={14} color="#a78bfa" />;
  }
}

export const SkillInspector: React.FC<SkillInspectorProps> = ({
  node,
  graph,
  profile,
  progress,
  mode,
  onClose,
  onSelectNode,
  onUpdateStatus,
  onUpdateNotes,
  onAddProof,
  onRemoveProof,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [proofUrl, setProofUrl] = useState('');
  const [proofTitle, setProofTitle] = useState('');
  const [proofType, setProofType] = useState<ProofType>('github-repo');
  const [proofSummary, setProofSummary] = useState('');
  const [proofTags, setProofTags] = useState('');
  const [activeChallengeId, setActiveChallengeId] = useState<string | undefined>(undefined);

  const domainColor = getDomainColor(node.domainId);
  const prereqs = (graph.parentsMap[node.id] ?? [])
    .map((id) => graph.nodeMap[id])
    .filter(Boolean);
  const unlocks = (graph.childrenMap[node.id] ?? [])
    .map((id) => graph.nodeMap[id])
    .filter(Boolean);
  const satellites = (graph.satellitesMap[node.id] ?? [])
    .map((id) => graph.nodeMap[id])
    .filter(Boolean);
  const synergies = (graph.synergyMap[node.id] ?? [])
    .map((id) => graph.nodeMap[id])
    .filter(Boolean);

  const readiness = useMemo(
    () => getPathReadiness(node.id, graph, profile),
    [node.id, graph, profile]
  );

  const handleUrlChange = (val: string) => {
    setProofUrl(val);
    const gh = parseGithubUrl(val);
    if (gh.isGithub && gh.displaySlug && !proofTitle) {
      setProofTitle(gh.displaySlug);
    }
    if (val.trim().startsWith('http')) {
      setProofType(inferProofType(val));
    }
  };

  const handleStartChallengeProof = (ch: SkillChallenge) => {
    setActiveChallengeId(ch.id);
    setProofTitle(ch.title);
    setProofSummary(`Completed "${ch.title}" (${ch.difficulty}): ${ch.prompt}`);
    setProofTags([...node.tools.slice(0, 2), ch.difficulty].filter(Boolean).join(', '));
    setProofType('github-repo');
    setShowAddForm(true);
  };

  const handleSubmitProof = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = proofUrl.trim();
    const trimmedTitle = proofTitle.trim();
    if (!trimmedUrl || !trimmedTitle) return;

    onAddProof(node.id, {
      title: trimmedTitle,
      url: trimmedUrl.startsWith('http') ? trimmedUrl : `https://${trimmedUrl}`,
      type: proofType,
      summary: proofSummary.trim() || `Demonstrates practical mastery of ${node.name}.`,
      tags: proofTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      challengeId: activeChallengeId,
    });

    setProofUrl('');
    setProofTitle('');
    setProofSummary('');
    setProofTags('');
    setActiveChallengeId(undefined);
    setShowAddForm(false);
  };

  const contributeUrl = `https://github.com/therox-diamont/Skill_tree/issues/new?title=${encodeURIComponent(
    `[Skill Suggestion] ${node.name} (${node.id})`
  )}&body=${encodeURIComponent(
    `### Skill Node\n- **ID**: \`${node.id}\`\n- **Name**: ${node.name}\n- **Domain**: ${getDomainLabel(node.domainId)}\n\n### Suggested Improvement (new tools, challenge, description, or prerequisite)\n`
  )}`;

  return (
    <aside className="inspector-drawer" id="skill-inspector-drawer" aria-label="Skill inspector">
      <div className="inspector-header">
        <div className="inspector-breadcrumb">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="domain-chip" style={{ color: domainColor }}>
              <span className="search-dot" style={{ background: domainColor }} />
              {getDomainLabel(node.domainId)}
            </span>
            <span className="tier-tag">
              {node.tier === 'satellite'
                ? node.satelliteKind === 'tool'
                  ? 'Pro Tool'
                  : 'Sub-Skill'
                : node.tier}
            </span>
          </div>
          <button
            type="button"
            id="close-inspector-btn"
            className="icon-mini-btn"
            aria-label="Close inspector"
            onClick={onClose}
          >
            <X size={16} />
          </button>
        </div>

        <h2 className="inspector-title">{node.name}</h2>
        {node.branchName && <div className="inspector-branch">{node.branchName}</div>}
      </div>

      <div className="inspector-body">
        {/* Status Selector */}
        <section>
          <div className="inspector-section-label">
            <span>Mastery Status</span>
            {mode === 'recruiter' && (
              <span style={{ color: '#94a3b8', fontWeight: 500, textTransform: 'none' }}>
                Read-only view
              </span>
            )}
          </div>
          <div className="status-grid">
            {STATUS_OPTIONS.map((opt) => {
              const active = progress.status === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={mode === 'recruiter'}
                  className={`status-option ${active ? 'is-active' : ''}`}
                  style={{ '--active-color': opt.color } as React.CSSProperties}
                  onClick={() => onUpdateStatus(node.id, opt.value)}
                >
                  <span className="status-dot" style={{ background: opt.color }} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Path Readiness / What's Missing */}
        {readiness.totalAncestors > 0 && (
          <section className="readiness-box">
            <div className="readiness-top">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: 11.5, color: '#e2e8f0' }}>
                <Target size={13} color={domainColor} />
                Path Readiness
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: readiness.pct === 100 ? '#34d399' : '#94a3b8' }}>
                {readiness.provenAncestors}/{readiness.totalAncestors} prerequisites ({readiness.pct}%)
              </span>
            </div>
            <div className="domain-stat-bar" style={{ marginTop: 6, marginBottom: readiness.nextRecommended ? 8 : 0 }}>
              <div
                className="domain-stat-fill"
                style={{ width: `${readiness.pct}%`, background: domainColor }}
              />
            </div>
            {readiness.nextRecommended ? (
              <div className="readiness-next">
                <span style={{ fontSize: 11, color: '#94a3b8' }}>Next missing:</span>
                <button
                  type="button"
                  className="conn-chip"
                  style={{ padding: '3px 8px', fontSize: 11 }}
                  onClick={() => onSelectNode(readiness.nextRecommended!.id)}
                >
                  <span
                    className="search-dot"
                    style={{ background: getDomainColor(readiness.nextRecommended.domainId) }}
                  />
                  <span>{readiness.nextRecommended.shortName}</span>
                  <ArrowRight size={10} />
                </button>
              </div>
            ) : (
              <div style={{ fontSize: 11, color: '#34d399', marginTop: 5 }}>
                All prerequisite milestones on this path are complete.
              </div>
            )}
          </section>
        )}

        {/* Description */}
        <section>
          <div className="inspector-section-label">
            <span>What This Skill Means</span>
          </div>
          <p className="inspector-desc">{node.description}</p>
        </section>

        {/* Industry Pro Tools & Orbiting Satellites */}
        {(satellites.length > 0 || node.tools.length > 0) && (
          <section>
            <div className="inspector-section-label">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Wrench size={12} color={domainColor} />
                Pro Tools & Orbiting Sub-Skills
              </span>
            </div>
            <div className="conn-chips">
              {satellites.map((sat) => {
                const satProven = profile.skills[sat.id]?.status === 'proven';
                return (
                  <button
                    key={sat.id}
                    type="button"
                    className={`conn-chip tool-sat-chip ${satProven ? 'is-proven' : ''}`}
                    onClick={() => onSelectNode(sat.id)}
                  >
                    <span
                      className={sat.satelliteKind === 'tool' ? 'diamond-dot' : 'search-dot'}
                      style={{ background: domainColor }}
                    />
                    <span>{sat.shortName}</span>
                  </button>
                );
              })}
              {satellites.length === 0 &&
                node.tools.map((tool) => (
                  <span key={tool} className="tag-chip">
                    {tool}
                  </span>
                ))}
            </div>
          </section>
        )}

        {/* Proof Challenges ("Build to Prove It" — LeetCode-style engineering challenges!) */}
        {node.challenges.length > 0 && (
          <section>
            <div className="inspector-section-label">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Flame size={13} color="#fbbf24" />
                Proof Challenges — Build to Prove It
              </span>
            </div>
            <div className="challenge-list">
              {node.challenges.map((ch) => {
                const meta = DIFFICULTY_META[ch.difficulty];
                const solved = progress.proofs.some((p) => p.challengeId === ch.id);
                return (
                  <div key={ch.id} className={`challenge-card ${solved ? 'is-solved' : ''}`}>
                    <div className="challenge-top">
                      <span
                        className="diff-badge"
                        style={{ color: meta.color, background: meta.bg }}
                      >
                        {meta.label}
                      </span>
                      <span className="challenge-hours">
                        <Clock size={10} />
                        {ch.estimatedHours}
                      </span>
                    </div>
                    <div className="challenge-title">{ch.title}</div>
                    <p className="challenge-prompt">{ch.prompt}</p>
                    <ul className="challenge-criteria">
                      {ch.criteria.map((c, idx) => (
                        <li key={idx}>{c}</li>
                      ))}
                    </ul>
                    {mode === 'edit' && (
                      <button
                        type="button"
                        className="btn-secondary challenge-cta"
                        onClick={() => handleStartChallengeProof(ch)}
                      >
                        <GitHubIcon size={12} color="#38bdf8" />
                        <span>{solved ? 'Add Another Proof' : 'Submit GitHub Proof for Challenge'}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Proof of Mastery (GitHub Projects & Evidence) */}
        <section>
          <div className="inspector-section-label">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={13} color="#facc15" />
              GitHub Proofs & Evidence ({progress.proofs.length})
            </span>
            {mode === 'edit' && !showAddForm && (
              <button
                type="button"
                id="add-proof-toggle-btn"
                className="btn-secondary"
                style={{ padding: '4px 9px', fontSize: 11 }}
                onClick={() => {
                  setActiveChallengeId(undefined);
                  setShowAddForm(true);
                }}
              >
                <Plus size={12} />
                Link Project
              </button>
            )}
          </div>

          {showAddForm && mode === 'edit' && (
            <form className="proof-form" onSubmit={handleSubmitProof} style={{ marginBottom: 10 }}>
              <input
                type="url"
                required
                className="field-input"
                placeholder="https://github.com/username/project"
                value={proofUrl}
                onChange={(e) => handleUrlChange(e.target.value)}
              />
              <div className="form-grid-2">
                <input
                  type="text"
                  required
                  className="field-input"
                  placeholder="Project / Proof Title"
                  value={proofTitle}
                  onChange={(e) => setProofTitle(e.target.value)}
                />
                <select
                  className="field-select"
                  value={proofType}
                  onChange={(e) => setProofType(e.target.value as ProofType)}
                >
                  <option value="github-repo">GitHub Repo</option>
                  <option value="github-pr">GitHub PR / Commit</option>
                  <option value="live-demo">Live Demo</option>
                  <option value="article">Technical Article</option>
                  <option value="certificate">Paper / Cert</option>
                </select>
              </div>
              <textarea
                className="field-textarea"
                placeholder="What does this project prove about your capability in this skill?"
                value={proofSummary}
                onChange={(e) => setProofSummary(e.target.value)}
              />
              <input
                type="text"
                className="field-input"
                placeholder="Tags (comma-separated: Rust, Benchmarks, Linux)"
                value={proofTags}
                onChange={(e) => setProofTags(e.target.value)}
              />
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <Link2 size={13} />
                  Save Proof
                </button>
              </div>
            </form>
          )}

          {progress.proofs.length === 0 ? (
            <div className="empty-proofs">
              {mode === 'edit' ? (
                <>
                  No GitHub proof linked yet. Solve one of the Proof Challenges above or attach an
                  existing repository to light up this star with a golden verification beacon.
                </>
              ) : (
                <>No public proof links attached to this node yet.</>
              )}
            </div>
          ) : (
            <div className="proof-list">
              {progress.proofs.map((proof) => {
                const gh = parseGithubUrl(proof.url);
                return (
                  <div key={proof.id} className="proof-card">
                    <div className="proof-card-top">
                      <a
                        href={proof.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="proof-card-link"
                      >
                        <ProofTypeIcon type={proof.type} />
                        <span>{proof.title}</span>
                        <ExternalLink size={11} color="#64748b" />
                      </a>
                      {mode === 'edit' && (
                        <button
                          type="button"
                          className="btn-danger-ghost"
                          title="Remove proof"
                          onClick={() => onRemoveProof(node.id, proof.id)}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                    {gh.displaySlug && (
                      <span className="proof-slug">github.com/{gh.displaySlug}</span>
                    )}
                    <p className="proof-summary">{proof.summary}</p>
                    {proof.tags.length > 0 && (
                      <div className="proof-tags">
                        {proof.tags.map((tag) => (
                          <span key={tag} className="tag-chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Competencies */}
        <section>
          <div className="inspector-section-label">
            <span>What Proves Capability</span>
          </div>
          <ul className="competency-list">
            {node.competencies.map((item, idx) => (
              <li key={idx}>
                <span className="competency-bullet" style={{ background: domainColor }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Personal Learning / Context Notes */}
        {(mode === 'edit' || progress.notes) && (
          <section>
            <div className="inspector-section-label">
              <span>Notes & Roadmap</span>
            </div>
            {mode === 'edit' ? (
              <textarea
                className="field-textarea"
                placeholder="Track resources, papers to read, or project ideas for this skill..."
                value={progress.notes ?? ''}
                onChange={(e) => onUpdateNotes(node.id, e.target.value)}
              />
            ) : (
              <p className="inspector-desc">{progress.notes}</p>
            )}
          </section>
        )}

        {/* Graph Navigation: Prerequisites, Unlocks, Cross-Domain Synergies */}
        {prereqs.length > 0 && (
          <section>
            <div className="inspector-section-label">
              <span>{node.tier === 'satellite' ? 'Parent Skill' : 'Prerequisites'}</span>
            </div>
            <div className="conn-chips">
              {prereqs.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="conn-chip"
                  onClick={() => onSelectNode(p.id)}
                >
                  <span
                    className="search-dot"
                    style={{ background: getDomainColor(p.domainId) }}
                  />
                  <span>{p.shortName}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {unlocks.length > 0 && (
          <section>
            <div className="inspector-section-label">
              <span>Leads To</span>
            </div>
            <div className="conn-chips">
              {unlocks.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className="conn-chip"
                  onClick={() => onSelectNode(u.id)}
                >
                  <ArrowRight size={11} color={getDomainColor(u.domainId)} />
                  <span>{u.shortName}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {synergies.length > 0 && (
          <section>
            <div className="inspector-section-label">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Sparkles size={12} color="#facc15" />
                Cross-Domain Synergies
              </span>
            </div>
            <div className="conn-chips">
              {synergies.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="conn-chip"
                  onClick={() => onSelectNode(s.id)}
                >
                  <span
                    className="search-dot"
                    style={{ background: getDomainColor(s.domainId) }}
                  />
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Open-Source Contribution Footer */}
        <section className="contribute-footer">
          <a
            href={contributeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contribute-link"
          >
            <GitHubIcon size={13} color="#94a3b8" />
            <span>Suggest a tool, challenge, or edit on GitHub</span>
            <ExternalLink size={11} />
          </a>
        </section>
      </div>
    </aside>
  );
};
