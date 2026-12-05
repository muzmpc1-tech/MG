'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import ScrollLink from '../ScrollLink';
import { site } from '@/data/site';
import { ease } from '../Reveal';

const HeroScene = dynamic(() => import('../three/HeroScene'), {
  ssr: false,
  loading: () => <div className="hero-scene hero-scene--loading" />,
});

const nameLines = site.heroLines;

export default function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <HeroScene />
      <div className="hero__shade" aria-hidden="true" />

      <div className="container hero__content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.9, ease }}
        >
          {site.locationShort} — {site.experienceYears}+ Years
        </motion.p>

        <h1 className="hero__name display">
          <span className="sr-only">
            {site.name} — {site.title}
          </span>
          {nameLines.map((line, i) => (
            <span className={i === 0 ? 'line' : 'line line--sub'} key={line} aria-hidden="true">
              <motion.span
                className={i === 1 ? 'gold-italic' : undefined}
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.3, delay: 0.7 + i * 0.12, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25, ease }}
        >
          Exhibitions <span>·</span> Events <span>·</span> Brand Activations <span>·</span> Fabrication
        </motion.p>

        <motion.p
          className="hero__tagline display"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4, ease }}
        >
          “{site.tagline}”
        </motion.p>

        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.55, ease }}
        >
          <ScrollLink to="work" className="btn btn--gold">
            View My Work <span aria-hidden="true">→</span>
          </ScrollLink>
          <ScrollLink to="about" className="btn btn--ghost">
            About Me
          </ScrollLink>
          <ScrollLink to="contact" className="btn btn--ghost">
            Contact Me
          </ScrollLink>
        </motion.div>
      </div>

      <motion.div
        className="container hero__meta"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.9 }}
      >
        <ul className="hero__roles">
          {site.roles.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <ScrollLink to="about" className="hero__scroll" aria-label="Scroll to About">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </ScrollLink>
      </motion.div>
    </section>
  );
}
