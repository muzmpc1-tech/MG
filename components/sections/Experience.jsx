'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Reveal from '../Reveal';
import { experience } from '@/data/content';

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section className="section experience" id="experience">
      <div className="container experience__grid">
        <div className="experience__head">
          <Reveal>
            <p className="eyebrow">My Experience</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title display">
              7+ years <em>on the studio floor</em> and on site.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-intro">
              Practical experience across Dubai&apos;s creative, exhibition and event production industry — growing from
              visual design into full project execution.
            </p>
          </Reveal>
        </div>

        <div className="timeline" ref={ref}>
          <div className="timeline__rail" aria-hidden="true">
            <motion.span style={{ scaleY }} />
          </div>
          {experience.map((e, i) => (
            <Reveal key={e.title} className="timeline__item" delay={0.05}>
              <span className="timeline__node" aria-hidden="true" />
              <div className="timeline__meta">
                <span className="timeline__phase">{String(i + 1).padStart(2, '0')} · {e.phase}</span>
                {e.period && <span>{e.period}</span>}
              </div>
              <h3 className="display">{e.title}</h3>
              {(e.org || e.place) && (
                <p className="timeline__org">{[e.org, e.place].filter(Boolean).join(' — ')}</p>
              )}
              <p>{e.text}</p>
              <ul className="tags">
                {e.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
