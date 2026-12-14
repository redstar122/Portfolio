import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Close } from './Icons.jsx';

/** Accessible media viewer: Escape closes, arrow keys navigate, focus stays inside. */
export default function Lightbox({ items, index, onIndex, onClose }) {
  const item = items[index];
  const dialog = useRef(null);
  const closeBtn = useRef(null);
  const returnFocus = useRef(document.activeElement);

  const go = (d) => onIndex((i) => (i + d + items.length) % items.length);

  useEffect(() => {
    closeBtn.current?.focus();
    document.body.style.overflow = 'hidden';
    const prev = returnFocus.current;
    return () => { document.body.style.overflow = ''; prev?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        const f = [...dialog.current.querySelectorAll('button, video, a')];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  return createPortal(
    <div className="lightbox" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={dialog} className="lightbox__dialog" role="dialog" aria-modal="true" aria-label={item.title}>
        <div className="lightbox__top">
          <p className="lightbox__caption">
            <strong>{item.title}</strong>
            <span>{item.note}</span>
          </p>
          <span className="lightbox__count mono" aria-hidden>{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
          <button ref={closeBtn} className="lightbox__close" onClick={onClose} aria-label="Close viewer"><Close /></button>
        </div>
        <div className="lightbox__stage">
          {item.kind === 'video' ? (
            <video key={item.src} src={item.src} poster={item.poster} controls autoPlay playsInline preload="metadata" className="lightbox__media">
              Your browser can’t play this video. <a href={item.src}>Download it</a> instead.
            </video>
          ) : (
            <img key={item.src} src={item.src} alt={item.title} className="lightbox__media" />
          )}
        </div>
        <div className="lightbox__nav">
          <button onClick={() => go(-1)} aria-label="Previous piece"><ArrowLeft /></button>
          <button onClick={() => go(1)} aria-label="Next piece"><ArrowRight /></button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
