import React, { useEffect, useRef, useState } from 'react';
import { DOMAINS, getDomainColor } from '../data/domains';
import type { SkillNode, SkillStatus, UserProfile } from '../types/skill';
import { ATLAS_RINGS, ATLAS_WORLD_RADIUS, getAncestorPath, type AtlasGraph } from '../utils/atlasLayout';

export interface CameraState {
  x: number;
  y: number;
  scale: number;
}

export interface AtlasCanvasHandle {
  flyTo: (worldX: number, worldY: number, targetScale?: number) => void;
  zoomBy: (factor: number) => void;
  fitAtlas: () => void;
  getCamera: () => CameraState;
  getViewportWorldBounds: () => { minX: number; maxX: number; minY: number; maxY: number };
}

interface AtlasCanvasProps {
  graph: AtlasGraph;
  profile: UserProfile;
  selectedNodeId: string | null;
  statusFilter: 'all' | 'proven' | 'prevalidated' | 'learning';
  highlightProvenOnly: boolean;
  onSelectNode: (nodeId: string | null) => void;
  onCameraChange?: (cam: CameraState, viewportWidth: number, viewportHeight: number) => void;
  canvasHandleRef: React.MutableRefObject<AtlasCanvasHandle | null>;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  tint: string;
}

function generateStars(count: number): Star[] {
  const stars: Star[] = [];
  let seed = 42197;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const tints = ['#ffffff', '#dbeafe', '#fef3c7', '#e0e7ff', '#cbd5e1'];
  for (let i = 0; i < count; i++) {
    const angle = rand() * Math.PI * 2;
    const dist = Math.sqrt(rand()) * (ATLAS_WORLD_RADIUS * 1.48);
    stars.push({
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
      r: 0.7 + rand() * 1.6,
      baseAlpha: 0.14 + rand() * 0.45,
      phase: rand() * Math.PI * 2,
      tint: tints[Math.floor(rand() * tints.length)],
    });
  }
  return stars;
}

const STARS = generateStars(560);

const STATUS_LABELS: Record<SkillStatus, { label: string; color: string }> = {
  unexplored: { label: 'Unexplored', color: '#64748b' },
  learning: { label: 'Learning', color: '#fbbf24' },
  prevalidated: { label: 'Pre-Validated · Quiz Pending', color: '#c084fc' },
  proficient: { label: 'Proficient', color: '#38bdf8' },
  proven: { label: 'Proven', color: '#34d399' },
};

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawDiamond(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - r, y);
  ctx.closePath();
}

