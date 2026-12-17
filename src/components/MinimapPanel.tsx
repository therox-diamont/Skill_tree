import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Compass } from 'lucide-react';
import { DOMAINS, getDomainColor } from '../data/domains';
import type { UserProfile } from '../types/skill';
import { ATLAS_WORLD_RADIUS, type AtlasGraph } from '../utils/atlasLayout';
import type { CameraState } from './AtlasCanvas';

interface MinimapPanelProps {
  graph: AtlasGraph;
  profile: UserProfile;
  cameraRef: React.MutableRefObject<{ cam: CameraState; w: number; h: number }>;
  onNavigateWorld: (worldX: number, worldY: number, scale?: number) => void;
}

export const MinimapPanel: React.FC<MinimapPanelProps> = ({
  graph,
  profile,
  cameraRef,
  onNavigateWorld,
}) => {
  const [tab, setTab] = useState<'interactive' | 'branches'>('interactive');
  const [collapsed, setCollapsed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef(false);

  const profileRef = useRef(profile);
  profileRef.current = profile;

  // Render live 2D minimap with yellow viewport rectangle (matching user sketch!)
  useEffect(() => {
    if (collapsed || tab !== 'interactive') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 232;
    const height = 198;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height / 2;
    const miniScale = (Math.min(width, height) * 0.45) / ATLAS_WORLD_RADIUS;

    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle guide ring
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.arc(cx, cy, 1580 * miniScale, 0, Math.PI * 2);
      ctx.stroke();

      // Draw all nodes as crisp colored dots
      const skills = profileRef.current.skills;
      for (let i = 0; i < graph.nodes.length; i++) {
        const node = graph.nodes[i];
        const status = skills[node.id]?.status ?? 'unexplored';
        const nx = cx + node.x * miniScale;
        const ny = cy + node.y * miniScale;
        const color = getDomainColor(node.domainId);

        ctx.fillStyle = status === 'prevalidated' ? '#c084fc' : color;
        ctx.globalAlpha =
          node.tier === 'origin' || status === 'proven' || status === 'prevalidated' ? 1 : 0.48;
        const dotR =
          node.tier === 'origin'
            ? 3.2
            : node.tier === 'apex'
              ? 2.1
              : status === 'proven' || status === 'prevalidated'
                ? 1.9
                : 1.3;
        ctx.beginPath();
        ctx.arc(nx, ny, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Draw current viewport frame in golden yellow (signature detail from sketch!)
      const { cam, w, h } = cameraRef.current;
      if (w > 0 && h > 0 && cam.scale > 0) {
        const halfW = w / (2 * cam.scale);
        const halfH = h / (2 * cam.scale);
        const rx = cx + (cam.x - halfW) * miniScale;
        const ry = cy + (cam.y - halfH) * miniScale;
        const rw = halfW * 2 * miniScale;
        const rh = halfH * 2 * miniScale;

        ctx.fillStyle = 'rgba(250, 204, 21, 0.08)';
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(rx, ry, rw, rh);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [collapsed, tab, graph, cameraRef]);

  const jumpFromPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const miniScale = (Math.min(rect.width, rect.height) * 0.45) / ATLAS_WORLD_RADIUS;
    const worldX = (px - cx) / miniScale;
    const worldY = (py - cy) / miniScale;
    onNavigateWorld(worldX, worldY, cameraRef.current.cam.scale);
  };

  return (
    <aside className={`minimap-panel ${collapsed ? 'is-collapsed' : ''}`} aria-label="Atlas navigation">
      <div className="minimap-header">
        <div className="minimap-tabs">
          <button
            type="button"
            id="minimap-tab-interactive"
            className={`minimap-tab ${tab === 'interactive' ? 'is-active' : ''}`}
            onClick={() => {
              setTab('interactive');
              setCollapsed(false);
            }}
          >
            Interactive
          </button>
          <button
            type="button"
            id="minimap-tab-branches"
            className={`minimap-tab ${tab === 'branches' ? 'is-active' : ''}`}
            onClick={() => {
              setTab('branches');
              setCollapsed(false);
            }}
          >
            Branches
          </button>
        </div>
        <button
          type="button"
          className="icon-mini-btn"
          title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
          onClick={() => setCollapsed((c) => !c)}
        >
          {collapsed ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
      </div>

      {!collapsed && tab === 'interactive' && (
        <div className="minimap-canvas-box">
          <canvas
            ref={canvasRef}
            id="atlas-minimap-canvas"
            className="minimap-canvas"
            onPointerDown={(e) => {
              draggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              jumpFromPointer(e);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) jumpFromPointer(e);
            }}
            onPointerUp={(e) => {
              draggingRef.current = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
          />
        </div>
      )}

      {!collapsed && tab === 'branches' && (
        <div className="branches-list">
          <button
            type="button"
            className="branch-domain-btn"
            onClick={() => onNavigateWorld(0, 0, 0.72)}
          >
            <span className="branch-domain-left">
              <Compass size={13} color="#facc15" />
              <span className="branch-domain-name">CS Core Origin</span>
            </span>
            <span className="branch-domain-count">Center</span>
          </button>
          {DOMAINS.map((domain) => {
            const domainNodes = graph.nodes.filter((n) => n.domainId === domain.id);
            const provenCount = domainNodes.filter(
              (n) => profile.skills[n.id]?.status === 'proven'
            ).length;
            const rad = (domain.angleDeg * Math.PI) / 180;
            const targetX = Math.cos(rad) * 760;
            const targetY = Math.sin(rad) * 760;

            return (
              <button
                key={domain.id}
                type="button"
                className="branch-domain-btn"
                onClick={() => onNavigateWorld(targetX, targetY, 0.74)}
              >
                <span className="branch-domain-left">
                  <span className="search-dot" style={{ background: domain.color }} />
                  <span className="branch-domain-name">{domain.shortName}</span>
                </span>
                <span className="branch-domain-count">
                  {provenCount}/{domainNodes.length}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </aside>
  );
};
