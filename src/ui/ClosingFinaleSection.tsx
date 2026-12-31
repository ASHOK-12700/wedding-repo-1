import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { RenderMode } from '../state/scrollStore';
import { DirectionsCard } from './DirectionsCard';
import { EditorialQuote, EditorialTitle } from './EditorialText';
import { PetalAtmosphere } from './PetalAtmosphere';
import {
  BrassNilavilakkuSvg,
  LotusCrestSvg,
  MugguDividerSvg,
} from './TeluguSvgMotifs';

interface Props {
  renderMode: RenderMode;
  reducedMotion: boolean;
  onOpenGalleryAt: (idx: number) => void;
  onReplay: () => void;
}

/**
 * Our Gallery Editorial Portfolio, Venue Directions & Twilight Closing Blessings.
 * Omits redundant top/card green threads in favor of clean architectural lotus & brass lamp accents.
 */
export const ClosingFinaleSection: React.FC<Props> = ({
  renderMode,
  reducedMotion,
  onOpenGalleryAt,
  onReplay,
}) => {
  const { couple, memories, sceneVisuals } = WEDDING_CONFIG;

  return (
    <section
      id="section-closing"
      className={`closing-finale-section ${reducedMotion ? 'is-calm' : ''}`}
      aria-labelledby="heading-gallery"
    >
      {/* Clear Twilight Courtyard Water Reflection Backdrop */}
      <div className="scene-photo-backdrop closing-backdrop" aria-hidden="true">
        <img src={sceneVisuals.venueCourtyard} loading="lazy" decoding="async" alt="" />
        <div className="backdrop-scrim closing-scrim" />
      </div>

      <PetalAtmosphere
        active={renderMode === '3d'}
        reducedMotion={reducedMotion}
        variant="jasmine"
        count={10}
      />

      <div className="section-shell closing-shell">
        {/* Premium 2-Photo Editorial "OUR GALLERY" Showcase */}
        <div className="our-gallery-block">
          <div className="gallery-editorial-header">
            <LotusCrestSvg className="section-crest" />
            <span className="gold-kicker">Cherished Moments</span>
            <EditorialTitle
              as="h2"
              id="heading-gallery"
              text="OUR GALLERY"
              className="serif-heading-light"
              variant="mask-rise"
            />
            <MugguDividerSvg className="divider-centered" />
          </div>

          <div className="our-gallery-trio" role="list" aria-label="OUR GALLERY">
            {memories.slice(0, 3).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="listitem"
                className={`gallery-editorial-item gallery-trio-item gallery-trio-${idx + 1}`}
                onClick={() => onOpenGalleryAt(idx)}
              >
                {item.src ? (
                  <>
                    <img
                      src={item.src}
                      alt={item.title}
                      decoding="async"
                      className={`gallery-editorial-photo gallery-photo-pos-${idx + 1}`}
                    />
                    <div className="gallery-editorial-scrim" aria-hidden="true" />
                    <div className="gallery-photo-caption-bar">
                      <span className="gallery-photo-title">{item.title}</span>
                      <span className="gallery-photo-sub">{item.caption}</span>
                    </div>
                  </>
                ) : null}
                <span className="gallery-hover-prompt" aria-hidden="true">
                  Open View ↗
                </span>
              </button>
            ))}
          </div>

          <EditorialQuote
            text={`“${couple.closingBlessing}”`}
            className="editorial-blessing-whisper gallery-blessing-line"
          />
        </div>

        {/* Engraved Directions Band + Twilight Gratitude Brass Sanctuary */}
        <div className="closing-editorial-horizon">
          <div className="closing-directions-band">
            <DirectionsCard />
          </div>

          <div className="closing-gratitude-sanctum">
            <div className="closing-lamps-row" aria-hidden="true">
              <div className="closing-lamp-unit">
                <span className="closing-lamp-glow" />
                <BrassNilavilakkuSvg className="closing-lamp-svg" />
              </div>

              <div className="closing-seal-center">
                <LotusCrestSvg className="closing-lotus-svg" />
                <span className="closing-sanskrit-badge">Subhamastu · Mangalam</span>
              </div>

              <div className="closing-lamp-unit">
                <span className="closing-lamp-glow closing-lamp-glow-alt" />
                <BrassNilavilakkuSvg className="closing-lamp-svg" />
              </div>
            </div>

            <EditorialTitle
              as="h3"
              text="With Grateful Hearts"
              className="closing-sanctum-title"
              variant="mask-rise"
            />
            <EditorialQuote text={couple.thankYouMessage} className="closing-sanctum-quote" />

            <div className="closing-actions-row">
              <button type="button" className="btn-champagne" onClick={() => onOpenGalleryAt(0)}>
                Open OUR GALLERY
              </button>
              <button type="button" className="btn-emerald-outline" onClick={onReplay}>
                Replay Experience ↺
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
