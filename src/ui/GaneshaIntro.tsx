import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { HeroAmbientCanvas } from '../experience/HeroAmbientCanvas';
import { RenderMode } from '../state/scrollStore';
import { PetalAtmosphere } from './PetalAtmosphere';
import { LotusCrestSvg, MugguDividerSvg } from './TeluguSvgMotifs';

export type IntroPhase = 'locked' | 'opening-intro' | 'ribbon' | 'cutting' | 'opened';

interface Props {
  phase: IntroPhase;
  renderMode: RenderMode;
  reducedMotion: boolean;
  onOpenInvitation: () => void;
}

/**
 * Full-screen sculptural Lord Ganesha shrine opening invocation.
 * Blends the devotional sculpture into an emerald twilight sanctuary with animated brass diya flame
 * haloes, slow camera push-in, jasmine petals, and restrained golden embers.
 */
export const GaneshaIntro: React.FC<Props> = ({
  phase,
  renderMode,
  reducedMotion,
  onOpenInvitation,
}) => {
  const { couple, sceneVisuals } = WEDDING_CONFIG;
  const [imgLoaded, setImgLoaded] = useState(false);
  const [pointerShift, setPointerShift] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || phase !== 'locked') {
      setPointerShift({ x: 0, y: 0 });
      return;
    }
    const mq = window.matchMedia?.('(pointer: fine) and (hover: hover)');
    if (!mq?.matches) return;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 14;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 10;
      setPointerShift({ x: -nx, y: -ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [phase, reducedMotion]);

  if (phase !== 'locked' && phase !== 'opening-intro') return null;

  return (
    <div
      id="ganesha-intro"
      className={`ganesha-intro ${phase === 'opening-intro' ? 'is-dissolving' : ''}`}
      role="region"
      aria-label="Auspicious Lord Ganesha Opening Invocation"
    >
      {/* Atmospheric Emerald Temple Sanctuary & Soft Sunlit Prabhamandala Glow */}
      <div className="shrine-backplate-rays" aria-hidden="true" />
      <HeroAmbientCanvas enabled={renderMode === '3d'} reducedMotion={reducedMotion} />
      <PetalAtmosphere
        active={phase === 'locked'}
        reducedMotion={reducedMotion}
        variant="jasmine"
        count={12}
      />

      <div className="shrine-experience">
        {/* Seamless Sculptural Shrine Sanctuary (Feathered Mask blends idol natively into emerald mist) */}
        <div
          className="shrine-sanctum-stage"
          style={
            reducedMotion
              ? undefined
              : ({
                  transform: `translate3d(${pointerShift.x.toFixed(1)}px, ${pointerShift.y.toFixed(1)}px, 0)`,
                } as React.CSSProperties)
          }
        >
          <div className="shrine-halo-orb" aria-hidden="true" />

          <div className="shrine-mask-shell">
            <img
              src={sceneVisuals.ganeshaIntro}
              alt="Sculptural antique gold and ivory Chola heritage Lord Ganesha idol framed by jasmine garlands and glowing brass nilavilakku oil lamps"
              className={`shrine-idol-artwork ${imgLoaded ? 'is-loaded' : ''}`}
              width={864}
              height={1152}
              fetchPriority="high"
              onLoad={() => setImgLoaded(true)}
            />
            {/* Warm animated diya light flickers aligned with both sanctuary nilavilakku brass lamps */}
            <span className="shrine-diya-glow shrine-diya-left" aria-hidden="true" />
            <span className="shrine-diya-glow shrine-diya-right" aria-hidden="true" />
          </div>
        </div>

        {/* Devotional Invocation & Sanctuary Entry CTA */}
        <div className="shrine-invocation-footer">
          <LotusCrestSvg className="intro-crest-svg" />
          <h1 className="intro-sanskrit ed-title ed-mask-rise is-revealed">
            <span className="ed-mask-inner">{couple.ganeshaInvocationTitle}</span>
          </h1>
          <p className="intro-blessing ed-quote is-revealed">{couple.ganeshaInvocationSubtitle}</p>
          <MugguDividerSvg className="intro-divider" />

          <button
            type="button"
            className="btn-open-invitation"
            onClick={onOpenInvitation}
            disabled={phase === 'opening-intro'}
          >
            OPEN INVITATION
          </button>
        </div>
      </div>
    </div>
  );
};
