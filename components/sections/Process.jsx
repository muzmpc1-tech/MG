'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import Reveal, { ease } from '../Reveal';
import Media from '../Media';
import { processSteps } from '@/data/content';

const DURATION = 6000;

export default function Process() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-20%' });

  useEffect(() => {
    if (!auto || !inView) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % processSteps.length), DURATION);
    return () => clearTimeout(t);
  }, [active, auto, inView]);

  const select = (i) => {
    setAuto(false);
    setActive(i);
  };

  const step = processSteps[active];

  return (
    <section className="section process" id="process" ref={ref}>
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">From Concept to Reality</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title display">
              The full journey, <em>not just the picture.</em>
            </h2>
          </Reveal>
        </div>

        <Reveal className="process__track" role="tablist" aria-label="Project process steps">
          <div className="process__line" aria-hidden="true">
            <motion.span
              animate={{ scaleX: (active + 1) / processSteps.length }}
              transition={{ duration: 0.8, ease }}
            />
          </div>
          {processSteps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`process__step ${i === active ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`}
              onClick={() => select(i)}
            >
              <span className="process__dot" aria-hidden="true" />
              <span className="process__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="process__label">{s.title}</span>
            </button>
          ))}
        </Reveal>

        <div className="process__stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              className="process__panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              role="tabpanel"
            >
              <motion.div
                className="process__media"
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.1, ease }}
              >
                <Media src={step.image} alt={step.title} category={step.category} label={step.title} sizes="(max-width: 900px) 100vw, 55vw" />
              </motion.div>
              <div className="process__copy">
                <motion.span
                  className="process__big display"
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, ease }}
                >
                  {String(active + 1).padStart(2, '0')}
                </motion.span>
                <motion.h3
                  className="display"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.08, ease }}
                >
                  {step.title}
                </motion.h3>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.15, ease }}
                >
                  {step.text}
                </motion.p>
                <motion.ul
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.25 }}
                >
                  {step.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </motion.ul>
                <div className="process__nav">
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Previous step"
                    onClick={() => select((active - 1 + processSteps.length) % processSteps.length)}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    aria-label="Next step"
                    onClick={() => select((active + 1) % processSteps.length)}
                  >
                    →
                  </button>
                  {auto && inView && (
                    <span className="process__timer" key={active} aria-hidden="true">
                      <i style={{ animationDuration: `${DURATION}ms` }} />
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
