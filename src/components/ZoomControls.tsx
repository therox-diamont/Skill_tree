import React from 'react';
import { Compass, Maximize2, Minus, Plus } from 'lucide-react';

interface ZoomControlsProps {
  scale: number;
  drawerOpen: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitAtlas: () => void;
  onCenterCore: () => void;
}

export const ZoomControls: React.FC<ZoomControlsProps> = ({
  scale,
  drawerOpen,
  onZoomIn,
  onZoomOut,
  onFitAtlas,
  onCenterCore,
}) => {
  return (
    <div className={`zoom-controls ${drawerOpen ? 'drawer-open' : ''}`}>
      <div className="zoom-stack">
        <button
          type="button"
          id="zoom-in-btn"
          className="zoom-btn"
          title="Zoom in"
          aria-label="Zoom in"
          onClick={onZoomIn}
        >
          <Plus size={18} />
        </button>
        <button
          type="button"
          id="zoom-out-btn"
          className="zoom-btn"
          title="Zoom out"
          aria-label="Zoom out"
          onClick={onZoomOut}
        >
          <Minus size={18} />
        </button>
        <button
          type="button"
          id="fit-atlas-btn"
          className="zoom-btn"
          title="Fit full Atlas"
          aria-label="Fit full Atlas"
          onClick={onFitAtlas}
        >
          <Maximize2 size={15} />
        </button>
        <button
          type="button"
          id="center-core-btn"
          className="zoom-btn"
          title="Center on CS Fundamentals"
          aria-label="Center on CS Fundamentals"
          onClick={onCenterCore}
        >
          <Compass size={16} />
        </button>
      </div>
      <div className="zoom-readout">{Math.round(scale * 100)}%</div>
    </div>
  );
};
