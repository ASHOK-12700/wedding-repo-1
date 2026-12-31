import React, { useEffect, useRef, useState } from 'react';

interface Props {
  reducedMotion: boolean;
}

/**
 * Refined antique-gold & rose-gold wedding pointer for desktop fine-pointer devices.
 * Uses `(any-pointer: fine)` so Windows touch-enabled laptops with trackpads/mice
 * still render cleanly, while staying disabled on mobile viewports (<900px) and
 * Reduced Motion mode. Automatically yields to native pointer inside top-layer <dialog>s.
 */
export const CustomWeddingCursor: React.FC<Props> = ({ reducedMotion }) => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      return;
    }
    const mqFine = window.matchMedia('(any-pointer: fine)');
    const sync = () => {
      const isDesktopWidth = window.innerWidth >= 900;
      setEnabled(mqFine.matches && isDesktopWidth && !reducedMotion);
    };
    sync();
    mqFine.addEventListener('change', sync);
    window.addEventListener('resize', sync, { passive: true });
    return () => {
      mqFine.removeEventListener('change', sync);
      window.removeEventListener('resize', sync);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-wedding-cursor');
      return;
    }

    document.documentElement.classList.add('has-wedding-cursor');
    let raf = 0;
    let initialized = false;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currX = targetX;
    let currY = targetY;
    let hovering = false;
    let visible = true;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
        visible = false;
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest('dialog[open]')) {
        visible = false;
        if (ringRef.current) ringRef.current.style.opacity = '0';
        return;
      }
      visible = true;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!initialized) {
        currX = targetX;
        currY = targetY;
        initialized = true;
      }
      hovering = Boolean(
        target?.closest(
          'button, a, input, textarea, [role="tab"], .patrika-booklet, .groom-sanctuary-stage, .jewellery-chest-stage, .gallery-editorial-item, .ribbon-interaction-band',
        ),
      );
    };

    const onLeave = () => {
      visible = false;
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const onEnter = () => {
      visible = true;
    };

    const tick = () => {
      currX += (targetX - currX) * 0.3;
      currY += (targetY - currY) * 0.3;
      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0) translate(-50%, -50%) scale(${hovering ? 1.42 : 1})`;
        ringRef.current.classList.toggle('is-hovering', hovering);
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      document.documentElement.classList.remove('has-wedding-cursor');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ringRef} className="wedding-cursor" aria-hidden="true">
      <span className="wedding-cursor-gem" />
    </div>
  );
};
