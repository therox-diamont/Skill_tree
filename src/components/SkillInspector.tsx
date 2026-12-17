import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Flame,
  GitPullRequest,
  Globe,
  Link2,
  Loader2,
  Plus,
  ShieldAlert,
  ShieldCheck,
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
  ProofVerification,
  SkillChallenge,
  SkillNode,
  SkillStatus,
  UserProfile,
  UserSkillProgress,
} from '../types/skill';
import { getPathReadiness, type AtlasGraph } from '../utils/atlasLayout';
import {
  MAX_NODES_PER_REPO,
  getRepoAllocation,
  validateRepoLink,
  verifyGithubRepoUrl,
} from '../utils/repoTrust';
import { inferProofType, parseGithubUrl } from '../utils/storage';
import { safeExternalHref } from '../utils/profileSanitizer';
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
  onToggleCriterion: (nodeId: string, challengeId: string, criterionIdx: number) => void;
  onAddProof: (nodeId: string, proof: Omit<ProofItem, 'id' | 'addedAt'>) => void;
  onUpdateProofVerification: (
    nodeId: string,
    proofId: string,
    verification: ProofVerification
  ) => void;
  onRemoveProof: (nodeId: string, proofId: string) => void;
  onStartQuiz: (nodeId: string) => void;
}

