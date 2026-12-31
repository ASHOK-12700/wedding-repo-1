import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { EditorialQuote, EditorialTitle } from './EditorialText';
import { RoyalPalacePortraitFrame } from './RoyalPalacePortraitFrame';
import { LotusCrestSvg, MugguDividerSvg } from './TeluguSvgMotifs';

/**
 * Bride Stage featuring the coordinated Royal Burgundy-Maroon & Antique-Gold Palace Arch Frame,
 * matching the Groom frame cleanly as a unified royal pair.
 */
export const BrideJewelleryStage: React.FC = () => {
  const { couple, portraits, sceneVisuals } = WEDDING_CONFIG;
  const [boxOpened, setBoxOpened] = useState(false);

  const brideDisplayName = couple.brideName || 'The Bride';

  return (
    <section
      id="section-bride"
      className={`section-bride-stage ${boxOpened ? 'is-opened' : ''}`}
      aria-labelledby="heading-bride"
    >
      {/* Visibly Luminous Mandap Courtyard Backdrop Graded to Champagne & Rose-Gold */}
      <div className="scene-photo-backdrop bride-backdrop" aria-hidden="true">
        <img src={sceneVisuals.mandapStage} loading="lazy" decoding="async" alt="" />
        <div className="backdrop-scrim bride-scrim" />
      </div>

      <div className="section-shell bride-open-shell">
        {/* Hinged Antique Rosewood & Temple-Gold Keepsake Chest Over Reveal Area */}
        <div className="jewellery-hinge-canopy" aria-hidden="true">
          <div className="jewellery-lid-3d">
            <div className="jewellery-lid-inlay">
              <LotusCrestSvg className="jewellery-lid-crest" />
              <div className="jewellery-kasu-motif">
                <span className="kasu-coin" />
                <span className="kasu-coin" />
                <span className="kasu-coin" />
                <span className="kasu-coin" />
                <span className="kasu-coin" />
              </div>
              <span className="jewellery-brass-clasp" />
            </div>
          </div>
        </div>

        {!boxOpened && (
          <div className="jewellery-prompt-overlay">
            <span className="gold-kicker">Bridal Keepsake</span>
            <h3 className="groom-veil-heading">The Bride</h3>
            <p className="groom-veil-copy">
              Lift the antique rosewood keepsake inlaid with South Indian temple gold to reveal{' '}
              {brideDisplayName}.
            </p>
            <button type="button" className="btn-champagne" onClick={() => setBoxOpened(true)}>
              Open Bridal Keepsake ✨
            </button>
          </div>
        )}

        <div className="portrait-grid portrait-grid-mirrored bride-reveal-content">
          <div className="editorial-copy-block editorial-on-ivory">
            <span className="maroon-kicker">{couple.brideTitle}</span>
            <EditorialTitle
              as="h2"
              id="heading-bride"
              text={brideDisplayName}
              className="serif-heading-dark"
              variant="word-stagger"
              forceVisible={boxOpened}
            />
            <MugguDividerSvg className="divider-inline" />
            <p className="body-dark">{couple.brideFamilyLineage}</p>
            <EditorialQuote
              text="“Wrapped in heirloom silk, fragrant jasmine, and auspicious blessings.”"
              className="editorial-inline-blessing-dark"
              forceVisible={boxOpened}
            />
          </div>

          <div className="portrait-frame-col">
            <RoyalPalacePortraitFrame
              variant="bride"
              imageUrl={portraits.brideUrl}
              altName={brideDisplayName}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
