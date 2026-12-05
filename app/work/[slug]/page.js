import Link from 'next/link';
import { notFound } from 'next/navigation';
import Media from '@/components/Media';
import Reveal from '@/components/Reveal';
import CaseGallery from '@/components/case/CaseGallery';
import { projects, getProject, getCategory, getProjectImage } from '@/data/projects';
import { site } from '@/data/site';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getProject(params.slug);
  if (!p) return {};
  const image = getProjectImage(p);
  return {
    title: `${p.title} — ${getCategory(p.category)?.label}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      title: `${p.title} | ${site.name}`,
      description: p.summary,
      url: `/work/${p.slug}`,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

const TBA = <span className="tba">To be added</span>;

export default function ProjectPage({ params }) {
  const p = getProject(params.slug);
  if (!p) notFound();

  const index = projects.indexOf(p);
  const next = projects[(index + 1) % projects.length];
  const category = getCategory(p.category);
  const cover = getProjectImage(p);

  const meta = [
    ['Category', category?.label],
    ['Client', p.client],
    ['Delivered with', p.company],
    ['Year', p.year],
    ['Location', p.location],
    ['Role', p.role],
    ['Tools', p.tools?.join(', ')],
  ].filter(([, v]) => v);

  return (
    <article className="case">
      <header className="case-hero">
        <div className="case-hero__media">
          <Media src={cover} alt={p.title} category={p.category} label={category?.label} priority sizes="100vw" />
        </div>
        <div className="case-hero__shade" aria-hidden="true" />
        <div className="container case-hero__content">
          <Link href="/#work" className="case-back">
            ← All projects
          </Link>
          <Reveal>
            <p className="eyebrow">
              {String(index + 1).padStart(2, '0')} — {category?.label}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="case-hero__title display">{p.title}</h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="case-hero__summary">{p.summary}</p>
          </Reveal>
        </div>
      </header>

      <section className="container case-meta" aria-label="Project details">
        {meta.map(([k, v]) => (
          <Reveal key={k} className="case-meta__item">
            <span>{k}</span>
            <p>{v || TBA}</p>
          </Reveal>
        ))}
      </section>

      <section className="container case-block">
        <Reveal className="case-block__label">
          <span>01</span> Project Overview
        </Reveal>
        <Reveal className="case-block__body" delay={0.05}>
          <p className="lead">{p.overview || TBA}</p>
        </Reveal>
      </section>

      <section className="container case-block">
        <Reveal className="case-block__label">
          <span>02</span> Design Concept
        </Reveal>
        <Reveal className="case-block__body" delay={0.05}>
          <p className="case-quote display">{p.concept || TBA}</p>
        </Reveal>
      </section>

      <CaseGallery project={p} part="primary" />

      <section className="container case-block">
        <Reveal className="case-block__label">
          <span>03</span> {p.company ? 'Scope of Work' : 'My Responsibilities'}
        </Reveal>
        <Reveal className="case-block__body" delay={0.05}>
          {p.responsibilities?.length ? (
            <ul className="case-list">
              {p.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : (
            TBA
          )}
        </Reveal>
      </section>

      <section className="container case-block">
        <Reveal className="case-block__label">
          <span>04</span> Design &amp; Production Process
        </Reveal>
        <div className="case-block__body">
          {p.process?.length ? (
            <ol className="case-steps">
              {p.process.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.06}>
                  <span className="case-steps__n display">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          ) : (
            TBA
          )}
        </div>
      </section>

      <CaseGallery project={p} part="secondary" />

      <section className="container case-block">
        <Reveal className="case-block__label">
          <span>05</span> Final Result
        </Reveal>
        <Reveal className="case-block__body" delay={0.05}>
          <p className="lead">{p.result || <span className="tba">Final result details to be added.</span>}</p>
          {p.credit && <p className="case-credit">{p.credit}</p>}
        </Reveal>
      </section>

      <Link href={`/work/${next.slug}`} className="case-next">
        <div className="container case-next__inner">
          <span className="eyebrow">Next Project</span>
          <span className="case-next__title display">
            {next.title} <i aria-hidden="true">→</i>
          </span>
          <span className="case-next__cat">{getCategory(next.category)?.label}</span>
        </div>
      </Link>
    </article>
  );
}
