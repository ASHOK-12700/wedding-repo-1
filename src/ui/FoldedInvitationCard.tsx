import React, { useRef, useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { CountdownTimer } from './CountdownTimer';
import { GoldHeartLotusSvg, MugguDividerSvg } from './TeluguSvgMotifs';

interface Props {
  reducedMotion: boolean;
}

/**
 * Tactile Physical Gatefold Wedding Patrika.
 * Double-sided 3D hinged doors reveal the wedding countdown and separate ceremony schedule.
 */
export const FoldedInvitationCard: React.FC<Props> = ({ reducedMotion }) => {
  const { ceremony } = WEDDING_CONFIG;
  const [unfolded, setUnfolded] = useState(false);
  const [pullProgress, setPullProgress] = useState(0);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);

  const handleOpen = () => {
    setPullProgress(0);
    setUnfolded(true);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (unfolded) return;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || unfolded) return;
    const dx = Math.abs(e.clientX - dragStartRef.current.x);
    const dy = Math.abs(e.clientY - dragStartRef.current.y);
    const dist = Math.max(dx, dy);
    setPullProgress(Math.min(1, dist / 52));
    if (dist >= 44) {
      dragStartRef.current = null;
      handleOpen();
    }
  };

  const handlePointerEnd = () => {
    dragStartRef.current = null;
    if (!unfolded) setPullProgress(0);
  };

  const previewAngle = pullProgress * 32;

  return (
    <div
      className={`patrika-stage ${unfolded ? 'is-unfolded' : 'is-folded'}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
    >
      <div className="patrika-booklet">
        {/* Left & Right Double-Sided 3D Hinged Paper Doors */}
        <div
          className="patrika-door patrika-door-left"
          aria-hidden="true"
          style={
            !unfolded && !reducedMotion && previewAngle > 0
              ? { transform: `rotateY(-${previewAngle.toFixed(1)}deg)` }
              : undefined
          }
        >
          <div className="patrika-face patrika-face-front">
            <div className="patrika-foil-frame">
              <span className="patrika-corner patrika-corner-tl" />
              <span className="patrika-corner patrika-corner-bl" />
            </div>
            <span className="patrika-paper-bevel patrika-bevel-right" />
          </div>
          <div className="patrika-face patrika-face-back">
            <div className="patrika-inner-wing-etching" />
          </div>
        </div>

        <div
          className="patrika-door patrika-door-right"
          aria-hidden="true"
          style={
            !unfolded && !reducedMotion && previewAngle > 0
              ? { transform: `rotateY(${previewAngle.toFixed(1)}deg)` }
              : undefined
          }
        >
          <div className="patrika-face patrika-face-front">
            <div className="patrika-foil-frame">
              <span className="patrika-corner patrika-corner-tr" />
              <span className="patrika-corner patrika-corner-br" />
            </div>
            <span className="patrika-paper-bevel patrika-bevel-left" />
          </div>
          <div className="patrika-face patrika-face-back">
            <div className="patrika-inner-wing-etching" />
          </div>
        </div>

        {/* Center Wax Seal & Unfold Interaction Prompt */}
        {!unfolded && (
          <div className="patrika-sealed-overlay">
            <div className="patrika-wax-medallion" aria-hidden="true">
              <GoldHeartLotusSvg className="patrika-seal-svg" />
            </div>
            <p className="patrika-cover-kicker">Shubha Muhurtham Patrika</p>
            <h3 className="patrika-cover-title">Sacred Wedding Invitation</h3>
            <p className="patrika-cover-hint">
              {reducedMotion
                ? 'Press to unfold the embossed wedding invitation'
                : 'Drag outward across the fold or tap to open'}
            </p>
            <button type="button" className="btn-unfold-patrika" onClick={handleOpen}>
              Unfold Sacred Invitation
            </button>
          </div>
        )}

        {/* Open Interior Ivory Parchment Spread */}
        <div className="patrika-interior" aria-hidden={!unfolded}>
          <div className="patrika-heart-bloom">
            <div className="patrika-gold-aura" aria-hidden="true" />
            <GoldHeartLotusSvg className="patrika-expanded-heart" />
          </div>

          <span className="maroon-kicker">Wedding Muhurtham</span>
          <h3 className="patrika-inner-date">
            {ceremony.dateDisplay || 'Wedding Celebrations & Schedule'}
          </h3>
          {ceremony.timeDisplay && (
            <p className="patrika-inner-time">
              {ceremony.timeDisplay} ({ceremony.timezoneLabel})
            </p>
          )}
          <MugguDividerSvg className="divider-centered" />

          <div className="patrika-countdown-strip">
            <CountdownTimer />
          </div>

          <div className="editorial-schedule-columns">
            {ceremony.schedule.map((ev) => (
              <article key={ev.id} className="editorial-schedule-entry">
                <span className="schedule-overline">
                  {ev.id === 'reception' ? 'Evening Celebration' : 'Sacred Ceremony'}
                </span>
                <h4 className="schedule-title">{ev.title}</h4>
                <p className="schedule-datetime">
                  {ev.dateLabel} · {ev.timeLabel}
                </p>
                <p className="schedule-location">{ev.venueNote}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
