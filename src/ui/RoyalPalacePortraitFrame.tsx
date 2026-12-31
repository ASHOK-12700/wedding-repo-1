import React from 'react';
import {
  PalaceArchCrownSvg,
  PalaceCarvedPillarSvg,
  PalaceCuspedArchOverlaySvg,
  PortraitArchEmblemSvg,
} from './TeluguSvgMotifs';

interface Props {
  variant: 'groom' | 'bride';
  imageUrl: string | null;
  altName: string;
}

/**
 * Shared Royal Palace Wedding Portrait Frame.
 * Coordinates Groom & Bride as a matching royal Indian pair: burgundy/maroon palace arch,
 * intricate antique-gold floral ornamental filigree, carved flanking pillars, and refined
 * ivory/champagne inner portrait matte — with zero extra icons or decorative clutter below.
 */
export const RoyalPalacePortraitFrame: React.FC<Props> = ({ variant, imageUrl, altName }) => {
  return (
    <div className={`palace-portrait-assembly palace-variant-${variant}`}>
      {/* Intricate Burgundy & Antique-Gold Palace Pediment Arch Canopy */}
      <div className="palace-crown-cap" aria-hidden="true">
        <PalaceArchCrownSvg className="palace-crown-svg" variant={variant} />
      </div>

      {/* Carved Flanking Columns + Burgundy/Gold Cusped Arch & Champagne Ivory Matte */}
      <div className="palace-stage-columns">
        <PalaceCarvedPillarSvg className="palace-column palace-column-left" variant={variant} />

        <div className="palace-burgundy-frame-body">
          <div className="palace-gold-inner-trim">
            <div className="palace-ivory-matte">
              <div className="palace-cusped-spandrel" aria-hidden="true">
                <PalaceCuspedArchOverlaySvg className="palace-spandrel-svg" variant={variant} />
              </div>

              <div className="palace-photo-window">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={altName}
                    className={`portrait-photo ${
                      variant === 'groom' ? 'portrait-photo-groom' : 'portrait-photo-bride'
                    }`}
                  />
                ) : (
                  <div
                    className="portrait-editorial-placeholder"
                    role="img"
                    aria-label={`${altName} portrait`}
                  >
                    <PortraitArchEmblemSvg className="portrait-emblem-svg" />
                    <span className="portrait-slot-caption">{altName}</span>
                  </div>
                )}
                <div className="palace-photo-rim-shadow" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <PalaceCarvedPillarSvg className="palace-column palace-column-right" variant={variant} />
      </div>

      {/* Clean Carved Burgundy & Gold Stepped Base Sill Anchoring the Two Pillars */}
      <div className="palace-base-sill" aria-hidden="true" />
    </div>
  );
};
