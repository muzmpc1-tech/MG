'use client';

import Reveal from '../Reveal';
import TiltCard from '../TiltCard';
import Media from '../Media';
import { services } from '@/data/services';
import { getCategoryImage } from '@/data/projects';
import { scrollToId } from '@/lib/scroll';

export default function Services() {
  const openCategory = (category) => {
    window.dispatchEvent(new CustomEvent('work:filter', { detail: category }));
    scrollToId('work');
  };

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-head">
          <Reveal>
            <p className="eyebrow">What I Do</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="section-title display">
              Six disciplines. <em>One workflow.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-intro">
              Each discipline feeds the next — graphics shape the space, 3D proves the idea, drawings make it buildable
              and production brings it to life.
            </p>
          </Reveal>
        </div>

        <div className="services__grid">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.08}>
              <TiltCard
                as="button"
                type="button"
                className="service-card"
                onClick={() => openCategory(s.category)}
                aria-label={`${s.title} — view related projects`}
                max={6}
              >
                <div className="service-card__media">
                  <Media
                    src={s.image || getCategoryImage(s.category)}
                    alt={s.title}
                    category={s.category}
                    label={s.title}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="service-card__body">
                  <div className="service-card__top">
                    <span className="service-card__n">{s.number}</span>
                    <span className="service-card__arrow" aria-hidden="true">↗</span>
                  </div>
                  <h3 className="display">{s.title}</h3>
                  <p>{s.description}</p>
                  <ul>
                    {s.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
                <span className="tilt__shine" aria-hidden="true" />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
