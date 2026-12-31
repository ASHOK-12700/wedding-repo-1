import React, { useEffect, useRef, useState } from 'react';

interface Props {
  active: boolean;
  reducedMotion: boolean;
  variant?: 'jasmine' | 'gold';
  count?: number;
}

const PETAL_SEEDS = Array.from({ length: 12 }, (_, idx) => ({
  leftPct: `${((idx * 8.3 + 4) % 94).toFixed(1)}%`,
  delaySec: `-${(idx * 1.15).toFixed(2)}s`,
  durSec: `${(9 + (idx % 4) * 2.2).toFixed(1)}s`,
  swayPx: `${((idx % 2 === 0 ? 1 : -1) * (14 + (idx % 3) * 8))}px`,
  scale: (0.75 + (idx % 3) * 0.2).toFixed(2),
}));

/**
 * Lightweight CSS compositor petal drift that pauses automatically when off-screen
 * and stops completely in Reduced Motion mode.
 */
export const PetalAtmosphere: React.FC<Props> = ({
  active,
  reducedMotion,
  variant = 'jasmine',
  count = 10,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.02 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (!active || reducedMotion) return null;

  return (
    <div
      ref={hostRef}
      className={`petal-atmosphere ${inView ? 'is-running' : 'is-paused'}`}
      aria-hidden="true"
    >
      {PETAL_SEEDS.slice(0, count).map((p, idx) => (
        <span
          key={idx}
          className={`petal-particle petal-${variant}`}
          style={
            {
              left: p.leftPct,
              animationDelay: p.delaySec,
              animationDuration: p.durSec,
              '--sway-x': p.swayPx,
              '--petal-scale': p.scale,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
