import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AtlasCanvas, type AtlasCanvasHandle, type CameraState } from './components/AtlasCanvas';
import { GitHubIcon } from './components/GitHubIcon';
import { GithubConnectModal, type BatchRepoLinkEntry } from './components/GithubConnectModal';
import { MinimapPanel } from './components/MinimapPanel';
import { PortfolioModal } from './components/PortfolioModal';
import { SkillInspector } from './components/SkillInspector';
import { SkillQuizModal } from './components/SkillQuizModal';
import { TopHud } from './components/TopHud';
import { ZoomControls } from './components/ZoomControls';
import { BLANK_PROFILE, DEMO_PROFILE } from './data/demoProfile';
import { ATLAS_GRAPH } from './data/skills';
import type {
  ProofItem,
  SkillNode,
  SkillQuizAttempt,
  SkillStatus,
  UserProfile,
} from './types/skill';
import { isTauriRuntime, loadProfileNative } from './utils/desktopBridge';
import { sanitizeUserProfile } from './utils/profileSanitizer';
import { loadProfile, saveProfile } from './utils/storage';

export function App() {
  const [profile, setProfile] = useState<UserProfile>(() => loadProfile());
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [mode, setMode] = useState<'edit' | 'recruiter'>('edit');
  const [statusFilter, setStatusFilter] = useState<'all' | 'proven' | 'prevalidated' | 'learning'>(
    'all'
  );
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [quizNodeId, setQuizNodeId] = useState<string | null>(null);
  const [githubSessionToken, setGithubSessionToken] = useState<string>('');
  const [githubModalOpen, setGithubModalOpen] = useState<boolean>(() => {
    const initial = loadProfile();
    const totalProofs = Object.values(initial.skills).reduce(
      (sum, entry) => sum + (entry.proofs?.length ?? 0),
      0
    );
    return !initial.githubUsername && totalProofs === 0 && !initial.onboardingDismissed;
  });
  const [zoomDisplay, setZoomDisplay] = useState(0.42);

  const canvasHandleRef = useRef<AtlasCanvasHandle | null>(null);
  const sharedCameraRef = useRef<{ cam: CameraState; w: number; h: number }>({
    cam: { x: 0, y: 0, scale: 0.42 },
    w: window.innerWidth,
    h: window.innerHeight,
  });

  // Hydrate crash-safe atomic profile from OS app-data directory when running in Tauri Desktop
  useEffect(() => {
    if (!isTauriRuntime()) return;
    loadProfileNative()
      .then((raw) => {
        if (!raw) return;
        const parsed = JSON.parse(raw) as unknown;
        setProfile((cur) => sanitizeUserProfile(parsed, cur).profile);
      })
      .catch(() => {});
  }, []);

  // Persist user profile automatically (localStorage + atomic Rust disk mirror on Desktop)
  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  // Keyboard Escape closes modal or inspector
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (portfolioOpen) {
          setPortfolioOpen(false);
        } else if (selectedNodeId) {
          setSelectedNodeId(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [portfolioOpen, selectedNodeId]);

  const handleCameraChange = useCallback((cam: CameraState, w: number, h: number) => {
    sharedCameraRef.current = { cam: { ...cam }, w, h };
    setZoomDisplay((prev) => (Math.abs(prev - cam.scale) > 0.015 ? cam.scale : prev));
  }, []);

  const handleFocusNode = useCallback((nodeId: string) => {
    const node = ATLAS_GRAPH.nodeMap[nodeId];
    if (!node) return;
    setSelectedNodeId(nodeId);
    canvasHandleRef.current?.flyTo(node.x, node.y, Math.max(sharedCameraRef.current.cam.scale, 1.08));
  }, []);

  const handleSelectSearchNode = useCallback(
    (node: SkillNode) => {
      handleFocusNode(node.id);
    },
    [handleFocusNode]
  );

  const handleNavigateWorld = useCallback((worldX: number, worldY: number, scale?: number) => {
    canvasHandleRef.current?.flyTo(worldX, worldY, scale);
  }, []);

  const handleJumpToDomain = useCallback((angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    canvasHandleRef.current?.flyTo(Math.cos(rad) * 760, Math.sin(rad) * 760, 0.72);
  }, []);

  const handleUpdateStatus = useCallback((nodeId: string, status: SkillStatus) => {
    setProfile((prev) => {
      const existing = prev.skills[nodeId] ?? { status: 'unexplored', proofs: [] };
      return {
        ...prev,
        skills: {
          ...prev.skills,
          [nodeId]: { ...existing, status },
        },
      };
    });
  }, []);

  const handleUpdateNotes = useCallback((nodeId: string, notes: string) => {
    setProfile((prev) => {
      const existing = prev.skills[nodeId] ?? { status: 'unexplored', proofs: [] };
      return {
        ...prev,
        skills: {
          ...prev.skills,
          [nodeId]: { ...existing, notes },
        },
      };
    });
  }, []);

  const handleAddProof = useCallback((nodeId: string, proofInput: Omit<ProofItem, 'id' | 'addedAt'>) => {
    const newProof: ProofItem = {
      ...proofInput,
      id: `proof-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      addedAt: new Date().toISOString().slice(0, 10),
    };
    setProfile((prev) => {
      const existing = prev.skills[nodeId] ?? { status: 'unexplored', proofs: [] };
      return {
        ...prev,
        skills: {
          ...prev.skills,
          [nodeId]: {
            ...existing,
            status: existing.status === 'proven' ? 'proven' : 'prevalidated',
            proofs: [newProof, ...existing.proofs],
          },
        },
      };
    });
  }, []);

  const handleRemoveProof = useCallback((nodeId: string, proofId: string) => {
    setProfile((prev) => {
      const existing = prev.skills[nodeId];
      if (!existing) return prev;
      return {
        ...prev,
        skills: {
          ...prev.skills,
          [nodeId]: {
            ...existing,
            proofs: existing.proofs.filter((p) => p.id !== proofId),
          },
        },
      };
    });
  }, []);

  const handleToggleCriterion = useCallback(
    (nodeId: string, challengeId: string, criterionIdx: number) => {
      setProfile((prev) => {
        const existing = prev.skills[nodeId] ?? { status: 'unexplored', proofs: [] };
        const currentMap = existing.completedCriteria ?? {};
        const list = currentMap[challengeId] ?? [];
        const nextList = list.includes(criterionIdx)
          ? list.filter((i) => i !== criterionIdx)
          : [...list, criterionIdx];
        return {
          ...prev,
          skills: {
            ...prev.skills,
            [nodeId]: {
              ...existing,
              completedCriteria: {
                ...currentMap,
                [challengeId]: nextList,
              },
            },
          },
        };
      });
    },
    []
  );

  const handleUpdateProofVerification = useCallback(
    (nodeId: string, proofId: string, verification: NonNullable<ProofItem['verification']>) => {
      setProfile((prev) => {
        const existing = prev.skills[nodeId];
        if (!existing) return prev;
        return {
          ...prev,
          skills: {
            ...prev.skills,
            [nodeId]: {
              ...existing,
              proofs: existing.proofs.map((p) =>
                p.id === proofId ? { ...p, verification } : p
              ),
            },
          },
        };
      });
    },
    []
  );

  const handleUpdateProfileMeta = useCallback(
    (patch: Partial<Pick<UserProfile, 'displayName' | 'githubUsername' | 'headline' | 'bio'>>) => {
      setProfile((prev) => ({ ...prev, ...patch }));
    },
    []
  );

  const handleApplyGithubSync = useCallback(
    (username: string, entries: BatchRepoLinkEntry[], sessionToken?: string) => {
      if (sessionToken) {
        setGithubSessionToken(sessionToken);
      }
      const today = new Date().toISOString().slice(0, 10);
      setProfile((prev) => {
        const nextSkills = { ...prev.skills };
        entries.forEach((entry, idx) => {
          const existing = nextSkills[entry.nodeId] ?? { status: 'unexplored', proofs: [] };
          const newProof: ProofItem = {
            ...entry.proof,
            id: `gh-sync-${Date.now()}-${idx}`,
            addedAt: today,
          };
          nextSkills[entry.nodeId] = {
            ...existing,
            // Pre-validate synced skills until the user passes the Verification Quiz
            status: existing.status === 'proven' ? 'proven' : 'prevalidated',
            proofs: [newProof, ...existing.proofs],
          };
        });
        return {
          ...prev,
          displayName:
            prev.displayName === 'My CS Atlas' && username ? username : prev.displayName,
          githubUsername: username,
          onboardingDismissed: true,
          skills: nextSkills,
        };
      });
      setGithubModalOpen(false);
      if (entries.length > 0) {
        handleFocusNode(entries[0].nodeId);
      }
    },
    [handleFocusNode]
  );

  const handleCompleteQuiz = useCallback((nodeId: string, attempt: SkillQuizAttempt) => {
    setProfile((prev) => {
      const existing = prev.skills[nodeId] ?? { status: 'unexplored', proofs: [] };
      return {
        ...prev,
        skills: {
          ...prev.skills,
          [nodeId]: {
            ...existing,
            status: attempt.passed ? 'proven' : existing.status,
            quizResult: attempt,
          },
        },
      };
    });
  }, []);

  const handleDismissOnboarding = useCallback(() => {
    setProfile((prev) => ({ ...prev, onboardingDismissed: true }));
    setGithubModalOpen(false);
  }, []);

  const selectedNode = selectedNodeId ? ATLAS_GRAPH.nodeMap[selectedNodeId] ?? null : null;
  const selectedProgress = selectedNode
    ? profile.skills[selectedNode.id] ?? { status: 'unexplored', proofs: [] }
    : null;

  const quizNode = quizNodeId ? ATLAS_GRAPH.nodeMap[quizNodeId] ?? null : null;
  const quizProofs = quizNode ? profile.skills[quizNode.id]?.proofs ?? [] : [];

  const nextPendingNode = useMemo(() => {
    for (const node of ATLAS_GRAPH.nodes) {
      if (node.id === quizNodeId) continue;
      if (profile.skills[node.id]?.status === 'prevalidated') {
        return node;
      }
    }
    return null;
  }, [profile.skills, quizNodeId]);

  return (
    <main className="atlas-app">
      <AtlasCanvas
        graph={ATLAS_GRAPH}
        profile={profile}
        selectedNodeId={selectedNodeId}
        statusFilter={statusFilter}
        highlightProvenOnly={mode === 'recruiter'}
        onSelectNode={setSelectedNodeId}
        onCameraChange={handleCameraChange}
        canvasHandleRef={canvasHandleRef}
      />

      <TopHud
        graph={ATLAS_GRAPH}
        profile={profile}
        mode={mode}
        statusFilter={statusFilter}
        onModeChange={setMode}
        onStatusFilterChange={setStatusFilter}
        onSelectSearchNode={handleSelectSearchNode}
        onOpenGithubConnect={() => setGithubModalOpen(true)}
        onOpenPortfolio={() => setPortfolioOpen(true)}
      />

      <MinimapPanel
        graph={ATLAS_GRAPH}
        profile={profile}
        cameraRef={sharedCameraRef}
        onNavigateWorld={handleNavigateWorld}
      />

      <ZoomControls
        scale={zoomDisplay}
        drawerOpen={Boolean(selectedNode)}
        onZoomIn={() => canvasHandleRef.current?.zoomBy(1.32)}
        onZoomOut={() => canvasHandleRef.current?.zoomBy(1 / 1.32)}
        onFitAtlas={() => canvasHandleRef.current?.fitAtlas()}
        onCenterCore={() => canvasHandleRef.current?.flyTo(0, 0, 0.72)}
      />

      {mode === 'recruiter' && (
        <div className="recruiter-pill">
          <span>
            Focus view — <strong>{profile.displayName}</strong>’s mastered skills · stored locally in your session
          </span>
          {profile.githubUsername && (
            <a
              href={`https://github.com/${profile.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: '#38bdf8',
                fontWeight: 500,
              }}
            >
              <GitHubIcon size={13} />@{profile.githubUsername}
            </a>
          )}
        </div>
      )}

      {selectedNode && selectedProgress && (
        <SkillInspector
          key={selectedNode.id}
          node={selectedNode}
          graph={ATLAS_GRAPH}
          profile={profile}
          progress={selectedProgress}
          mode={mode}
          onClose={() => setSelectedNodeId(null)}
          onSelectNode={handleFocusNode}
          onUpdateStatus={handleUpdateStatus}
          onUpdateNotes={handleUpdateNotes}
          onToggleCriterion={handleToggleCriterion}
          onAddProof={handleAddProof}
          onUpdateProofVerification={handleUpdateProofVerification}
          onRemoveProof={handleRemoveProof}
          onStartQuiz={(id) => setQuizNodeId(id)}
        />
      )}

      {quizNode && (
        <SkillQuizModal
          key={quizNode.id}
          node={quizNode}
          graph={ATLAS_GRAPH}
          proofs={quizProofs}
          sessionToken={githubSessionToken}
          onSessionTokenChange={setGithubSessionToken}
          nextPendingNode={nextPendingNode}
          onSelectNextPending={(nextId) => {
            handleFocusNode(nextId);
            setQuizNodeId(nextId);
          }}
          onCompleteQuiz={handleCompleteQuiz}
          onClose={() => setQuizNodeId(null)}
        />
      )}

      {githubModalOpen && (
        <GithubConnectModal
          graph={ATLAS_GRAPH}
          profile={profile}
          isFirstLaunch={!profile.onboardingDismissed && !profile.githubUsername}
          onClose={() => setGithubModalOpen(false)}
          onDismissOnboarding={handleDismissOnboarding}
          onApplySync={handleApplyGithubSync}
        />
      )}

      {portfolioOpen && (
        <PortfolioModal
          graph={ATLAS_GRAPH}
          profile={profile}
          mode={mode}
          onClose={() => setPortfolioOpen(false)}
          onUpdateProfileMeta={handleUpdateProfileMeta}
          onImportProfile={(imported) => setProfile(imported)}
          onAddProof={handleAddProof}
          onLoadDemo={() => setProfile({ ...DEMO_PROFILE, onboardingDismissed: true })}
          onResetBlank={() => setProfile({ ...BLANK_PROFILE, onboardingDismissed: true })}
          onJumpToNode={handleFocusNode}
          onJumpToDomain={handleJumpToDomain}
        />
      )}
    </main>
  );
}

export default App;
