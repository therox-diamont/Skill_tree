import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  KeyRound,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { getDomainColor, getDomainLabel } from '../data/domains';
import type { ProofItem, SkillNode, SkillQuizAttempt } from '../types/skill';
import type { AtlasGraph } from '../utils/atlasLayout';
import {
  generateSkillVerificationQuiz,
  type GeneratedQuiz,
} from '../utils/repoQuizEngine';
import { getCanonicalRepoKey } from '../utils/repoTrust';
import { GitHubIcon } from './GitHubIcon';

interface SkillQuizModalProps {
  node: SkillNode;
  graph: AtlasGraph;
  proofs: ProofItem[];
  sessionToken: string;
  onSessionTokenChange: (token: string) => void;
  nextPendingNode?: SkillNode | null;
  onSelectNextPending?: (nodeId: string) => void;
  onCompleteQuiz: (nodeId: string, attempt: SkillQuizAttempt) => void;
  onClose: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const SkillQuizModal: React.FC<SkillQuizModalProps> = ({
  node,
  graph,
  proofs,
  sessionToken,
  onSessionTokenChange,
  nextPendingNode,
  onSelectNextPending,
  onCompleteQuiz,
  onClose,
}) => {
  const githubProofs = useMemo(
    () => proofs.filter((p) => Boolean(getCanonicalRepoKey(p.url))),
    [proofs]
  );

  const [selectedProofId, setSelectedProofId] = useState<string>(githubProofs[0]?.id ?? '');
  const [loading, setLoading] = useState(true);
  const [stageMsg, setStageMsg] = useState('Initializing verification scan...');
  const [quiz, setQuiz] = useState<GeneratedQuiz | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [showTokenBox, setShowTokenBox] = useState(false);
  const [draftToken, setDraftToken] = useState(sessionToken);

  const activeProof = useMemo(
    () => githubProofs.find((p) => p.id === selectedProofId) ?? githubProofs[0] ?? null,
    [githubProofs, selectedProofId]
  );

  const runQuizGeneration = useCallback(
    async (repoUrl?: string, tokenOverride?: string) => {
      setLoading(true);
      setFinished(false);
      setCurrentIdx(0);
      setAnswers({});
      setStageMsg(
        repoUrl
          ? 'Scanning linked GitHub repository structure & code...'
          : `Preparing verification questions for ${node.name}...`
      );

      const generated = await generateSkillVerificationQuiz(node, graph, {
        repoUrl,
        token: tokenOverride ?? sessionToken,
        onProgress: setStageMsg,
      });

      setQuiz(generated);
      setLoading(false);
    },
    [graph, node, sessionToken]
  );

  useEffect(() => {
    setSelectedProofId(githubProofs[0]?.id ?? '');
  }, [node.id, githubProofs]);

  useEffect(() => {
    void runQuizGeneration(activeProof?.url, sessionToken);
    // Re-run when switching node or selected proof
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node.id, activeProof?.url]);

  const currentQuestion = quiz?.questions[currentIdx] ?? null;
  const selectedChoice = answers[currentIdx];
  const hasAnsweredCurrent = typeof selectedChoice === 'number';

  const handleChooseOption = useCallback(
    (choiceIdx: number) => {
      if (hasAnsweredCurrent || !currentQuestion) return;
      setAnswers((prev) => ({ ...prev, [currentIdx]: choiceIdx }));
    },
    [currentIdx, currentQuestion, hasAnsweredCurrent]
  );

  const handleAdvance = useCallback(() => {
    if (!quiz) return;
    if (currentIdx + 1 < quiz.questions.length) {
      setCurrentIdx((i) => i + 1);
      return;
    }

    // Finalize quiz and persist result
    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctIndex) score += 1;
    });
    const projectQuestionsCount = quiz.questions.filter((q) => q.category === 'project').length;
    const passed = score >= quiz.passThreshold;

    const attempt: SkillQuizAttempt = {
      passed,
      score,
      total: quiz.questions.length,
      passThreshold: quiz.passThreshold,
      repoFullName: quiz.repoSummary?.fullName,
      projectQuestionsCount,
      completedAt: new Date().toISOString().slice(0, 10),
    };

