import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { RenderMode } from '../state/scrollStore';
import { EditorialQuote, EditorialTitle } from './EditorialText';
import { PetalAtmosphere } from './PetalAtmosphere';
import {
  BrassNilavilakkuSvg,
  HangingBrassBellsSvg,
  MugguDividerSvg,
  TemplePillarFrameSvg,
} from './TeluguSvgMotifs';

interface Props {
  renderMode: RenderMode;
  reducedMotion: boolean;
}

/**
 * Architectural 2.5D Wedding Procession Experience.
 */
export const ProcessionCorridorStage: React.FC<Props> = ({ renderMode, reducedMotion }) => {
  const { couple, sceneVisuals, renderedAssets } = WEDDING_CONFIG;

  return (
    <section
      id="section-journey"
      className={`procession-section ${reducedMotion ? 'is-calm' : ''}`}
      aria-labelledby="heading-journey"
    >
      {/* Full-Bleed Colonnade Architecture with Subtle Scroll Push-In */}
      <div className="procession-full-bg" aria-hidden="true">
        <img
          src={sceneVisuals.journeyColonnade}
          alt="Illuminated South Indian palace colonnade corridor lined with carved pillars, marigold garlands, brass lamps, and hanging temple bells"
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          className="procession-corridor-img"
        />
        <div className="procession-cinema-scrim" />
      </div>

      {/* Layered Foreground Carved Pillars, Hanging Bells & CC0 Heritage Lanterns */}
      <div className="procession-depth-frame" aria-hidden="true">
        <TemplePillarFrameSvg className="procession-pillar procession-pillar-left" />
        <TemplePillarFrameSvg className="procession-pillar procession-pillar-right" />
        <HangingBrassBellsSvg className="procession-bells-left" />
        <HangingBrassBellsSvg className="procession-bells-right" />
        <img src={renderedAssets.corridorLantern} alt="" className="procession-lantern procession-lantern-left" />
        <img src={renderedAssets.corridorLantern} alt="" className="procession-lantern procession-lantern-right" />

        <div className="procession-floor-lamps">
          <div className="closing-lamp-unit">
            <span className="closing-lamp-glow" />
            <BrassNilavilakkuSvg className="closing-lamp-svg" />
          </div>
          <div className="closing-lamp-unit">
            <span className="closing-lamp-glow closing-lamp-glow-alt" />
            <BrassNilavilakkuSvg className="closing-lamp-svg" />
          </div>
        </div>
      </div>

      <PetalAtmosphere
        active={renderMode === '3d'}
        reducedMotion={reducedMotion}
        variant="gold"
        count={10}
      />

      {/* Open Floating Narrative Overlay Over Illuminated Floor Perspective */}
      <div className="section-shell procession-narrative-shell">
        <span className="gold-kicker">Wedding Procession</span>
        <EditorialTitle
          as="h2"
          id="heading-journey"
          text="Walk Toward the Kalyana Mandapam"
          className="serif-heading-light procession-title"
          variant="word-stagger"
        />
        <p className="procession-subline">
          Nadaswaram &amp; Thavil echo through flower-draped granite colonnades lit with brass
          deepams
        </p>
        <MugguDividerSvg className="divider-centered" />
        <EditorialQuote
          text={`“${couple.journeyQuote}”`}
          className="procession-editorial-quote"
        />
      </div>
    </section>
  );
};
