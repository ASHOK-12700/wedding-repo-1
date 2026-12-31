import React, { useEffect, useRef } from 'react';
import { audioManager } from '../audio/AudioManager';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface Props {
  isOpen: boolean;
  activeIdx: number;
  onChangeIdx: (idx: number) => void;
  onClose: () => void;
}

/**
 * Fullscreen Editorial Lightbox for OUR GALLERY.
 */
export const MemoriesGalleryDialog: React.FC<Props> = ({
  isOpen,
  activeIdx,
  onChangeIdx,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const items = WEDDING_CONFIG.memories;
  const current = items[activeIdx] || items[0] || null;

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (isOpen && !dlg.open) {
      dlg.showModal();
    } else if (!isOpen && dlg.open) {
      dlg.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dlg.close();
    };
    dlg.addEventListener('pointerdown', onDown);
    dlg.addEventListener('pointerup', onUp);
    return () => {
      dlg.removeEventListener('pointerdown', onDown);
      dlg.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleClose = () => {
    audioManager.setDuck(false);
    onClose();
  };

  const step = (dir: number) => {
    if (items.length === 0) return;
    onChangeIdx((activeIdx + dir + items.length) % items.length);
  };

  return (
    <dialog
      ref={dialogRef}
      className="royal-dialog gallery-lightbox-dialog"
      aria-labelledby="memories-dialog-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={handleClose}
    >
      <div className="dialog-header">
        <div>
          <h2 id="memories-dialog-title" className="dialog-title">
            OUR GALLERY
          </h2>
          <p className="dialog-subtitle">Curated couple photography &amp; cherished frames</p>
        </div>
        <button type="button" className="btn-emerald-outline" onClick={handleClose} autoFocus>
          Close ✕
        </button>
      </div>

      {current && current.src ? (
        <div className="gallery-stage">
          <div className="gallery-media-box">
            {current.type === 'video' ? (
              <video
                key={current.id}
                controls
                preload="none"
                width={960}
                height={540}
                poster={current.posterSrc || undefined}
                onPlay={() => audioManager.setDuck(true)}
                onPause={() => audioManager.setDuck(false)}
                onEnded={() => audioManager.setDuck(false)}
                className="gallery-media"
              >
                <source src={current.src} />
              </video>
            ) : (
              <img src={current.src} alt={current.title} className="gallery-media" />
            )}
          </div>

          <p className="gallery-lightbox-caption">{current.caption}</p>

          <div className="gallery-controls">
            <button type="button" className="btn-emerald-outline" onClick={() => step(-1)}>
              ← Previous
            </button>
            <span className="gallery-counter">
              {activeIdx + 1} / {items.length} · {current.title}
            </span>
            <button type="button" className="btn-emerald-outline" onClick={() => step(1)}>
              Next →
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  );
};