    setFinished(true);
    onCompleteQuiz(node.id, attempt);
  }, [answers, currentIdx, node.id, onCompleteQuiz, quiz]);

  // Keyboard shortcuts: 1-4 to pick answer, Enter to advance, Escape to close
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (loading || finished || !currentQuestion) return;
      if (!hasAnsweredCurrent && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < currentQuestion.choices.length) {
          e.preventDefault();
          handleChooseOption(idx);
        }
      } else if (hasAnsweredCurrent && e.key === 'Enter') {
        e.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, finished, handleAdvance, handleChooseOption, hasAnsweredCurrent, loading, onClose]);

  const resultStats = useMemo(() => {
    if (!quiz) return null;
    let totalCorrect = 0;
    let projectCorrect = 0;
    let projectTotal = 0;
    let conceptCorrect = 0;
    let conceptTotal = 0;

    quiz.questions.forEach((q, idx) => {
      const ok = answers[idx] === q.correctIndex;
      if (ok) totalCorrect += 1;
      if (q.category === 'project') {
        projectTotal += 1;
        if (ok) projectCorrect += 1;
      } else {
        conceptTotal += 1;
        if (ok) conceptCorrect += 1;
      }
    });

    const pct = quiz.questions.length > 0 ? Math.round((totalCorrect / quiz.questions.length) * 100) : 0;
    const passed = totalCorrect >= quiz.passThreshold;
    return {
      totalCorrect,
      total: quiz.questions.length,
      pct,
      passed,
      projectCorrect,
      projectTotal,
      conceptCorrect,
      conceptTotal,
    };
  }, [answers, quiz]);

  const domainColor = getDomainColor(node.domainId);

  return (
    <div
      className="modal-backdrop"
      id="skill-quiz-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`Skill Verification Quiz for ${node.name}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card quiz-modal-card">
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              className="quiz-domain-orb"
              style={{
                background: domainColor,
                boxShadow: `0 0 14px ${domainColor}`,
              }}
              aria-hidden="true"
            />
            <div>
              <h2 className="brand-title" style={{ fontSize: 15 }}>
                SKILL VERIFICATION QUIZ
              </h2>
              <div style={{ fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 6 }}>
                <strong style={{ color: '#f8fafc' }}>{node.name}</strong>
                <span>·</span>
                <span>{getDomainLabel(node.domainId)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            id="close-quiz-modal-btn"
            className="icon-mini-btn"
            aria-label="Close verification quiz"
            onClick={onClose}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body quiz-modal-body">
          {/* Repo Selector when multiple GitHub proofs exist */}
          {githubProofs.length > 1 && !finished && (
            <div className="quiz-repo-switcher">
              <span style={{ fontSize: 11, color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <GitHubIcon size={12} color="#38bdf8" />
                Inspecting linked repo:
              </span>
              <select
                className="field-select"
                style={{ width: 'auto', minWidth: 200, padding: '4px 8px', fontSize: 11.5 }}
                value={activeProof?.id ?? ''}
                onChange={(e) => setSelectedProofId(e.target.value)}
              >
                {githubProofs.map((p) => (
                  <option key={p.id} value={p.id}>
                    {getCanonicalRepoKey(p.url) ?? p.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* LOADING / REPO SCANNING PHASE */}
          {loading && (
            <div className="quiz-loading-stage">
              <div className="quiz-scan-spinner">
                <Loader2 size={28} className="spin" color="#facc15" />
              </div>
              <h3 style={{ margin: '12px 0 6px', fontSize: 15, color: '#f8fafc' }}>
                Analyzing Repository & Building Verification Test
              </h3>
              <p style={{ margin: 0, fontSize: 12.5, color: '#94a3b8', maxWidth: 460 }}>
                {stageMsg}
              </p>
              <div className="quiz-scan-steps">
                <span>
                  <GitHubIcon size={12} color="#38bdf8" /> Repo tree & languages
                </span>
                <span>
                  <Code2 size={12} color="#c084fc" /> Manifests & source symbols
                </span>
                <span>
                  <Cpu size={12} color="#34d399" /> Tailored CS mastery check
                </span>
              </div>
            </div>
          )}

          {/* ACTIVE QUESTION PHASE */}
          {!loading && quiz && !finished && currentQuestion && (
            <>
              {/* Repo Inspection Summary Strip */}
              {quiz.repoSummary && (
                <div className="quiz-context-strip">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                    <GitHubIcon size={13} color="#38bdf8" />
                    <strong style={{ fontSize: 12, color: '#f8fafc' }}>
                      {quiz.repoSummary.fullName}
                    </strong>
                    {quiz.repoSummary.inspectionMode === 'deep' ? (
                      <>
                        <span className="trust-pill is-verified">
                          <ShieldCheck size={10} /> Deep Code Scan
                        </span>
                        {quiz.repoSummary.totalFiles > 0 && (
                          <span className="tag-chip">{quiz.repoSummary.totalFiles} files</span>
                        )}
                        {quiz.repoSummary.languages[0] && (
                          <span className="tag-chip">
                            {quiz.repoSummary.languages[0].name} {quiz.repoSummary.languages[0].pct}%
                          </span>
                        )}
                        {quiz.repoSummary.manifestFile && (
                          <span className="tag-chip">{quiz.repoSummary.manifestFile}</span>
                        )}
                      </>
                    ) : (
                      <span className="trust-pill is-warn">
                        <AlertTriangle size={10} /> Skill-Only Fallback
                      </span>
                    )}
                  </div>

                  {quiz.repoSummary.note && (
                    <div style={{ fontSize: 11, color: '#fcd34d', marginTop: 6, lineHeight: 1.45 }}>
                      {quiz.repoSummary.note}{' '}
                      {!showTokenBox && (
                        <button
                          type="button"
                          className="quiz-inline-link"
                          onClick={() => setShowTokenBox(true)}
                        >
                          <KeyRound size={11} /> Add session token for private repo
                        </button>
                      )}
                    </div>
                  )}

                  {showTokenBox && (
                    <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                      <input
                        type="password"
                        className="field-input"
                        style={{ fontSize: 11.5, padding: '6px 10px' }}
                        placeholder="github_pat_... (read-only, memory only)"
                        value={draftToken}
                        onChange={(e) => setDraftToken(e.target.value)}
                      />
                      <button
                        type="button"
                        className="btn-secondary"
                        style={{ flexShrink: 0, fontSize: 11.5 }}
                        onClick={() => {
                          onSessionTokenChange(draftToken.trim());
                          setShowTokenBox(false);
                          void runQuizGeneration(activeProof?.url, draftToken.trim());
                        }}
                      >
                        <RefreshCw size={12} />
                        Re-Scan Repo
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Progress Bar */}
              <div className="quiz-progress-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#f8fafc' }}>
                    Question {currentIdx + 1} / {quiz.questions.length}
                  </span>
                  <span
                    className={`quiz-cat-pill ${
                      currentQuestion.category === 'project' ? 'is-project' : 'is-concept'
                    }`}
                  >
                    {currentQuestion.category === 'project' ? (
                      <Code2 size={11} />
                    ) : (
                      <Sparkles size={11} />
                    )}
                    {currentQuestion.badge}
                  </span>
                </div>
                <span style={{ fontSize: 11, color: '#94a3b8' }}>
                  Need {quiz.passThreshold}/{quiz.questions.length} to acquire
                </span>
              </div>

              <div className="quiz-progress-track">
                <div
                  className="quiz-progress-fill"
                  style={{
                    width: `${((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / quiz.questions.length) * 100}%`,
                  }}
                />
              </div>

              {/* Question Prompt */}
              <div className="quiz-question-card">
                <h3 className="quiz-prompt">{currentQuestion.prompt}</h3>
                {currentQuestion.codeContext && (
                  <div className="quiz-code-context">{currentQuestion.codeContext}</div>
                )}

                {/* Answer Options */}
                <div className="quiz-options-list">
                  {currentQuestion.choices.map((choice, idx) => {
                    const isPicked = selectedChoice === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    let stateClass = '';
                    if (hasAnsweredCurrent) {
                      if (isCorrect) stateClass = 'is-correct';
                      else if (isPicked) stateClass = 'is-wrong';
                      else stateClass = 'is-dimmed';
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={hasAnsweredCurrent}
                        className={`quiz-option-btn ${stateClass}`}
                        onClick={() => handleChooseOption(idx)}
                      >
                        <span className="quiz-option-letter">{OPTION_LETTERS[idx]}</span>
                        <span className="quiz-option-text">{choice}</span>
                        {hasAnsweredCurrent && isCorrect && (
                          <CheckCircle2 size={16} color="#34d399" style={{ flexShrink: 0 }} />
                        )}
                        {hasAnsweredCurrent && isPicked && !isCorrect && (
                          <XCircle size={16} color="#fb7185" style={{ flexShrink: 0 }} />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation after answering */}
                {hasAnsweredCurrent && (
                  <div
                    className={`quiz-explanation ${
                      selectedChoice === currentQuestion.correctIndex ? 'is-ok' : 'is-miss'
                    }`}
                  >
                    <strong>
                      {selectedChoice === currentQuestion.correctIndex
                        ? 'Correct — '
                        : 'Not quite — '}
                    </strong>
                    <span>{currentQuestion.explanation}</span>
                  </div>
                )}
              </div>
            </>
          )}

          {/* FINAL RESULTS PHASE */}
          {!loading && quiz && finished && resultStats && (
            <div className="quiz-results-panel">
              <div
                className={`quiz-result-hero ${resultStats.passed ? 'is-passed' : 'is-failed'}`}
              >
                <div className="quiz-score-ring">
                  <span className="quiz-score-big">
                    {resultStats.totalCorrect}/{resultStats.total}
                  </span>
                  <span className="quiz-score-pct">{resultStats.pct}%</span>
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: resultStats.passed ? '#34d399' : '#fbbf24',
                      marginBottom: 4,
                    }}
                  >
                    {resultStats.passed ? (
                      <>
                        <Award size={14} /> Skill Acquired & Verified
                      </>
                    ) : (
                      <>
                        <AlertTriangle size={14} /> Not Yet Acquired (Need {quiz.passThreshold}/{resultStats.total})
                      </>
                    )}
                  </div>

                  <h3 style={{ margin: '0 0 6px', fontSize: 16, color: '#f8fafc' }}>
                    {resultStats.passed
                      ? `"${node.name}" is now Proven on your Atlas!`
                      : `"${node.name}" stays Pre-Validated until you pass.`}
                  </h3>

                  <p style={{ margin: 0, fontSize: 12.5, color: '#cbd5e1', lineHeight: 1.5 }}>
                    {resultStats.passed
                      ? 'Your project code check and CS mastery answers confirmed genuine understanding of this skill.'
                      : 'Review the missed concepts below or inspect your linked repository, then retake the verification test.'}
                  </p>

                  <div className="proof-trust-strip" style={{ marginTop: 10 }}>
                    {resultStats.projectTotal > 0 && (
                      <span className="trust-pill is-verified">
                        <Code2 size={10} /> Project Code: {resultStats.projectCorrect}/{resultStats.projectTotal}
                      </span>
                    )}
                    <span className="trust-pill is-quota">
                      <Sparkles size={10} /> Skill Mastery: {resultStats.conceptCorrect}/{resultStats.conceptTotal}
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Review List */}
              <div className="quiz-review-list">
                {quiz.questions.map((q, idx) => {
                  const ok = answers[idx] === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`quiz-review-row ${ok ? 'is-ok' : 'is-miss'}`}
                    >
                      {ok ? (
                        <CheckCircle2 size={14} color="#34d399" style={{ flexShrink: 0, marginTop: 2 }} />
                      ) : (
                        <XCircle size={14} color="#fb7185" style={{ flexShrink: 0, marginTop: 2 }} />
                      )}
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 600, color: '#f8fafc' }}>
                          {idx + 1}. {q.prompt}
                        </div>
                        {!ok && (
                          <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 3 }}>
                            Correct answer:{' '}
                            <span style={{ color: '#6ee7b7' }}>{q.choices[q.correctIndex]}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          {!loading && quiz && !finished ? (
            <>
              <span style={{ fontSize: 11.5, color: '#94a3b8' }}>
                Keys <kbd className="quiz-kbd">1</kbd>–<kbd className="quiz-kbd">4</kbd> to answer ·{' '}
                <kbd className="quiz-kbd">Enter</kbd> for next
              </span>
              <button
                type="button"
                id="quiz-next-btn"
                className="btn-primary"
                disabled={!hasAnsweredCurrent}
                style={{ opacity: hasAnsweredCurrent ? 1 : 0.45 }}
                onClick={handleAdvance}
              >
                {currentIdx + 1 < quiz.questions.length ? (
                  <>
                    Next Question <ArrowRight size={13} />
                  </>
                ) : (
                  <>
                    Finish & Verify Skill <ShieldCheck size={13} />
                  </>
                )}
              </button>
            </>
          ) : !loading && finished && resultStats ? (
            <>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => void runQuizGeneration(activeProof?.url, sessionToken)}
              >
                <RefreshCw size={12} />
                {resultStats.passed ? 'Retake Quiz' : 'Retry with New Questions'}
              </button>

              <div style={{ display: 'flex', gap: 8 }}>
                {resultStats.passed && nextPendingNode && onSelectNextPending && (
                  <button
                    type="button"
                    id="quiz-next-pending-btn"
                    className="btn-primary"
                    onClick={() => onSelectNextPending(nextPendingNode.id)}
                  >
                    Verify Next: {nextPendingNode.shortName}
                    <ArrowRight size={13} />
                  </button>
                )}
                <button
                  type="button"
                  id="quiz-done-btn"
                  className={resultStats.passed && !nextPendingNode ? 'btn-primary' : 'btn-secondary'}
                  onClick={onClose}
                >
                  Back to Atlas
                </button>
              </div>
            </>
          ) : (
            <div style={{ marginLeft: 'auto' }}>
              <button type="button" className="btn-secondary" onClick={onClose}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