const STATUS_OPTIONS: Array<{ value: SkillStatus; label: string; color: string }> = [
  { value: 'unexplored', label: 'Unexplored', color: '#64748b' },
  { value: 'learning', label: 'Learning', color: '#fbbf24' },
  { value: 'prevalidated', label: 'Pre-Validated', color: '#c084fc' },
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
  onToggleCriterion,
  onAddProof,
  onUpdateProofVerification,
  onRemoveProof,
  onStartQuiz,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'challenges'>('overview');
  const [selectedChallengeIdx, setSelectedChallengeIdx] = useState(0);

  const [showAddForm, setShowAddForm] = useState(false);
  const [proofUrl, setProofUrl] = useState('');
  const [proofTitle, setProofTitle] = useState('');
  const [proofType, setProofType] = useState<ProofType>('github-repo');
  const [proofSummary, setProofSummary] = useState('');
  const [proofTags, setProofTags] = useState('');
  const [activeChallengeId, setActiveChallengeId] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);
  const [verifyingDraft, setVerifyingDraft] = useState(false);
  const [draftVerification, setDraftVerification] = useState<ProofVerification | null>(null);
  const [verifyingProofId, setVerifyingProofId] = useState<string | null>(null);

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

  // Live allocation check for whatever URL the user is currently typing
  const draftValidation = useMemo(() => {
    if (!proofUrl.trim()) return null;
    return validateRepoLink(proofUrl, node.id, profile);
  }, [proofUrl, node.id, profile]);

  const currentChallenge: SkillChallenge | undefined =
    node.challenges[selectedChallengeIdx] ?? node.challenges[0];

  const handleUrlChange = (val: string) => {
    setProofUrl(val);
    setFormError(null);
    setDraftVerification(null);
    const gh = parseGithubUrl(val);
    if (gh.isGithub && gh.displaySlug && !proofTitle) {
      setProofTitle(gh.displaySlug);
    }
    if (val.trim().startsWith('http')) {
      setProofType(inferProofType(val));
    }
  };

  const handleVerifyDraft = async () => {
    if (!proofUrl.trim()) return;
    setVerifyingDraft(true);
    const result = await verifyGithubRepoUrl(proofUrl, profile.githubUsername);
    setDraftVerification(result);
    if (result.status === 'verified' && result.canonicalRepo && !proofTitle.trim()) {
      setProofTitle(result.canonicalRepo);
    }
    if (result.status === 'verified' && result.language && !proofTags.trim()) {
      setProofTags(result.language);
    }
    setVerifyingDraft(false);
  };

  const handleReverifyProof = async (proof: ProofItem) => {
    setVerifyingProofId(proof.id);
    const result = await verifyGithubRepoUrl(proof.url, profile.githubUsername);
    onUpdateProofVerification(node.id, proof.id, result);
    setVerifyingProofId(null);
  };

  const handleStartChallengeProof = (ch: SkillChallenge) => {
    setActiveChallengeId(ch.id);
    setProofTitle(ch.title);
    setProofSummary(`Solved "${ch.title}" (${ch.difficulty}): ${ch.prompt}`);
    setProofTags([...node.tools.slice(0, 2), ch.difficulty].filter(Boolean).join(', '));
    setProofType('github-repo');
    setFormError(null);
    setDraftVerification(null);
    setActiveTab('overview');
    setShowAddForm(true);
  };

  const handleSubmitProof = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = proofUrl.trim();
    const trimmedTitle = proofTitle.trim();
    if (!trimmedUrl || !trimmedTitle) return;

    const check = validateRepoLink(trimmedUrl, node.id, profile);
    if (!check.allowed) {
      setFormError(check.message ?? 'Cannot link this repository.');
      return;
    }

    const normalizedUrl = /^https?:\/\//i.test(trimmedUrl) ? trimmedUrl : `https://${trimmedUrl}`;
    let verification = draftVerification;

    // Optional metadata check via GitHub public API (never blocks private repos in your local session)
    if (!verification && parseGithubUrl(normalizedUrl).isGithub) {
      setVerifyingDraft(true);
      verification = await verifyGithubRepoUrl(normalizedUrl, profile.githubUsername);
      setVerifyingDraft(false);
    }

    onAddProof(node.id, {
      title: trimmedTitle,
      url: normalizedUrl,
      type: proofType,
      summary: proofSummary.trim() || `Demonstrates practical mastery of ${node.name}.`,
      tags: proofTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      challengeId: activeChallengeId,
      verification: verification ?? undefined,
    });

    setProofUrl('');
    setProofTitle('');
    setProofSummary('');
    setProofTags('');
    setActiveChallengeId(undefined);
    setDraftVerification(null);
    setFormError(null);
    setShowAddForm(false);
  };

  const contributeUrl = `https://github.com/therox-diamont/Skill_tree/issues/new?title=${encodeURIComponent(
    `[Skill Suggestion] ${node.name} (${node.id})`
  )}&body=${encodeURIComponent(
    `### Skill Node\n- **ID**: \`${node.id}\`\n- **Name**: ${node.name}\n- **Domain**: ${getDomainLabel(node.domainId)}\n\n### Suggested Improvement (new tools, challenge, description, or prerequisite)\n`
  )}`;

  const solvedChallengeCount = node.challenges.filter((ch) =>
    progress.proofs.some((p) => p.challengeId === ch.id)
  ).length;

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

        {/* Clean 2-Tab Inspector Bar: Overview & Proofs vs. Challenge Studio */}
        <div className="inspector-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            id="inspector-tab-overview"
            aria-selected={activeTab === 'overview'}
            className={`inspector-tab ${activeTab === 'overview' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <span>Overview & Proofs</span>
            <span className="tab-count">{progress.proofs.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            id="inspector-tab-challenges"
            aria-selected={activeTab === 'challenges'}
            className={`inspector-tab ${activeTab === 'challenges' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('challenges')}
          >
            <Flame size={12} color="#fbbf24" />
            <span>Challenges</span>
            <span className="tab-count">
              {solvedChallengeCount > 0
                ? `${solvedChallengeCount}/${node.challenges.length}`
                : node.challenges.length}
            </span>
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: OVERVIEW & VERIFIED GITHUB PROOFS                              */}
      {/* ===================================================================== */}
      {activeTab === 'overview' && (
        <div className="inspector-body">
          {/* Skill Verification Quiz Card (Pre-Validated → Proven) */}
          <section
            className={`quiz-inspector-card ${
              progress.status === 'prevalidated'
                ? 'is-pending'
                : progress.quizResult?.passed
                  ? 'is-verified'
                  : ''
            }`}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    color:
                      progress.status === 'prevalidated'
                        ? '#d8b4fe'
                        : progress.quizResult?.passed
                          ? '#34d399'
                          : '#94a3b8',
                    marginBottom: 4,
                  }}
                >
                  {progress.status === 'prevalidated' ? (
                    <>
                      <Sparkles size={12} color="#c084fc" /> Pre-Validated · Verification Required
                    </>
                  ) : progress.quizResult?.passed ? (
                    <>
                      <ShieldCheck size={12} color="#34d399" /> Quiz Verified ({progress.quizResult.score}/{progress.quizResult.total})
                    </>
                  ) : (
                    <>
                      <ShieldCheck size={12} color="#38bdf8" /> Skill Verification Quiz
                    </>
                  )}
                </div>

                <p style={{ margin: 0, fontSize: 12, color: '#cbd5e1', lineHeight: 1.45 }}>
                  {progress.status === 'prevalidated'
                    ? 'Your linked GitHub repo pre-validated this node. Pass a short ≤10-question test on your project code & core concepts to mark it Proven.'
                    : progress.quizResult?.passed
                      ? `Passed on ${progress.quizResult.completedAt}${
                          progress.quizResult.repoFullName
                            ? ` using ${progress.quizResult.repoFullName}`
                            : ''
                        }.`
                      : 'Take a quick ≤10-question project & CS mastery check to verify and unlock this skill.'}
                </p>
              </div>
            </div>

            {mode === 'edit' && (
              <button
                type="button"
                id="start-skill-quiz-btn"
                className={progress.status === 'prevalidated' ? 'btn-primary' : 'btn-secondary'}
                style={{ width: '100%', justifyContent: 'center', marginTop: 10 }}
                onClick={() => onStartQuiz(node.id)}
              >
                <Sparkles size={13} />
                {progress.status === 'prevalidated'
                  ? 'Start Verification Quiz (≤10 Qs)'
                  : progress.quizResult?.passed
                    ? 'Retake Verification Quiz'
                    : 'Verify Skill with Quiz'}
              </button>
            )}
          </section>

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

          {/* Description */}
          <section>
            <div className="inspector-section-label">
              <span>What This Skill Means</span>
            </div>
            <p className="inspector-desc">{node.description}</p>
          </section>

          {/* GitHub Proofs & Trust Guardrail (Max 3 skills / repo) */}
          <section>
            <div className="inspector-section-label">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={13} color="#facc15" />
                GitHub Proofs ({progress.proofs.length})
              </span>
              {mode === 'edit' && !showAddForm && (
                <button
                  type="button"
                  id="add-proof-toggle-btn"
                  className="btn-secondary"
                  style={{ padding: '4px 9px', fontSize: 11 }}
                  onClick={() => {
                    setActiveChallengeId(undefined);
                    setFormError(null);
                    setDraftVerification(null);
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
                <div className="trust-rule-note">
                  <ShieldCheck size={12} color="#34d399" />
                  <span>
                    Trust rule: max <strong>{MAX_NODES_PER_REPO} skills per repository</strong> across
                    the Atlas.
                  </span>
                </div>

                <div style={{ display: 'flex', gap: 6 }}>
                  <input
                    id="proof-url-input"
                    type="url"
                    required
                    className="field-input"
                    placeholder="https://github.com/owner/repo"
                    value={proofUrl}
                    onChange={(e) => handleUrlChange(e.target.value)}
                  />
                  {parseGithubUrl(proofUrl).isGithub && (
                    <button
                      type="button"
                      id="verify-github-btn"
                      className="btn-secondary"
                      disabled={verifyingDraft}
                      style={{ flexShrink: 0, padding: '0 10px', fontSize: 11 }}
                      onClick={handleVerifyDraft}
                    >
                      {verifyingDraft ? (
                        <Loader2 size={12} className="spin" />
                      ) : (
                        <ShieldCheck size={12} color="#38bdf8" />
                      )}
                      Verify
                    </button>
                  )}
                </div>

                {/* Live 3-Node Allocation Meter */}
                {draftValidation && draftValidation.allocation.canonicalKey && (
                  <div
                    className={`repo-quota-bar ${
                      !draftValidation.allowed ? 'is-blocked' : draftValidation.allocation.count === MAX_NODES_PER_REPO - 1 ? 'is-warn' : ''
                    }`}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <span style={{ fontWeight: 600 }}>
                        Repo allocation: {draftValidation.allocation.count}/{MAX_NODES_PER_REPO} skills used
                      </span>
                      <span>
                        {draftValidation.allowed
                          ? `${draftValidation.allocation.remaining} slot${draftValidation.allocation.remaining > 1 ? 's' : ''} left`
                          : 'Limit reached'}
                      </span>
                    </div>
                    {draftValidation.allocation.nodeIds.length > 0 && (
                      <div style={{ marginTop: 4, fontSize: 10.5, opacity: 0.9 }}>
                        Linked to:{' '}
                        {draftValidation.allocation.nodeIds
                          .map((id) => graph.nodeMap[id]?.shortName ?? id)
                          .join(' · ')}
                      </div>
                    )}
                  </div>
                )}

                {/* Live GitHub API Verification Banner */}
                {draftVerification && (
                  <div
                    className={`verify-banner ${
                      draftVerification.status === 'verified'
                        ? 'is-ok'
                        : draftVerification.status === 'not-found'
                          ? 'is-err'
                          : 'is-warn'
                    }`}
                  >
                    {draftVerification.status === 'verified' ? (
                      <>
                        <ShieldCheck size={13} color="#34d399" />
                        <span>
                          Verified public repo
                          {draftVerification.language ? ` · ${draftVerification.language}` : ''}
                          {typeof draftVerification.stars === 'number'
                            ? ` · ★ ${draftVerification.stars}`
                            : ''}
                          {draftVerification.ownerMatch ? ' · Owner match' : ''}
                        </span>
                      </>
                    ) : draftVerification.status === 'not-found' ? (
                      <>
                        <AlertTriangle size={13} color="#fbbf24" />
                        <span>Not publicly visible on GitHub (private repo or typo) — still allowed in your local session.</span>
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={13} color="#fbbf24" />
                        <span>Could not reach GitHub API right now — URL format looks valid.</span>
                      </>
                    )}
                  </div>
                )}

                {formError && (
                  <div className="form-error-box" role="alert">
                    <ShieldAlert size={13} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="form-grid-2">
                  <input
                    id="proof-title-input"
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
                  id="proof-summary-input"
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
                    onClick={() => {
                      setShowAddForm(false);
                      setFormError(null);
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    id="save-proof-btn"
                    className="btn-primary"
                    disabled={verifyingDraft || Boolean(draftValidation && !draftValidation.allowed)}
                  >
                    {verifyingDraft ? <Loader2 size={13} className="spin" /> : <Link2 size={13} />}
                    Save Proof
                  </button>
                </div>
              </form>
            )}

            {progress.proofs.length === 0 ? (
              <div className="empty-proofs">
                {mode === 'edit' ? (
                  <>
                    No GitHub proof linked yet. Link a repository (up to {MAX_NODES_PER_REPO} skills
                    per repo) or pick a project in the <strong>Challenges</strong> tab.
                  </>
                ) : (
                  <>No public proof links attached to this node yet.</>
                )}
              </div>
            ) : (
              <div className="proof-list">
                {progress.proofs.map((proof) => {
                  const gh = parseGithubUrl(proof.url);
                  const alloc = getRepoAllocation(proof.url, profile);
                  const sharedOthers = alloc.nodeIds
                    .filter((id) => id !== node.id)
                    .map((id) => graph.nodeMap[id])
                    .filter(Boolean);

                  return (
                    <div key={proof.id} className="proof-card">
                      <div className="proof-card-top">
                        <a
                          href={safeExternalHref(proof.url)}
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

                      {/* Trust Metadata Strip: GitHub Verification + X/3 Repo Allocation */}
                      <div className="proof-trust-strip">
                        {proof.verification?.status === 'verified' ? (
                          <span className="trust-pill is-verified" title="Public GitHub repository verified via GitHub API">
                            <ShieldCheck size={11} />
                            Verified
                            {proof.verification.ownerMatch ? ' · Owner' : ''}
                            {proof.verification.language ? ` · ${proof.verification.language}` : ''}
                          </span>
                        ) : gh.isGithub ? (
                          <button
                            type="button"
                            className="trust-pill is-unverified"
                            disabled={verifyingProofId === proof.id}
                            onClick={() => handleReverifyProof(proof)}
                            title="Click to verify repository via GitHub API"
                          >
                            {verifyingProofId === proof.id ? (
                              <Loader2 size={10} className="spin" />
                            ) : (
                              <ShieldCheck size={10} />
                            )}
                            Verify on GitHub
                          </button>
                        ) : null}

                        <span
                          className={`trust-pill ${alloc.isAtLimit ? 'is-capped' : 'is-quota'}`}
                          title={`Each repository can prove at most ${MAX_NODES_PER_REPO} skills across the Atlas`}
                        >
                          {alloc.count}/{MAX_NODES_PER_REPO} skills
                        </span>
                      </div>

                      <p className="proof-summary">{proof.summary}</p>

                      {sharedOthers.length > 0 && (
                        <div className="shared-nodes-row">
                          <span style={{ fontSize: 10, color: '#64748b' }}>Also proves:</span>
                          {sharedOthers.map((other) => (
                            <button
                              key={other.id}
                              type="button"
                              className="shared-node-link"
                              onClick={() => onSelectNode(other.id)}
                            >
                              {other.shortName}
                            </button>
                          ))}
                        </div>
                      )}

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

          {/* Compact Teaser Banner to Jump Straight Into the Challenge Studio */}
          {node.challenges.length > 0 && (
            <button
              type="button"
              id="open-challenges-teaser-btn"
              className="challenge-teaser-btn"
              onClick={() => setActiveTab('challenges')}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span className="teaser-icon">
                  <Flame size={14} color="#fbbf24" />
                </span>
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: '#f8fafc' }}>
                    {node.challenges.length} Build Challenge{node.challenges.length > 1 ? 's' : ''} to Prove This Skill
                  </div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>
                    {node.challenges.map((c) => DIFFICULTY_META[c.difficulty].label).join(' · ')} — interactive checklist
                  </div>
                </div>
              </div>
              <ArrowRight size={15} color="#fbbf24" />
            </button>
          )}

          {/* Path Readiness / What's Missing */}
          {readiness.totalAncestors > 0 && (
            <section className="readiness-box">
              <div className="readiness-top">
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontWeight: 600,
                    fontSize: 11.5,
                    color: '#e2e8f0',
                  }}
                >
                  <Target size={13} color={domainColor} />
                  Path Readiness
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: readiness.pct === 100 ? '#34d399' : '#94a3b8',
                  }}
                >
                  {readiness.provenAncestors}/{readiness.totalAncestors} prerequisites ({readiness.pct}%)
                </span>
              </div>
              <div
                className="domain-stat-bar"
                style={{ marginTop: 6, marginBottom: readiness.nextRecommended ? 8 : 0 }}
              >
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

          {/* Personal Learning Notes */}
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

          {/* Graph Navigation */}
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
                    <span className="search-dot" style={{ background: getDomainColor(p.domainId) }} />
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
                    <span className="search-dot" style={{ background: getDomainColor(s.domainId) }} />
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
            </section>
          )}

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
      )}

      {/* ===================================================================== */}
      {/* TAB 2: DEDICATED LEETCODE-STYLE CHALLENGE STUDIO                      */}
      {/* ===================================================================== */}
      {activeTab === 'challenges' && (
        <div className="inspector-body">
          <div className="challenge-studio-intro">
            Pick a tier below, build a real project meeting every acceptance check, and link your
            public GitHub repo to prove mastery.
          </div>

          {/* Segmented Difficulty Switcher (Starter | Builder | Hardcore) */}
          <div className="difficulty-switcher" role="tablist" aria-label="Challenge difficulty">
            {node.challenges.map((ch, idx) => {
              const meta = DIFFICULTY_META[ch.difficulty];
              const isSelected = idx === selectedChallengeIdx;
              const isSolved = progress.proofs.some((p) => p.challengeId === ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`diff-tab ${isSelected ? 'is-active' : ''}`}
                  style={{ '--diff-color': meta.color } as React.CSSProperties}
                  onClick={() => setSelectedChallengeIdx(idx)}
                >
                  {isSolved ? (
                    <CheckCircle2 size={12} color="#34d399" />
                  ) : (
                    <span className="status-dot" style={{ background: meta.color }} />
                  )}
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          {/* Focused Single Challenge Detail Card */}
          {currentChallenge && (() => {
            const meta = DIFFICULTY_META[currentChallenge.difficulty];
            const checkedIndices = progress.completedCriteria?.[currentChallenge.id] ?? [];
            const solved = progress.proofs.some((p) => p.challengeId === currentChallenge.id);
            const checkedCount = checkedIndices.length;
            const totalCriteria = currentChallenge.criteria.length;

            return (
              <div className={`challenge-studio-card ${solved ? 'is-solved' : ''}`}>
                <div className="challenge-top">
                  <span className="diff-badge" style={{ color: meta.color, background: meta.bg }}>
                    {meta.label}
                  </span>
                  <span className="challenge-hours">
                    <Clock size={11} />
                    Est. {currentChallenge.estimatedHours}
                  </span>
                </div>

                <h3 className="challenge-studio-title">{currentChallenge.title}</h3>
                <p className="challenge-studio-prompt">{currentChallenge.prompt}</p>

                {/* Interactive Acceptance Checklist */}
                <div className="checklist-block">
                  <div className="checklist-header">
                    <span>Expected in Your Repo</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: checkedCount === totalCriteria ? '#34d399' : '#94a3b8' }}>
                      {checkedCount}/{totalCriteria} ready
                    </span>
                  </div>
                  <div className="checklist-items">
                    {currentChallenge.criteria.map((criterion, idx) => {
                      const isDone = checkedIndices.includes(idx);
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={mode === 'recruiter'}
                          className={`checklist-item ${isDone ? 'is-done' : ''}`}
                          onClick={() => onToggleCriterion(node.id, currentChallenge.id, idx)}
                        >
                          <span className={`check-box ${isDone ? 'is-checked' : ''}`}>
                            {isDone && <Check size={10} strokeWidth={3} />}
                          </span>
                          <span>{criterion}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {node.tools.length > 0 && (
                  <div style={{ marginTop: 4 }}>
                    <div className="inspector-section-label" style={{ marginBottom: 6 }}>
                      <span>Suggested Pro Stack</span>
                    </div>
                    <div className="proof-tags">
                      {node.tools.slice(0, 5).map((tool) => (
                        <span key={tool} className="tag-chip">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {mode === 'edit' && (
                  <button
                    type="button"
                    id="submit-challenge-proof-btn"
                    className="btn-primary"
                    style={{ width: '100%', marginTop: 6 }}
                    onClick={() => handleStartChallengeProof(currentChallenge)}
                  >
                    <GitHubIcon size={13} color="#090d19" />
                    <span>
                      {solved
                        ? 'Link Another GitHub Repo'
                        : 'Submit GitHub Proof for This Challenge'}
                    </span>
                  </button>
                )}

                <div className="trust-rule-note" style={{ marginTop: 2 }}>
                  <ShieldCheck size={12} color="#34d399" />
                  <span>
                    Verified via GitHub API · Max {MAX_NODES_PER_REPO} skills linked per repository.
                  </span>
                </div>
              </div>
            );
          })()}

          <section className="contribute-footer">
            <a
              href={contributeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contribute-link"
            >
              <GitHubIcon size={13} color="#94a3b8" />
              <span>Propose a new engineering challenge via GitHub PR</span>
              <ExternalLink size={11} />
            </a>
          </section>
        </div>
      )}
    </aside>
  );
};
