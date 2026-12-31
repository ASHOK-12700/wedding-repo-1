import React, { useCallback, useEffect, useRef, useState } from 'react';
import { audioManager } from './audio/AudioManager';
import { WeddingSections } from './sections/WeddingSections';
import { RenderMode, scrollStore } from './state/scrollStore';
import { AudioControlPill } from './ui/AudioControlPill';
import { ChapterRail } from './ui/ChapterRail';
import { CustomWeddingCursor } from './ui/CustomWeddingCursor';
import { GaneshaIntro, IntroPhase } from './ui/GaneshaIntro';
import { HeroRibbonCurtain } from './ui/HeroRibbonCurtain';
import { MemoriesGalleryDialog } from './ui/MemoriesGalleryDialog';
import { SplashCursor } from './ui/SplashCursor';

const WEDDING_SPLASH_COLORS = ['#134E3E', '#6B192C', '#C59B43', '#EAD3A8', '#FAF6EE'];

export const App: React.FC = () => {
  const [introPhase, setIntroPhase] = useState<IntroPhase>('locked');
  const [renderMode, setRenderMode] = useState<RenderMode>(scrollStore.renderMode);
  const [splashFallback, setSplashFallback] = useState(false);
  const [memoriesOpen, setMemoriesOpen] = useState(false);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => {
    const mq = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const initial = Boolean(mq && mq.matches);
    scrollStore.reducedMotion = initial;
    return initial;
  });
  const chromeLayerRef = useRef<HTMLDivElement | null>(null);
  const openingTimerRef = useRef<number | null>(null);

  useEffect(() => scrollStore.subscribeMode(() => setRenderMode(scrollStore.renderMode)), []);

  useEffect(() => {
    audioManager.attemptIntroAutoplay();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      scrollStore.reducedMotion = e.matches;
      setReducedMotion(e.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const locked = introPhase !== 'opened';
    document.documentElement.classList.toggle('intro-locked', locked);
    const el = chromeLayerRef.current;
    if (el) {
      el.inert = locked;
    }
    return () => {
      document.documentElement.classList.remove('intro-locked');
    };
  }, [introPhase]);

  useEffect(() => {
    return () => {
      if (openingTimerRef.current !== null) {
        window.clearTimeout(openingTimerRef.current);
      }
    };
  }, []);

  const handleSplashFallback = useCallback(() => {
    setSplashFallback(true);
  }, []);

  const handleOpenInvitation = () => {
    if (introPhase !== 'locked') return;
    // Attempt starting supplied wedding music on user's Open Invitation click;
    // if blocked asynchronously by browser autoplay rules, AudioManager falls back cleanly to manual Play Music.
    audioManager.playOnOpenInvitation();
    setIntroPhase('opening-intro');
    window.scrollTo({ top: 0, behavior: 'auto' });

    const dissolveMs = reducedMotion ? 200 : 600;
    openingTimerRef.current = window.setTimeout(() => {
      setIntroPhase('ribbon');
      openingTimerRef.current = null;
    }, dissolveMs);
  };

  const handleCutRibbon = () => {
    if (introPhase !== 'ribbon') return;
    audioManager.tryResumeOnGesture();
    setIntroPhase('cutting');
    window.scrollTo({ top: 0, behavior: 'auto' });

    const partMs = reducedMotion ? 260 : 1100;
    openingTimerRef.current = window.setTimeout(() => {
      setIntroPhase('opened');
      openingTimerRef.current = null;
      const mainEl = document.getElementById('main-content');
      mainEl?.focus({ preventScroll: true });
    }, partMs);
  };

  const handleReplay = () => {
    if (openingTimerRef.current !== null) {
      window.clearTimeout(openingTimerRef.current);
      openingTimerRef.current = null;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    scrollStore.setActiveScene(1);
    setIntroPhase('locked');
  };

  const splashActive = !reducedMotion && renderMode === '3d' && !splashFallback;

  return (
    <div className={`app-shell ${reducedMotion ? 'is-reduced-motion' : ''}`}>
      <SplashCursor
        enabled={splashActive}
        colors={WEDDING_SPLASH_COLORS}
        rainbow={false}
        colorSpeed={0.45}
        intensity={0.38}
        size={0.78}
        force={0.72}
        swirl={2.1}
        trail={0.76}
        momentum={0.84}
        shading={0.65}
        glow={0.18}
        quality="low"
        clickSplash={true}
        intro={false}
        theme="dark"
        zIndex={2}
        onWebGLFallback={handleSplashFallback}
      />
      <CustomWeddingCursor reducedMotion={reducedMotion} />

      <GaneshaIntro
        phase={introPhase}
        renderMode={renderMode}
        reducedMotion={reducedMotion}
        onOpenInvitation={handleOpenInvitation}
      />

      <HeroRibbonCurtain
        phase={introPhase}
        reducedMotion={reducedMotion}
        onCutRibbon={handleCutRibbon}
      />

      <div ref={chromeLayerRef} className="site-chrome-layer">
        <header className="top-hud">
          <AudioControlPill />
        </header>

        <ChapterRail />

        <main id="main-content" tabIndex={-1}>
          <WeddingSections
            renderMode={renderMode}
            reducedMotion={reducedMotion}
            introUnlocked={introPhase === 'opened'}
            onOpenGalleryAt={(idx) => {
              setGalleryIdx(idx);
              setMemoriesOpen(true);
            }}
            onReplay={handleReplay}
          />
        </main>

        <MemoriesGalleryDialog
          isOpen={memoriesOpen}
          activeIdx={galleryIdx}
          onChangeIdx={setGalleryIdx}
          onClose={() => setMemoriesOpen(false)}
        />
      </div>
    </div>
  );
};

export default App;
