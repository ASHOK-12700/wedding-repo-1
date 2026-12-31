import React, { useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { EditorialQuote, EditorialTitle } from './EditorialText';
import { RoyalPalacePortraitFrame } from './RoyalPalacePortraitFrame';
import { HangingBrassBellsSvg, MugguDividerSvg } from './TeluguSvgMotifs';

/**
 * Groom Stage featuring the coordinated Royal Burgundy-Maroon & Antique-Gold Palace Arch Frame.
 */
export const GroomSilkStage: React.FC = () => {
  const { couple, portraits, sceneVisuals } = WEDDING_CONFIG;
  const [unveiled, setUnveiled] = useState(false);

  const groomDisplayName = couple.groomName || 'The Groom';

  return (
    <section
      id="section-groom"
      className={`section-groom-stage ${unveiled ? 'is-unveiled' : ''}`}
      aria-labelledby="heading-groom"
    >
      {/* Richly Visible Heritage Sanctum Interior Backdrop */}
      <div className="scene-photo-backdrop groom-backdrop" aria-hidden="true">
        <img src={sceneVisuals.detailsSanctum} loading="lazy" decoding="async" alt="" />
        <div className="backdrop-scrim groom-scrim" />
      </div>

      {/* Pleated Dual-Tone Emerald & Maroon Kanjeevaram Silk Curtains */}
      <div className="groom-silk-curtain groom-silk-left" aria-hidden="true">
        <div className="groom-zari-border groom-zari-right" />
      </div>
      <div className="groom-silk-curtain groom-silk-right" aria-hidden="true">
        <div className="groom-zari-border groom-zari-left" />
      </div>

      <HangingBrassBellsSvg className="section-corner-bells" />

      <div className="section-shell groom-open-shell">
        {!unveiled && (
          <div className="groom-veil-prompt">
            <span className="gold-kicker">Shubha Parichayam</span>
            <h3 className="groom-veil-heading">The Groom</h3>
            <p className="groom-veil-copy">
              Part the emerald and maroon brocade silk to reveal {groomDisplayName}.
            </p>
            <button type="button" className="btn-champagne" onClick={() => setUnveiled(true)}>
              Unveil Groom Introduction →
            </button>
          </div>
        )}

        <div className="portrait-grid groom-reveal-content">
          <div className="portrait-frame-col">
            <RoyalPalacePortraitFrame
              variant="groom"
              imageUrl={portraits.groomUrl}
              altName={groomDisplayName}
            />
          </div>

          <div className="editorial-copy-block editorial-on-dark">
            <span className="gold-kicker">{couple.groomTitle}</span>
            <EditorialTitle
              as="h2"
              id="heading-groom"
              text={groomDisplayName}
              className="serif-heading-light"
              variant="word-stagger"
              forceVisible={unveiled}
            />
            <MugguDividerSvg className="divider-inline" />
            <p className="body-light-editorial">{couple.groomFamilyLineage}</p>
            <EditorialQuote
              text="“Bound by warmth, quiet strength, and timeless affection.”"
              className="editorial-inline-blessing"
              forceVisible={unveiled}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
