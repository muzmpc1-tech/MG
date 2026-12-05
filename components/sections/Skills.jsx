'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { ease } from '../Reveal';
import TiltCard from '../TiltCard';
import { tools, disciplines, capabilities } from '@/data/content';

export default function Skills() {
  const [active, setActive] = useState(0);
  const tool = tools[active];

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">Software &amp; Technical Skills</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title display">
              The toolkit <em>behind the work.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-intro">Select a tool to see where it fits in the workflow.</p>
          </Reveal>
        </div>

        <div className="skills__grid">
          <Reveal className="tools" role="listbox" aria-label="Software">
            {tools.map((t, i) => (
              <TiltCard
                key={t.name}
                as="button"
                type="button"
                role="option"
                aria-selected={i === active}
                className={`tool ${i === active ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                max={14}
              >
                <span className="tool__short display">{t.short}</span>
                <span className="tool__name">{t.name}</span>
                <span className="tool__group">{t.group}</span>
                <span className="tilt__shine" aria-hidden="true" />
              </TiltCard>
            ))}
          </Reveal>

          <Reveal className="tool-detail" delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45, ease }}
              >
                <span className="tool-detail__group">{tool.group}</span>
                <h3 className="display">{tool.name}</h3>
                <p>{tool.use}</p>
              </motion.div>
            </AnimatePresence>
            <p className="tool-detail__label">Used in</p>
            <ul className="discipline-map">
              {disciplines.map((d) => {
                const on = tool.disciplines.includes(d.id);
                return (
                  <li key={d.id} className={on ? 'is-on' : ''}>
                    <span className="discipline-map__dot" aria-hidden="true" />
                    {d.label}
                    <span className="sr-only">{on ? ' (used)' : ''}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <div className="marquee" aria-label="Technical capabilities">
          <div className="marquee__track">
            {[...capabilities, ...capabilities].map((c, i) => (
              <span key={`${c}-${i}`} aria-hidden={i >= capabilities.length}>
                {c}
                <i aria-hidden="true">✦</i>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
