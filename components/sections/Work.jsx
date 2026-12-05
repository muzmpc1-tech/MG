'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal, { ease } from '../Reveal';
import Media from '../Media';
import { categories, projects, getCategory, getProjectImage } from '@/data/projects';

// Repeating span pattern gives the grid an editorial rhythm.
const spans = ['w-7', 'w-5', 'w-4', 'w-4', 'w-4', 'w-5', 'w-7', 'w-6', 'w-6'];

export default function Work() {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const onFilter = (e) => setFilter(e.detail || 'all');
    window.addEventListener('work:filter', onFilter);
    return () => window.removeEventListener('work:filter', onFilter);
  }, []);

  const list = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const counts = useMemo(() => {
    const c = {};
    projects.forEach((p) => {
      c[p.category] = (c[p.category] || 0) + 1;
    });
    return c;
  }, []);

  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <Reveal>
              <p className="eyebrow">Selected Work</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title display">
                Projects, from <em>render</em> to <em>reality.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="section-intro">
              A selection of exhibition, interior, branding, event, visualization and fabrication work. Open any
              project for the full story — concept, responsibilities, process and result.
            </p>
          </Reveal>
        </div>

        <Reveal className="filters" role="tablist" aria-label="Filter projects by category">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            className={`chip ${filter === 'all' ? 'chip--active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All <sup>{projects.length}</sup>
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={filter === c.id}
              className={`chip ${filter === c.id ? 'chip--active' : ''}`}
              onClick={() => setFilter(c.id)}
              disabled={!counts[c.id]}
            >
              {c.label} <sup>{counts[c.id] || 0}</sup>
            </button>
          ))}
        </Reveal>

        <motion.div layout className="work__grid">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                layout
                key={p.slug}
                className={`work-card ${list.length > 1 ? spans[i % spans.length] : 'w-12'}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.7, ease, delay: Math.min(i, 6) * 0.04 }}
              >
                <Link href={`/work/${p.slug}`} className="work-card__link" aria-label={`Open case study: ${p.title}`}>
                  <div className="work-card__media">
                    <Media
                      src={getProjectImage(p)}
                      alt={p.title}
                      category={p.category}
                      label={getCategory(p.category)?.label}
                      sizes="(max-width: 768px) 100vw, 60vw"
                    />
                    <span className="work-card__view" aria-hidden="true">
                      View Case Study
                    </span>
                  </div>
                  <div className="work-card__info">
                    <span className="work-card__index">{String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="display">{p.title}</h3>
                      <p>{getCategory(p.category)?.label}</p>
                    </div>
                    <span className="work-card__arrow" aria-hidden="true">→</span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
