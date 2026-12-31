import React, { useEffect, useState } from 'react';
import { SCENES, scrollStore, scrollToSection } from '../state/scrollStore';

export const ChapterRail: React.FC = () => {
  const [activeScene, setActiveScene] = useState(scrollStore.activeScene);
  const [progressFallback, setProgressFallback] = useState(0);

  useEffect(() => {
    const unsubScene = scrollStore.subscribeScene(() => setActiveScene(scrollStore.activeScene));

    const supportsTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('animation-timeline', 'scroll()');

    const onScroll = () => {
      if (!supportsTimeline) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        setProgressFallback(window.scrollY / max);
      }
    };

    if (!supportsTimeline) {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      unsubScene();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const currentDef = SCENES.find((s) => s.id === activeScene) || SCENES[0];

  return (
    <>
      <div className="top-progress-track" aria-hidden="true">
        <div
          className="top-progress-fill"
          style={
            typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline', 'scroll()')
              ? undefined
              : { transform: `scaleX(${progressFallback})` }
          }
        />
      </div>

      {/* Desktop Right Story Progress Rail */}
      <nav className="chapter-rail" aria-label="Wedding journey navigation">
        <ol className="rail-list">
          {SCENES.map((s) => {
            const isActive = s.id === activeScene;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  className={`rail-node ${isActive ? 'is-active' : ''}`}
                  onClick={() => scrollToSection(s.domId)}
                  aria-current={isActive ? 'step' : undefined}
                  aria-label={s.label}
                >
                  <span className="rail-diamond" aria-hidden="true" />
                  <span className="rail-tooltip">{s.label}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {/* Top-Right Compact Current Section Indicator */}
      <div className="utility-bar">
        <span className="chapter-badge" aria-live="polite">
          {currentDef.label}
        </span>
      </div>
    </>
  );
};
