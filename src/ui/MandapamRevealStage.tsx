import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { EditorialQuote, EditorialTitle } from './EditorialText';
import {
  HangingBrassBellsSvg,
  LotusCrestSvg,
  MugguDividerSvg,
  TemplePillarFrameSvg,
} from './TeluguSvgMotifs';

interface Props {
  reducedMotion: boolean;
  onOpenMemories: () => void;
}

/**
 * Grand Telugu Kalyana Mandapam & Couple Celebration section.
 * Keeps the central four-pillar ceremonial offering setup (Kalasham, banana leaves,
 * coconuts, fruits, betel leaves, jasmine, marigolds & deepams) clearly open to view,
 * removing redundant green hanging threads and framing the sanctuary with CC0 brass urns & vessels.
 */
export const MandapamRevealStage: React.FC<Props> = ({ reducedMotion, onOpenMemories }) => {
  const { couple, portraits, sceneVisuals, renderedAssets } = WEDDING_CONFIG;

  const coupleTitle =
    couple.brideName && couple.groomName
      ? `${couple.brideName} & ${couple.groomName}`
      : 'United in Grace & Tradition';

  return (
    <section
      id="section-couple"
      className={`mandapam-grand-section ${reducedMotion ? 'is-calm' : ''}`}
      aria-labelledby="heading-couple"
    >
      {/* Clear Enriched Architectural Kalyana Mandapam Photography Backdrop */}
      <div className="scene-photo-backdrop mandap-backdrop" aria-hidden="true">
        <img
          src={sceneVisuals.mandapStage}
          alt="Traditional four-pillar sandstone Telugu Kalyana Mandapam prepared for the ceremony with Pournakumbham kalasham, banana leaf offerings, jasmine, marigolds, brass bells, and oil lamps"
          width={1344}
          height={756}
          loading="lazy"
          decoding="async"
          className="mandap-approach-img"
        />
        <div className="backdrop-scrim mandap-scrim" />
      </div>

      {/* Outer Sandstone Portals, Swaying Brass Bells & Palace Chandeliers (Zero green threads) */}
      <TemplePillarFrameSvg className="mandap-pillar-portal mandap-pillar-left" />
      <TemplePillarFrameSvg className="mandap-pillar-portal mandap-pillar-right" />
      <HangingBrassBellsSvg className="mandap-bells-left" />
      <HangingBrassBellsSvg className="mandap-bells-right" />
      <span className="mandap-lamp-spark mandap-spark-1" aria-hidden="true" />
      <span className="mandap-lamp-spark mandap-spark-2" aria-hidden="true" />

      <div className="section-shell mandap-open-layout">
        {/* Left Wing: Editorial Heading & Wedding Blessing */}
        <div className="mandap-header-editorial">
          <span className="gold-kicker">The Kalyana Mandapam</span>
          <EditorialTitle
            as="h2"
            id="heading-couple"
            text={coupleTitle}
            className="serif-heading-light"
            variant="word-stagger"
          />
          <MugguDividerSvg className="divider-centered" />
          <EditorialQuote text={couple.weddingMessage} className="mandap-blessing-copy" />
        </div>

        {/* Center Dais Gap: Preserved Open so Ceremonial Altar Between Four Pillars Shines */}
        <div className="mandap-center-vista" aria-hidden="true" />

        {/* Right Wing: Sacred Union Seal + Reused CC0 Ceremonial Brass Vessels */}
        <div className="mandap-couple-anchor">
          <div className="couple-keepsake-arch">
            {portraits.coupleUrl ? (
              <img
                src={portraits.coupleUrl}
                alt={coupleTitle}
                className="couple-photo-img"
                loading="lazy"
              />
            ) : (
              <div className="couple-emblem-box">
                <LotusCrestSvg className="couple-crest-svg" />
                <p className="couple-emblem-title">Subha Vivaha Bandham</p>
                <p className="couple-emblem-sub">{couple.mandapBlessing}</p>
              </div>
            )}
          </div>

          <button type="button" className="btn-champagne" onClick={onOpenMemories}>
            View Our Gallery ↓
          </button>

          {/* Ceremonial CC0 Brass Urli, Carved Platter & Brass Vessels */}
          <div className="mandap-ceremonial-vessels" aria-hidden="true">
            <img src={renderedAssets.brassVaseUrli} alt="" className="mandap-vessel-urn" />
            <img src={renderedAssets.carvedPlate} alt="" className="mandap-vessel-plate" />
            <img src={renderedAssets.brassGoblets} alt="" className="mandap-vessel-goblets" />
            <img src={renderedAssets.brassVase} alt="" className="mandap-vessel-vase" />
          </div>
        </div>
      </div>
    </section>
  );
};
