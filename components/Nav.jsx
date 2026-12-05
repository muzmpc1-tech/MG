'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ScrollLink from './ScrollLink';
import { navLinks, site } from '@/data/site';
import { lockScroll } from '@/lib/scroll';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    lockScroll(open);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <ScrollLink to="top" className="nav__logo" onClick={close} aria-label={`${site.name} — home`}>
          <span className="nav__mark">{site.monogram}</span>
          <span className="nav__name">{site.shortName}</span>
        </ScrollLink>

        <nav className="nav__links" aria-label="Main">
          {navLinks.map((l) => (
            <ScrollLink key={l.id} to={l.id} className="nav__link">
              {l.label}
            </ScrollLink>
          ))}
        </nav>

        <ScrollLink to="contact" className="btn btn--gold btn--small nav__cta">
          Let&apos;s Talk
        </ScrollLink>

        <button
          type="button"
          className="nav__burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="container mobile-menu__inner" aria-label="Mobile">
              {[...navLinks, { id: 'contact', label: 'Contact' }].map((l, i) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.6 }}
                >
                  <ScrollLink to={l.id} className="mobile-menu__link" onClick={close}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </ScrollLink>
                </motion.div>
              ))}
              <p className="mobile-menu__meta">
                {site.locationShort} · <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
