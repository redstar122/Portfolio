import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../hooks/useInView.js';

/**
 * A short, muted, looping preview. It only loads and plays while on screen,
 * and shows just the poster image for visitors who prefer reduced motion.
 */
export default function LoopVideo({ src, poster, alt = '', className = '', playing: forced }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [reduced] = useState(prefersReducedMotion);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '120px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const shouldPlay = !reduced && visible && forced !== false;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (shouldPlay) {
      if (!el.getAttribute('src')) el.setAttribute('src', src);
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [shouldPlay, src]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      tabIndex={-1}
      disablePictureInPicture
    />
  );
}
