'use client';

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import Media from '../Media';
import Reveal from '../Reveal';
import { lockScroll } from '@/lib/scroll';

/**
 * Project gallery in two parts (so images can sit between text sections),
 * with a shared full-screen lightbox.
 * - primary: first 3 images in an editorial grid
 * - secondary: remaining images in a masonry-style grid
 */
export default function CaseGallery({ project, part = 'primary' }) {
  const images = (project.gallery || []).filter((g) => g?.src);
  const [open, setOpen] = useState(-1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => setOpen(-1), []);
  const step = useCallback(
    (d) => setOpen((i) => (i < 0 ? i : (i + d + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (open < 0) return undefined;
    lockScroll(true);
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close, step]);

  const slice = part === 'primary' ? images.slice(0, 3) : images.slice(3);
  const offset = part === 'primary' ? 0 : 3;

  // No photos yet: show designed placeholders in the primary slot only.
  if (!images.length) {
    if (part !== 'primary') return null;
    return (
      <section className="container case-gallery case-gallery--primary" aria-label="Project images">
        {[0, 1, 2].map((i) => (
          <Reveal key={i} className={`case-gallery__item g-${i}`} delay={i * 0.08}>
            <Media category={project.category} label="Project photography coming soon" />
          </Reveal>
        ))}
      </section>
    );
  }

  if (!slice.length) return null;

  return (
    <>
      <section className={`container case-gallery case-gallery--${part}`} aria-label="Project images">
        {slice.map((img, i) => (
          <Reveal key={img.src} className={`case-gallery__item g-${i % 3}`} delay={(i % 3) * 0.08}>
            <button
              type="button"
              className="case-gallery__btn"
              onClick={() => setOpen(i + offset)}
              aria-label={`Open image ${i + offset + 1} full screen`}
            >
              <Media
                src={img.src}
                alt={img.alt || img.caption || project.title}
                category={project.category}
                sizes="(max-width: 900px) 100vw, 70vw"
              />
            </button>
            {img.caption && <p className="case-gallery__caption">{img.caption}</p>}
          </Reveal>
        ))}
      </section>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open >= 0 && images[open] && (
              <motion.div
                className="lightbox"
                role="dialog"
                aria-modal="true"
                aria-label="Image viewer"
                data-lenis-prevent
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={close}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={images[open].src}
                    className="lightbox__frame"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={images[open].src}
                      alt={images[open].alt || images[open].caption || project.title}
                      fill
                      sizes="100vw"
                      className="lightbox__img"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="lightbox__bar" onClick={(e) => e.stopPropagation()}>
                  <span>
                    {String(open + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                    {images[open].caption ? ` — ${images[open].caption}` : ''}
                  </span>
                  <div>
                    <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Previous image">
                      ←
                    </button>
                    <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Next image">
                      →
                    </button>
                    <button type="button" className="icon-btn" onClick={close} aria-label="Close">
                      ✕
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