export const AtlasCanvas: React.FC<AtlasCanvasProps> = ({
  graph,
  profile,
  selectedNodeId,
  statusFilter,
  highlightProvenOnly,
  onSelectNode,
  onCameraChange,
  canvasHandleRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cameraRef = useRef<CameraState>({ x: 0, y: -30, scale: 0.24 });
  const targetCamRef = useRef<CameraState | null>(null);
  const sizeRef = useRef({ width: window.innerWidth, height: window.innerHeight });

  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, camX: 0, camY: 0 });
  const hoveredIdRef = useRef<string | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [hoveredInfo, setHoveredInfo] = useState<{
    node: SkillNode;
    screenX: number;
    screenY: number;
  } | null>(null);

  const propsRef = useRef({
    graph,
    profile,
    selectedNodeId,
    statusFilter,
    highlightProvenOnly,
    onCameraChange,
  });
  propsRef.current = {
    graph,
    profile,
    selectedNodeId,
    statusFilter,
    highlightProvenOnly,
    onCameraChange,
  };

  const computeFitScale = () => {
    const { width, height } = sizeRef.current;
    const minDim = Math.min(width, height);
    return Math.max(0.16, Math.min(0.42, (minDim * 0.88) / (ATLAS_WORLD_RADIUS * 2)));
  };

  useEffect(() => {
    const fit = computeFitScale();
    cameraRef.current = { x: 0, y: -20, scale: fit * 1.06 };
    propsRef.current.onCameraChange?.(cameraRef.current, sizeRef.current.width, sizeRef.current.height);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    canvasHandleRef.current = {
      flyTo: (worldX: number, worldY: number, targetScale?: number) => {
        const cur = cameraRef.current;
        targetCamRef.current = {
          x: worldX,
          y: worldY,
          scale: targetScale ?? Math.max(cur.scale, 1.12),
        };
      },
      zoomBy: (factor: number) => {
        const cur = targetCamRef.current ?? cameraRef.current;
        const nextScale = Math.max(0.16, Math.min(2.8, cur.scale * factor));
        targetCamRef.current = { x: cur.x, y: cur.y, scale: nextScale };
      },
      fitAtlas: () => {
        targetCamRef.current = { x: 0, y: 0, scale: computeFitScale() };
      },
      getCamera: () => ({ ...cameraRef.current }),
      getViewportWorldBounds: () => {
        const { width, height } = sizeRef.current;
        const cam = cameraRef.current;
        const halfW = width / (2 * cam.scale);
        const halfH = height / (2 * cam.scale);
        return {
          minX: cam.x - halfW,
          maxX: cam.x + halfW,
          minY: cam.y - halfH,
          maxY: cam.y + halfH,
        };
      },
    };
  }, [canvasHandleRef]);

  const screenToWorld = (sx: number, sy: number) => {
    const { width, height } = sizeRef.current;
    const cam = cameraRef.current;
    return {
      x: (sx - width / 2) / cam.scale + cam.x,
      y: (sy - height / 2) / cam.scale + cam.y,
    };
  };

  const findNodeAt = (worldX: number, worldY: number): SkillNode | null => {
    const cam = cameraRef.current;
    const hitPad = Math.max(6, 11 / cam.scale);
    let closest: SkillNode | null = null;
    let bestDistSq = Infinity;

    for (const node of propsRef.current.graph.nodes) {
      const r = node.nodeRadius + (node.tier === 'satellite' ? hitPad * 0.72 : hitPad);
      const dx = worldX - node.x;
      const dy = worldY - node.y;
      const dSq = dx * dx + dy * dy;
      if (dSq <= r * r && dSq < bestDistSq) {
        bestDistSq = dSq;
        closest = node;
      }
    }
    return closest;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      sizeRef.current = { width: w, height: h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      propsRef.current.onCameraChange?.(cameraRef.current, w, h);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;

    const render = (now: number) => {
      const { width, height } = sizeRef.current;
      const cam = cameraRef.current;
      const {
        graph: g,
        profile: prof,
        selectedNodeId: selId,
        statusFilter: filter,
        highlightProvenOnly: provenOnly,
      } = propsRef.current;

      if (targetCamRef.current) {
        const t = targetCamRef.current;
        const lerp = 0.14;
        cam.x += (t.x - cam.x) * lerp;
        cam.y += (t.y - cam.y) * lerp;
        cam.scale += (t.scale - cam.scale) * lerp;
        if (
          Math.abs(t.x - cam.x) < 0.4 &&
          Math.abs(t.y - cam.y) < 0.4 &&
          Math.abs(t.scale - cam.scale) < 0.001
        ) {
          cam.x = t.x;
          cam.y = t.y;
          cam.scale = t.scale;
          targetCamRef.current = null;
        }
        propsRef.current.onCameraChange?.(cam, width, height);
      }

      ctx.clearRect(0, 0, width, height);

      const focusId = hoveredIdRef.current ?? selId;
      const focusPath = focusId ? getAncestorPath(focusId, g) : null;
      const focusChildren = new Set<string>(focusId ? g.childrenMap[focusId] ?? [] : []);
      const focusSatellites = new Set<string>(focusId ? g.satellitesMap[focusId] ?? [] : []);
      const focusSynergies = new Set<string>(focusId ? g.synergyMap[focusId] ?? [] : []);

      const getStatus = (id: string): SkillStatus => prof.skills[id]?.status ?? 'unexplored';
      const getProofCount = (id: string): number => prof.skills[id]?.proofs?.length ?? 0;

      ctx.save();
      ctx.translate(width / 2, height / 2);
      ctx.scale(cam.scale, cam.scale);
      ctx.translate(-cam.x, -cam.y);

      const timeSec = now * 0.001;

      // 1. Subtle Ambient Domain Nebula Washes (9 sectors)
      for (const domain of DOMAINS) {
        const rad = (domain.angleDeg * Math.PI) / 180;
        const cx = Math.cos(rad) * 960;
        const cy = Math.sin(rad) * 960;
        const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 780);
        grad.addColorStop(0, hexToRgba(domain.color, 0.052));
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 780, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Starfield
      for (let i = 0; i < STARS.length; i++) {
        const s = STARS[i];
        const twinkle = 0.72 + 0.28 * Math.sin(timeSec * 1.4 + s.phase);
        ctx.fillStyle = s.tint;
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r / Math.max(0.45, Math.sqrt(cam.scale)), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 3. Concentric Astrolabe Rings & 9 Sector Divider Rays
      ctx.lineWidth = Math.max(0.8, 1.1 / cam.scale);
      for (let i = 0; i < ATLAS_RINGS.length; i++) {
        const r = ATLAS_RINGS[i];
        ctx.strokeStyle =
          i === ATLAS_RINGS.length - 1
            ? 'rgba(148, 163, 184, 0.14)'
            : 'rgba(148, 163, 184, 0.065)';
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Outer astrolabe degree tick marks
      const outerR = ATLAS_RINGS[ATLAS_RINGS.length - 1];
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = Math.max(0.7, 0.9 / cam.scale);
      for (let deg = 0; deg < 360; deg += 4) {
        const rad = (deg * Math.PI) / 180;
        const tickLen = deg % 40 === 0 ? 18 : deg % 20 === 0 ? 10 : 5;
        ctx.beginPath();
        ctx.moveTo(Math.cos(rad) * outerR, Math.sin(rad) * outerR);
        ctx.lineTo(Math.cos(rad) * (outerR + tickLen), Math.sin(rad) * (outerR + tickLen));
        ctx.stroke();
      }

      // 9 Radial Sector Divider Lines (at -110°, -70°, -30°, +10°, ...)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.085)';
      ctx.lineWidth = Math.max(0.7, 1 / cam.scale);
      for (let i = 0; i < DOMAINS.length; i++) {
        const rad = ((DOMAINS[i].angleDeg - 20) * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(Math.cos(rad) * 155, Math.sin(rad) * 155);
        ctx.lineTo(Math.cos(rad) * (outerR + 36), Math.sin(rad) * (outerR + 36));
        ctx.stroke();
      }

      // 4. Constellation Edges (primary, ring, satellite, synergy)
      for (let i = 0; i < g.edges.length; i++) {
        const edge = g.edges[i];
        const fromNode = g.nodeMap[edge.from];
        const toNode = g.nodeMap[edge.to];
        if (!fromNode || !toNode) continue;

        const fromStatus = getStatus(edge.from);
        const toStatus = getStatus(edge.to);
        const bothActive =
          (fromStatus === 'proven' || fromStatus === 'proficient') &&
          (toStatus === 'proven' || toStatus === 'proficient');

        const isFocusAncestorEdge = focusPath?.edgeKeys.has(`${edge.from}->${edge.to}`) ?? false;
        const isFocusChildEdge = focusId === edge.from && (focusChildren.has(edge.to) || focusSatellites.has(edge.to));
        const isFocusSynergy =
          edge.kind === 'synergy' &&
          focusId != null &&
          (edge.from === focusId || edge.to === focusId);

        if (edge.kind === 'synergy') {
          if (!isFocusSynergy && cam.scale < 0.56) continue;
          const midX = (fromNode.x + toNode.x) * 0.45;
          const midY = (fromNode.y + toNode.y) * 0.45;
          ctx.save();
          ctx.setLineDash([6 / cam.scale, 6 / cam.scale]);
          ctx.lineWidth = isFocusSynergy ? Math.max(1.8, 2.2 / cam.scale) : 0.9 / cam.scale;
          ctx.strokeStyle = isFocusSynergy
            ? 'rgba(250, 204, 21, 0.78)'
            : 'rgba(148, 163, 184, 0.075)';
          ctx.beginPath();
          ctx.moveTo(fromNode.x, fromNode.y);
          ctx.quadraticCurveTo(midX, midY, toNode.x, toNode.y);
          ctx.stroke();
          ctx.restore();
          continue;
        }

        const color = getDomainColor(edge.domainId);
        let alpha =
          edge.kind === 'satellite' ? 0.14 : edge.kind === 'ring' ? 0.14 : 0.21;
        let lineW =
          edge.kind === 'satellite'
            ? Math.max(0.6, 0.85 / cam.scale)
            : Math.max(0.85, 1.15 / cam.scale);

        if (bothActive && (edge.kind === 'primary' || edge.kind === 'satellite')) {
          alpha = edge.kind === 'satellite' ? 0.62 : 0.75;
          lineW = edge.kind === 'satellite' ? Math.max(1.1, 1.4 / cam.scale) : Math.max(1.6, 2.1 / cam.scale);
        }

        if (provenOnly && !bothActive) {
          alpha *= 0.22;
        }

        if (focusId) {
          if (isFocusAncestorEdge || isFocusChildEdge) {
            alpha = 0.95;
            lineW = edge.kind === 'satellite' ? Math.max(1.5, 1.9 / cam.scale) : Math.max(2.1, 2.6 / cam.scale);
          } else {
            alpha *= 0.32;
          }
        }

        ctx.strokeStyle = hexToRgba(color, alpha);
        ctx.lineWidth = lineW;
        ctx.beginPath();
        ctx.moveTo(fromNode.x, fromNode.y);
        ctx.lineTo(toNode.x, toNode.y);
        ctx.stroke();
      }

      // 5. Skill & Pro-Tool Satellite Nodes
      for (let i = 0; i < g.nodes.length; i++) {
        const node = g.nodes[i];
        const status = getStatus(node.id);
        const proofCount = getProofCount(node.id);
        const color = getDomainColor(node.domainId);

        const isSelected = node.id === selId;
        const isHovered = node.id === hoveredIdRef.current;
        const isInFocusPath = focusPath?.nodeIds.has(node.id) ?? false;
        const isDirectChild = focusChildren.has(node.id) || focusSatellites.has(node.id);
        const isSynergyPeer = focusSynergies.has(node.id);

        let dimFactor = 1;
        if (filter === 'proven' && status !== 'proven') dimFactor = 0.2;
        if (filter === 'prevalidated' && status !== 'prevalidated') dimFactor = 0.2;
        if (filter === 'learning' && status !== 'learning') dimFactor = 0.2;
        if (provenOnly && status !== 'proven' && node.tier !== 'origin') dimFactor = 0.18;
        if (focusId && !isInFocusPath && !isDirectChild && !isSynergyPeer && !isSelected) {
          dimFactor *= 0.4;
        }

        ctx.save();
        ctx.globalAlpha = dimFactor;

        const r = node.nodeRadius;

        // Origin Golden Sun Node
        if (node.tier === 'origin') {
          const pulse = 1 + 0.08 * Math.sin(timeSec * 2.2);
          const aura = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 3.8 * pulse);
          aura.addColorStop(0, 'rgba(254, 240, 138, 0.95)');
          aura.addColorStop(0.35, 'rgba(250, 204, 21, 0.38)');
          aura.addColorStop(1, 'rgba(250, 204, 21, 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(0, 0, r * 3.8 * pulse, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fde047';
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2);
          ctx.stroke();

          ctx.restore();
          continue;
        }

        // Glow bloom for Proven / Pre-Validated / Selected / Hovered
        if (status === 'proven' || status === 'prevalidated' || isHovered || isSelected) {
          const glowR = r * (isSelected || isHovered ? 3.2 : status === 'prevalidated' ? 2.7 : 2.5);
          const grad = ctx.createRadialGradient(node.x, node.y, r * 0.25, node.x, node.y, glowR);
          const glowHex = status === 'prevalidated' ? '#c084fc' : color;
          grad.addColorStop(
            0,
            hexToRgba(glowHex, status === 'proven' ? 0.55 : status === 'prevalidated' ? 0.46 : 0.4)
          );
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(node.x, node.y, glowR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Shape fill (diamond gem for Pro Tool satellites, circle for CS skill & subskill nodes)
        if (status === 'proven') {
          ctx.fillStyle = color;
        } else if (status === 'prevalidated') {
          ctx.fillStyle = 'rgba(192, 132, 252, 0.38)';
        } else if (status === 'proficient') {
          ctx.fillStyle = hexToRgba(color, 0.45);
        } else if (status === 'learning') {
          ctx.fillStyle = 'rgba(251, 191, 36, 0.2)';
        } else {
          ctx.fillStyle = '#090e1c';
        }

        const isToolDiamond = node.tier === 'satellite' && node.satelliteKind === 'tool';
        if (isToolDiamond) {
          drawDiamond(ctx, node.x, node.y, r * 1.18);
        } else {
          ctx.beginPath();
          ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        }
        ctx.fill();

        // Stroke
        ctx.strokeStyle =
          status === 'proven'
            ? '#f8fafc'
            : status === 'prevalidated'
              ? '#c084fc'
              : status === 'learning'
                ? '#fbbf24'
                : hexToRgba(
                    color,
                    node.tier === 'apex' || node.tier === 'gateway'
                      ? 0.92
                      : node.tier === 'satellite'
                        ? 0.55
                        : 0.68
                  );
        ctx.lineWidth =
          isSelected || isHovered
            ? Math.max(2, 2.3 / cam.scale)
            : status === 'prevalidated'
              ? 1.9
              : node.tier === 'apex'
                ? 2
                : node.tier === 'satellite'
                  ? 1.15
                  : 1.5;
        ctx.stroke();

        // Inner dot or Apex outer ring
        if (
          (status === 'proficient' || status === 'learning' || status === 'prevalidated') &&
          node.tier !== 'satellite'
        ) {
          ctx.fillStyle =
            status === 'prevalidated'
              ? '#e9d5ff'
              : status === 'learning'
                ? '#fbbf24'
                : '#f8fafc';
          ctx.beginPath();
          ctx.arc(node.x, node.y, r * 0.38, 0, Math.PI * 2);
          ctx.fill();
        } else if (node.tier === 'apex' && status === 'unexplored') {
          ctx.strokeStyle = hexToRgba(color, 0.32);
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 4.5, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Pre-Validated Pulsing Dashed Verification Ring (awaiting quiz) vs Golden Verified Proof Ring
        if (status === 'prevalidated') {
          ctx.save();
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 1.7;
          ctx.setLineDash([4.5, 3.5]);
          ctx.lineDashOffset = -timeSec * 10;
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 5, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (proofCount > 0) {
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 4.5, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Selection / Hover targeting reticle
        if (isSelected || isHovered) {
          ctx.strokeStyle = isSelected ? '#facc15' : '#f8fafc';
          ctx.lineWidth = Math.max(1.4, 1.8 / cam.scale);
          ctx.beginPath();
          ctx.arc(node.x, node.y, r + 7, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }

      // 6. Grand Serif Domain Headers around the 9-sector perimeter
      ctx.textBaseline = 'middle';
      const domainFontSize = Math.max(26, Math.min(48, 13 / cam.scale));
      ctx.font = `700 ${domainFontSize}px "Cinzel", Georgia, serif`;

      for (const domain of DOMAINS) {
        const rad = (domain.angleDeg * Math.PI) / 180;
        const cosA = Math.cos(rad);
        const sinA = Math.sin(rad);
        const labelR = Math.abs(cosA) > 0.72 ? 1710 : 1685;
        const lx = cosA * labelR;
        const ly = sinA * labelR;

        ctx.save();
        ctx.textAlign = cosA > 0.45 ? 'left' : cosA < -0.45 ? 'right' : 'center';
        ctx.shadowColor = hexToRgba(domain.color, 0.45);
        ctx.shadowBlur = 16;
        ctx.fillStyle = domain.color;
        ctx.fillText(domain.name, lx, ly);
        ctx.restore();
      }

      // 7. Smart Level-of-Detail (LOD) Node Labels
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      for (let i = 0; i < g.nodes.length; i++) {
        const node = g.nodes[i];
        const isSelected = node.id === selId;
        const isHovered = node.id === hoveredIdRef.current;
        const isFocusNeighbor =
          isSelected ||
          isHovered ||
          (focusId != null &&
            (focusChildren.has(node.id) ||
              focusSatellites.has(node.id) ||
              focusSynergies.has(node.id)));

        let labelAlpha = 0;
        let fontSize = Math.min(18, 10 / cam.scale);
        let labelText = node.shortName;

        if (node.tier === 'origin') {
          labelAlpha = 0.96;
          fontSize = Math.max(14, Math.min(34, 12 / cam.scale));
          labelText = 'Computer Science Fundamentals';
        } else if (node.tier === 'apex') {
          labelAlpha = 0.9;
          fontSize = Math.max(12, Math.min(24, 8.8 / cam.scale));
        } else if (node.tier === 'gateway' || node.tier === 'pillar' || node.tier === 'notable') {
          if (cam.scale >= 0.44 || isFocusNeighbor) {
            labelAlpha = isFocusNeighbor ? 0.98 : Math.min(0.88, (cam.scale - 0.4) * 3.2);
            fontSize = Math.max(10.5, Math.min(19, 10.2 / cam.scale));
          }
        } else if (node.tier === 'satellite') {
          if (cam.scale >= 1.02 || isFocusNeighbor) {
            labelAlpha = isFocusNeighbor ? 0.95 : Math.min(0.76, (cam.scale - 0.98) * 3.2);
            fontSize = Math.max(8.5, Math.min(11.5, 9.2 / cam.scale));
          }
        } else {
          if (cam.scale >= 0.78 || isFocusNeighbor) {
            labelAlpha = isFocusNeighbor ? 0.98 : Math.min(0.84, (cam.scale - 0.74) * 3.5);
            fontSize = Math.max(9.5, Math.min(14.5, 9.8 / cam.scale));
          }
        }

        if (labelAlpha <= 0.02) continue;

        const status = getStatus(node.id);
        if (provenOnly && status !== 'proven' && node.tier !== 'origin' && node.tier !== 'apex' && !isFocusNeighbor) {
          labelAlpha *= 0.25;
        }
        if (focusId && !isFocusNeighbor && !(focusPath?.nodeIds.has(node.id)) && node.tier !== 'origin') {
          labelAlpha *= 0.3;
        }

        ctx.save();
        ctx.globalAlpha = labelAlpha;
        ctx.font = `${node.tier === 'origin' || isSelected || isHovered ? 600 : 500} ${fontSize}px ${
          node.tier === 'satellite' && node.satelliteKind === 'tool'
            ? '"JetBrains Mono", monospace'
            : '"Inter", sans-serif'
        }`;

        const offsetY = node.nodeRadius + Math.max(5, 6 / cam.scale);
        const tx = node.x;
        const ty = node.y + offsetY;

        ctx.lineWidth = Math.max(2.6, 3.2 / cam.scale);
        ctx.strokeStyle = 'rgba(6, 9, 19, 0.9)';
        ctx.lineJoin = 'round';
        ctx.strokeText(labelText, tx, ty);

        ctx.fillStyle =
          node.tier === 'origin'
            ? '#fef9c3'
            : isSelected || isHovered
              ? '#ffffff'
              : node.tier === 'satellite' && node.satelliteKind === 'tool'
                ? '#e2e8f0'
                : status === 'proven'
                  ? '#f8fafc'
                  : '#cbd5e1';
        ctx.fillText(labelText, tx, ty);
        ctx.restore();
      }

      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchRef = useRef<{ dist: number; scale: number; midX: number; midY: number } | null>(null);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    targetCamRef.current = null;
    (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 2) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchRef.current = {
        dist: Math.max(1, dist),
        scale: cameraRef.current.scale,
        midX: (pts[0].x + pts[1].x) / 2,
        midY: (pts[0].y + pts[1].y) / 2,
      };
      draggingRef.current = false;
      dragMovedRef.current = true;
      setIsDragging(false);
      return;
    }

    draggingRef.current = true;
    dragMovedRef.current = false;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      camX: cameraRef.current.x,
      camY: cameraRef.current.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    if (activePointersRef.current.has(e.pointerId)) {
      activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointersRef.current.size === 2 && pinchRef.current) {
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const midX = (pts[0].x + pts[1].x) / 2 - rect.left;
      const midY = (pts[0].y + pts[1].y) / 2 - rect.top;

      const cam = cameraRef.current;
      const before = screenToWorld(midX, midY);
      const nextScale = Math.max(0.16, Math.min(2.8, pinchRef.current.scale * (dist / pinchRef.current.dist)));
      cam.scale = nextScale;
      const { width, height } = sizeRef.current;
      cam.x = before.x - (midX - width / 2) / nextScale;
      cam.y = before.y - (midY - height / 2) / nextScale;
      propsRef.current.onCameraChange?.(cam, width, height);
      return;
    }

    if (draggingRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      if (Math.hypot(dx, dy) > 4) {
        dragMovedRef.current = true;
      }
      const cam = cameraRef.current;
      cam.x = dragStartRef.current.camX - dx / cam.scale;
      cam.y = dragStartRef.current.camY - dy / cam.scale;
      propsRef.current.onCameraChange?.(cam, sizeRef.current.width, sizeRef.current.height);
      if (hoveredInfo) setHoveredInfo(null);
      return;
    }

    const world = screenToWorld(sx, sy);
    const hit = findNodeAt(world.x, world.y);
    const nextId = hit?.id ?? null;
    hoveredIdRef.current = nextId;

    if (hit) {
      setHoveredInfo({ node: hit, screenX: e.clientX, screenY: e.clientY });
    } else if (hoveredInfo) {
      setHoveredInfo(null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchRef.current = null;
    }
    if ((e.currentTarget as HTMLCanvasElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLCanvasElement).releasePointerCapture(e.pointerId);
    }
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);

    if (!dragMovedRef.current) {
      const rect = e.currentTarget.getBoundingClientRect();
      const world = screenToWorld(e.clientX - rect.left, e.clientY - rect.top);
      const hit = findNodeAt(world.x, world.y);
      onSelectNode(hit ? hit.id : null);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    targetCamRef.current = null;
    const rect = e.currentTarget.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;

    const cam = cameraRef.current;
    const before = screenToWorld(sx, sy);
    const zoomFactor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
    const nextScale = Math.max(0.16, Math.min(2.8, cam.scale * zoomFactor));
    cam.scale = nextScale;

    const { width, height } = sizeRef.current;
    cam.x = before.x - (sx - width / 2) / nextScale;
    cam.y = before.y - (sy - height / 2) / nextScale;

    propsRef.current.onCameraChange?.(cam, width, height);
  };

  const handlePointerLeave = () => {
    hoveredIdRef.current = null;
    setHoveredInfo(null);
  };

  const hoveredProgress = hoveredInfo ? profile.skills[hoveredInfo.node.id] : undefined;
  const hoveredStatus: SkillStatus = hoveredProgress?.status ?? 'unexplored';
  const hoveredProofs = hoveredProgress?.proofs?.length ?? 0;

  return (
    <div className="atlas-canvas-wrap">
      <canvas
        ref={canvasRef}
        id="cs-atlas-canvas"
        className={`atlas-canvas ${isDragging ? 'is-dragging' : ''} ${hoveredInfo ? 'is-hovering' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onWheel={handleWheel}
      />

      {hoveredInfo && !isDragging && (
        <div
          className="atlas-tooltip"
          style={{
            left: Math.min(window.innerWidth - 310, hoveredInfo.screenX),
            top: Math.max(96, Math.min(window.innerHeight - 100, hoveredInfo.screenY)),
          }}
        >
          <div className="atlas-tooltip-top">
            <span
              className="atlas-tooltip-domain"
              style={{ color: getDomainColor(hoveredInfo.node.domainId) }}
            >
              {hoveredInfo.node.branchName ?? 'Computer Science Core'}
            </span>
            <span className="atlas-tooltip-tier">
              {hoveredInfo.node.tier === 'satellite'
                ? hoveredInfo.node.satelliteKind === 'tool'
                  ? 'Pro Tool'
                  : 'Sub-Skill'
                : hoveredInfo.node.tier}
            </span>
          </div>
          <div className="atlas-tooltip-title">{hoveredInfo.node.name}</div>
          <div className="atlas-tooltip-desc">{hoveredInfo.node.description}</div>
          <div className="atlas-tooltip-footer">
            <span style={{ color: STATUS_LABELS[hoveredStatus].color, fontWeight: 600 }}>
              ● {STATUS_LABELS[hoveredStatus].label}
            </span>
            <span style={{ color: hoveredProofs > 0 ? '#facc15' : '#94a3b8' }}>
              {hoveredProofs > 0
                ? `${hoveredProofs} Proof${hoveredProofs > 1 ? 's' : ''}`
                : `${hoveredInfo.node.challenges.length} Challenges`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
