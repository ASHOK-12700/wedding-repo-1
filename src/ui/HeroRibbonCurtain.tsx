import React, { useRef, useState } from 'react';
import { IntroPhase } from './GaneshaIntro';
import { LotusCrestSvg, TeluguToranamBorder } from './TeluguSvgMotifs';

interface Props {
  phase: IntroPhase;
  reducedMotion: boolean;
  onCutRibbon: () => void;
}

/**
 * Ceremonial crimson Kanjeevaram silk curtain with realistic pleated folds,
 * rose-gold sheen highlights, uninterrupted horizontal ribbon, and central brass
 * ceremonial shears clasp over the preserved Hero section.
 */
export const HeroRibbonCurtain: React.FC<Props> = ({ phase, reducedMotion, onCutRibbon }) => {
  const dragStartRef = useRef<number | null>(null);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);

  if (phase !== 'ribbon' && phase !== 'cutting') return null;

  const isCutting = phase === 'cutting';

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isCutting) return;
    dragStartRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartRef.current === null || isCutting) return;
    const dx = e.clientX - dragStartRef.current;
    const clamped = Math.max(-110, Math.min(110, dx));
    setDragOffsetPx(clamped);

    if (Math.abs(dx) >= 48) {
      dragStartRef.current = null;
      setDragOffsetPx(0);
      onCutRibbon();
    }
  };

  const handlePointerRelease = () => {
    dragStartRef.current = null;
    setDragOffsetPx(0);
  };

  return (
    <div
      id="hero-ribbon-curtain"
      className={`ribbon-curtain-stage ${isCutting ? 'is-cutting' : ''}`}
      role="region"
      aria-label="Ceremonial silk ribbon reveal"
    >
      {/* Left & Right Pleated Crimson-Maroon Kanjeevaram Silk Curtains */}
      <div className="silk-curtain silk-curtain-left" aria-hidden="true">
        <div className="silk-zari-edge silk-zari-edge-right" />
      </div>
      <div className="silk-curtain silk-curtain-right" aria-hidden="true">
        <div className="silk-zari-edge silk-zari-edge-left" />
      </div>

      {/* Overhead Mango-Leaf Valance */}
      <div className="ribbon-top-toran" aria-hidden="true">
        <TeluguToranamBorder className="valance-toran" />
      </div>

      {/* Uninterrupted Ceremonial Silk Ribbon & Compact Medallion Clasp */}
      <div
        className="ribbon-interaction-band"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerRelease}
        onPointerCancel={handlePointerRelease}
      >
        <div className="ribbon-strap ribbon-strap-left" aria-hidden="true" />
        <div className="ribbon-strap ribbon-strap-right" aria-hidden="true" />

        <div className="ribbon-medallion-stack">
          <div className="ribbon-editorial-banner">
            <LotusCrestSvg className="ribbon-crest" />
            <p className="ribbon-kicker">Shubha Pravesham</p>
          </div>

          <button
            type="button"
            className="btn-cut-ribbon"
            onClick={onCutRibbon}
            disabled={isCutting}
            aria-label="Cut ceremonial ribbon to unveil the wedding invitation"
            style={
              reducedMotion
                ? undefined
                : ({ transform: `translate3d(${dragOffsetPx * 0.55}px, 0, 0)` } as React.CSSProperties)
            }
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 42 26"
              fill="none"
              className="brass-shears-svg"
            >
              <circle cx="9" cy="7.5" r="4.5" stroke="#1E1410" strokeWidth="1.8" />
              <circle cx="9" cy="18.5" r="4.5" stroke="#1E1410" strokeWidth="1.8" />
              <path
                d="M13.5 9.2 L38 15.8 M13.5 16.8 L38 10.2"
                stroke="#1E1410"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <circle cx="20" cy="13" r="1.8" fill="#4A0E1C" />
            </svg>
            <span>Cut Ceremonial Ribbon</span>
          </button>

          <p className="ribbon-subtitle">
            {reducedMotion
              ? 'Press to untie the silk veil'
              : 'Drag across the silk ribbon or press to open'}
          </p>
        </div>
      </div>
    </div>
  );
};
