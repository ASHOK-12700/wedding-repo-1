import React, { useEffect } from 'react';
import { audioManager } from '../audio/AudioManager';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { HeroAmbientCanvas } from '../experience/HeroAmbientCanvas';
import { RenderMode, SCENES, scrollStore, scrollToSection } from '../state/scrollStore';
import { BrideJewelleryStage } from '../ui/BrideJewelleryStage';
import { ClosingFinaleSection } from '../ui/ClosingFinaleSection';
import { DestinationArrivalStage } from '../ui/DestinationArrivalStage';
import { EditorialQuote, EditorialTitle } from '../ui/EditorialText';
import { FoldedInvitationCard } from '../ui/FoldedInvitationCard';
import { GroomSilkStage } from '../ui/GroomSilkStage';
import { MandapamRevealStage } from '../ui/MandapamRevealStage';
import { ProcessionCorridorStage } from '../ui/ProcessionCorridorStage';
import {
  LotusCrestSvg,
  MugguDividerSvg,
  TeluguToranamBorder,
} from '../ui/TeluguSvgMotifs';

interface Props {
  renderMode: RenderMode;
  reducedMotion: boolean;
  introUnlocked: boolean;
  onOpenGalleryAt: (idx: number) => void;
  onReplay?: () => void;
}

export const WeddingSections: React.FC<Props> = ({
  renderMode,
  reducedMotion,
  introUnlocked,
  onOpenGalleryAt,
  onReplay,
}) => {
  const { couple, sceneVisuals, renderedAssets, audio } = WEDDING_CONFIG;

  useEffect(() => {
    const sections = SCENES.map((s) => document.getElementById(s.domId)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const sceneObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view');
            const match = SCENES.find((s) => s.domId === entry.target.id);
            if (match) {
              scrollStore.setActiveScene(match.id);
            }
          }
        }
      },
      { rootMargin: '-12% 0px -18% 0px', threshold: 0.04 },
    );

    sections.forEach((sec) => sceneObserver.observe(sec));
    return () => sceneObserver.disconnect();
  }, []);

  const handleReplay = () => {
    audioManager.resetForReplay();
    if (onReplay) {
      onReplay();
    } else {
      scrollToSection('section-invitation');
    }
  };

  return (
    <div className="editorial-flow">
      {/* =========================================================
          OUR STORY: INVITATION HERO (Emerald Arch + Maroon Valance)
          ========================================================= */}
      <section id="section-invitation" className="section-hero is-in-view" aria-label="Our Story Invitation Hero">
        <div className="maroon-valance" aria-hidden="true">
          <TeluguToranamBorder className="valance-toran" />
        </div>

        <HeroAmbientCanvas enabled={renderMode === '3d' && introUnlocked} reducedMotion={reducedMotion} />

        {/* Subtle Hero flanking lanterns reused from downloaded CC0 chandelier model */}
        <div className="hero-side-lanterns" aria-hidden="true">
          <img src={renderedAssets.corridorLantern} alt="" className="hero-lantern hero-lantern-left" />
          <img src={renderedAssets.corridorLantern} alt="" className="hero-lantern hero-lantern-right" />
        </div>

        <div className="hero-inner">
          <div className="hero-maroon-silk-mat" aria-hidden="true" />
          <div className="hero-arch-frame">
            <img
              src={sceneVisuals.heroArch}
              alt="Carved South Indian sandstone palace entrance arch with emerald doors, mango leaf toranam, brass nilavilakku lamps, and muggu floor art"
              className="hero-arch-img"
              width={900}
              height={1200}
              fetchPriority="high"
            />
            <div className="hero-arch-scrim" aria-hidden="true" />

            <div className="hero-arch-content">
              <LotusCrestSvg className="hero-crest" />
              <p className="hero-eyebrow">{couple.invitationEyebrow}</p>
              <h1 className="hero-title">{couple.heroHeadline}</h1>
              <p className="hero-subline">{couple.heroSubline}</p>
              <p className="hero-date-line">{couple.familyHostHeading}</p>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn-champagne"
                  onClick={() => scrollToSection('section-venue')}
                >
                  Open Invitation ↓
                </button>
                {(audio.youtubeVideoId || audio.trackUrl) && (
                  <button
                    type="button"
                    className="btn-emerald-outline"
                    onClick={() => void audioManager.play()}
                  >
                    Enter with Music
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          WEDDING DESTINATION
          ========================================================= */}
      <DestinationArrivalStage reducedMotion={reducedMotion} />

      {/* =========================================================
          WEDDING DETAILS (Fold-to-Reveal Patrika & Schedule)
          ========================================================= */}
      <section id="section-details" className="section-details-sanctum" aria-labelledby="heading-details">
        <div className="scene-photo-backdrop details-backdrop" aria-hidden="true">
          <img src={sceneVisuals.detailsSanctum} loading="lazy" decoding="async" alt="" />
          <div className="backdrop-scrim details-scrim" />
        </div>
        <div className="section-shell centered-column">
          <LotusCrestSvg className="section-crest" />
          <span className="gold-kicker">Shubha Muhurtham</span>
          <EditorialTitle
            as="h2"
            id="heading-details"
            text="Wedding Details"
            className="serif-heading-light"
            variant="word-stagger"
          />
          <MugguDividerSvg className="divider-centered" />

          <FoldedInvitationCard reducedMotion={reducedMotion} />

          <EditorialQuote
            text={couple.detailsBlessing}
            className="editorial-blessing-whisper"
          />
        </div>
      </section>

      {/* =========================================================
          GROOM INTRODUCTION
          ========================================================= */}
      <GroomSilkStage />

      {/* =========================================================
          BRIDE INTRODUCTION
          ========================================================= */}
      <BrideJewelleryStage />

      {/* =========================================================
          WEDDING PROCESSION
          ========================================================= */}
      <ProcessionCorridorStage renderMode={renderMode} reducedMotion={reducedMotion} />

      {/* =========================================================
          THE KALYANA MANDAPAM & COUPLE CELEBRATION
          ========================================================= */}
      <MandapamRevealStage reducedMotion={reducedMotion} onOpenMemories={() => onOpenGalleryAt(0)} />

      {/* =========================================================
          OUR GALLERY & CLOSING BLESSINGS
          ========================================================= */}
      <ClosingFinaleSection
        renderMode={renderMode}
        reducedMotion={reducedMotion}
        onOpenGalleryAt={onOpenGalleryAt}
        onReplay={handleReplay}
      />
    </div>
  );
};
