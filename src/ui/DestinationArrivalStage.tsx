import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { scrollToSection } from '../state/scrollStore';
import { EditorialTitle } from './EditorialText';
import {
  MugguDividerSvg,
  TemplePillarFrameSvg,
} from './TeluguSvgMotifs';

interface Props {
  reducedMotion: boolean;
}

/**
 * Open-Vista 2.5D Courtyard Wedding Destination section.
 * Uses architectural carved pillars and CC0 heritage lanterns without redundant green threads.
 */
export const DestinationArrivalStage: React.FC<Props> = ({ reducedMotion }) => {
  const { venue, sceneVisuals, renderedAssets } = WEDDING_CONFIG;
  const venueTitle = venue.name || 'Venue Details';
  const venueRegion = venue.cityRegion || '';

  return (
    <section
      id="section-venue"
      className={`section-destination ${reducedMotion ? 'is-calm' : ''}`}
      aria-labelledby="heading-venue"
    >
      {/* Layer 1: Vivid Parallax Destination Courtyard Photography */}
      <div className="dest-backdrop-layer" aria-hidden="true">
        <img
          src={sceneVisuals.venueCourtyard}
          alt="South Indian heritage palace courtyard illuminated by brass oil lamps around a still reflecting pool at dusk"
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          className="dest-courtyard-img"
        />
        <div className="dest-vignette-overlay" />
      </div>

      {/* Layer 2: Outer Sandstone Pillars & CC0 Heritage Lanterns */}
      <div className="dest-foreground-arch" aria-hidden="true">
        <TemplePillarFrameSvg className="dest-pillar dest-pillar-left" />
        <TemplePillarFrameSvg className="dest-pillar dest-pillar-right" />
        <img src={renderedAssets.corridorLantern} alt="" className="scene-lantern scene-lantern-left" />
        <img src={renderedAssets.corridorLantern} alt="" className="scene-lantern scene-lantern-right" />
      </div>

      {/* Layer 3: Warm Courtyard Oil Lamp Flickers */}
      <span className="dest-lamp-halo dest-lamp-left" aria-hidden="true" />
      <span className="dest-lamp-halo dest-lamp-right" aria-hidden="true" />

      {/* Layer 4: Integrated Editorial Typography Over Lower Courtyard Threshold */}
      <div className="section-shell dest-editorial-band">
        <span className="gold-kicker">Wedding Destination</span>
        <EditorialTitle
          as="h2"
          id="heading-venue"
          text={venueTitle}
          className="dest-editorial-title"
          variant="mask-rise"
        />
        {venueRegion && <p className="dest-editorial-region">{venueRegion}</p>}
        <MugguDividerSvg className="divider-centered" />
        <p className="dest-editorial-copy">{venue.hospitalityNote}</p>
        {venue.address && venue.address !== `${venueTitle}, ${venueRegion}` && (
          <p className="dest-editorial-address">{venue.address}</p>
        )}

        <div className="block-actions">
          <button
            type="button"
            className="btn-champagne"
            onClick={() => scrollToSection('section-details')}
          >
            View Wedding Details ↓
          </button>
        </div>
      </div>
    </section>
  );
};
