import React, { useEffect, useRef, useState } from 'react';

interface TitleProps {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  text: string;
  className?: string;
  variant?: 'word-stagger' | 'mask-rise';
  /** For curtain/chest stages that unlock on demand rather than initial scroll */
  forceVisible?: boolean;
}

/**
 * Editorial luxury typography reveal component.
 * Uses IntersectionObserver + subtle compositor opacity/translate/clip reveals
 * with selective staggered timing and full reduced-motion instant visibility.
 */
export const EditorialTitle: React.FC<TitleProps> = ({
  as: Tag = 'h2',
  id,
  text,
  className = '',
  variant = 'word-stagger',
  forceVisible,
}) => {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [inView, setInView] = useState(Boolean(forceVisible));

  useEffect(() => {
    if (forceVisible !== undefined) {
      setInView(forceVisible);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [forceVisible]);

  if (variant === 'mask-rise') {
    return (
      <Tag
        ref={ref}
        id={id}
        className={`ed-title ed-mask-rise ${inView ? 'is-revealed' : ''} ${className}`}
      >
        <span className="ed-mask-inner">{text}</span>
      </Tag>
    );
  }

  const words = text.split(/\s+/).filter(Boolean);
  return (
    <Tag
      ref={ref}
      id={id}
      className={`ed-title ed-word-stagger ${inView ? 'is-revealed' : ''} ${className}`}
      aria-label={text}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="ed-word-wrap"
          aria-hidden="true"
        >
          <span
            className="ed-word"
            style={{ '--wi': idx } as React.CSSProperties}
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
};

interface QuoteProps {
  text: string;
  className?: string;
  forceVisible?: boolean;
}

export const EditorialQuote: React.FC<QuoteProps> = ({
  text,
  className = '',
  forceVisible,
}) => {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const [inView, setInView] = useState(Boolean(forceVisible));

  useEffect(() => {
    if (forceVisible !== undefined) {
      setInView(forceVisible);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [forceVisible]);

  return (
    <p ref={ref} className={`ed-quote ${inView ? 'is-revealed' : ''} ${className}`}>
      {text}
    </p>
  );
};
