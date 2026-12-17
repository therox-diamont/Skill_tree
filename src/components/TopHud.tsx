import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Briefcase, Download, FolderGit2, Monitor, Pencil, Search, X } from 'lucide-react';
import { getDomainColor, getDomainLabel } from '../data/domains';
import type { SkillNode, UserProfile } from '../types/skill';
import type { AtlasGraph } from '../utils/atlasLayout';
import { usePwaInstall } from '../utils/pwa';
import { GitHubIcon } from './GitHubIcon';

interface TopHudProps {
  graph: AtlasGraph;
  profile: UserProfile;
  mode: 'edit' | 'recruiter';
  statusFilter: 'all' | 'proven' | 'prevalidated' | 'learning';
  onModeChange: (mode: 'edit' | 'recruiter') => void;
  onStatusFilterChange: (filter: 'all' | 'proven' | 'prevalidated' | 'learning') => void;
  onSelectSearchNode: (node: SkillNode) => void;
  onOpenGithubConnect: () => void;
  onOpenPortfolio: () => void;
}

export const TopHud: React.FC<TopHudProps> = ({
  graph,
  profile,
  mode,
  statusFilter,
  onModeChange,
  onStatusFilterChange,
  onSelectSearchNode,
  onOpenGithubConnect,
  onOpenPortfolio,
}) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const { canInstall, isDesktopApp, triggerInstall } = usePwaInstall();

  // Global "/" or Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')
      ) {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  // Close search dropdown on outside click
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (shellRef.current && !shellRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', onMouseDown);
    return () => window.removeEventListener('mousedown', onMouseDown);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return graph.nodes
      .filter(
        (n) =>
          n.name.toLowerCase().includes(q) ||
          n.shortName.toLowerCase().includes(q) ||
          n.tools.some((t) => t.toLowerCase().includes(q)) ||
          n.tags.some((t) => t.toLowerCase().includes(q)) ||
          (n.branchName?.toLowerCase().includes(q) ?? false)
      )
      .slice(0, 16);
  }, [graph.nodes, query]);

  const stats = useMemo(() => {
    let proven = 0;
    let pending = 0;
    let totalProofs = 0;
    for (const node of graph.nodes) {
      const entry = profile.skills[node.id];
      if (entry?.status === 'proven') proven += 1;
      else if (entry?.status === 'prevalidated') pending += 1;
      totalProofs += entry?.proofs?.length ?? 0;
    }
    return {
      proven,
      pending,
      total: graph.nodes.length,
      totalProofs,
      pct: Math.round((proven / graph.nodes.length) * 100),
    };
  }, [graph.nodes, profile.skills]);

  const handleSelect = (node: SkillNode) => {
    onSelectSearchNode(node);
    setOpen(false);
    setQuery('');
  };

  return (
    <header className="top-hud">
      {/* Left: Brand & Search */}
      <div className="top-hud-group">
        <div className="hud-pill brand-mark">
          <span className="brand-orb" aria-hidden="true" />
          <h1 className="brand-title">CS ATLAS</h1>
          <span className="brand-sub">{stats.total} Nodes</span>
        </div>

        <div className="search-shell" ref={shellRef}>
          <div className="search-input-wrap">
            <Search size={14} color="#94a3b8" />
            <input
              ref={inputRef}
              id="skill-search-input"
              type="text"
              className="search-input"
              placeholder="Search skills & tools (Jira, Raft)..."
              value={query}
              onFocus={() => setOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIdx(0);
                setOpen(true);
              }}
              onKeyDown={(e) => {
                if (!results.length) return;
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveIdx((i) => (i + 1) % results.length);
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveIdx((i) => (i - 1 + results.length) % results.length);
                } else if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSelect(results[activeIdx]);
                }
              }}
            />
            {query ? (
              <button
                type="button"
                className="icon-mini-btn"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                <X size={13} />
              </button>
            ) : (
              <span className="kbd-hint">/</span>
            )}
          </div>

          {open && query.trim().length > 0 && (
            <div className="search-results" role="listbox">
              {results.length === 0 ? (
                <div className="search-empty">No skill matched “{query}”</div>
              ) : (
                results.map((node, idx) => {
                  const status = profile.skills[node.id]?.status ?? 'unexplored';
                  return (
                    <button
                      key={node.id}
                      type="button"
                      className={`search-item ${idx === activeIdx ? 'is-active' : ''}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => handleSelect(node)}
                    >
                      <span className="search-item-main">
                        <span
                          className="search-dot"
                          style={{ background: getDomainColor(node.domainId) }}
                        />
                        <span>
                          <span className="search-item-name" style={{ display: 'block' }}>
                            {node.name}
                          </span>
                          <span className="search-item-meta">
                            {getDomainLabel(node.domainId)} · {node.tier}
                          </span>
                        </span>
                      </span>
                      {status === 'proven' && (
                        <span className="tag-chip" style={{ color: '#34d399' }}>
                          Proven
                        </span>
                      )}
                      {status === 'prevalidated' && (
                        <span className="tag-chip" style={{ color: '#c084fc' }}>
                          Quiz Pending
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right: Filter, Progress, Mode Switch, Portfolio */}
      <div className="top-hud-group">
        <div className="filter-group" role="group" aria-label="Filter nodes by status">
          <button
            type="button"
            className={`seg-btn ${statusFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => onStatusFilterChange('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`seg-btn ${statusFilter === 'proven' ? 'is-active' : ''}`}
            onClick={() => onStatusFilterChange('proven')}
          >
            Proven
          </button>
          <button
            type="button"
            id="filter-pending-btn"
            className={`seg-btn ${statusFilter === 'prevalidated' ? 'is-active' : ''}`}
            style={
              stats.pending > 0 && statusFilter !== 'prevalidated'
                ? { color: '#d8b4fe' }
                : undefined
            }
            onClick={() => onStatusFilterChange('prevalidated')}
            title="Show skills pre-validated via GitHub awaiting Verification Quiz"
          >
            Pending{stats.pending > 0 ? ` (${stats.pending})` : ''}
          </button>
          <button
            type="button"
            className={`seg-btn ${statusFilter === 'learning' ? 'is-active' : ''}`}
            onClick={() => onStatusFilterChange('learning')}
          >
            Learning
          </button>
        </div>

        <div className="hud-pill progress-pill" title="Proven skills across the entire Atlas">
          <span className="progress-stat">
            <strong>{stats.proven}</strong>
            <span style={{ color: '#64748b' }}>/ {stats.total}</span>
          </span>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${Math.max(3, stats.pct)}%` }} />
          </div>
        </div>

        <div className="filter-group" role="group" aria-label="Workspace mode">
          <button
            type="button"
            id="mode-edit-btn"
            className={`seg-btn is-gold ${mode === 'edit' ? 'is-active' : ''}`}
            onClick={() => onModeChange('edit')}
          >
            <Pencil size={12} />
            Edit
          </button>
          <button
            type="button"
            id="mode-recruiter-btn"
            className={`seg-btn is-gold ${mode === 'recruiter' ? 'is-active' : ''}`}
            onClick={() => onModeChange('recruiter')}
            title="Highlight only your mastered skills to see where you stand"
          >
            <Briefcase size={12} />
            Focus
          </button>
        </div>

        {canInstall && (
          <button
            type="button"
            id="pwa-install-btn"
            className="hud-btn"
            onClick={() => {
              void triggerInstall();
            }}
            title="Install CS Atlas as a standalone app"
          >
            <Download size={14} color="#34d399" />
            <span>Install App</span>
          </button>
        )}

        {isDesktopApp && (
          <div className="hud-pill" style={{ padding: '0 10px', fontSize: 11, color: '#34d399' }} title="Running inside dedicated CS Atlas Desktop App">
            <Monitor size={13} />
            <span>Desktop</span>
          </div>
        )}

        <button
          type="button"
          id="connect-github-btn"
          className="hud-btn"
          onClick={onOpenGithubConnect}
          title="Connect your GitHub account and auto-map repositories to your Atlas"
        >
          <GitHubIcon size={14} color={profile.githubUsername ? '#34d399' : '#38bdf8'} />
          <span>{profile.githubUsername ? `@${profile.githubUsername}` : 'Connect GitHub'}</span>
        </button>

        <button
          type="button"
          id="open-portfolio-btn"
          className="hud-btn"
          onClick={onOpenPortfolio}
        >
          <FolderGit2 size={14} color="#facc15" />
          <span>Proofs ({stats.totalProofs})</span>
        </button>
      </div>
    </header>
  );
};
