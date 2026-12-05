import Image from 'next/image';
import Reveal from '../Reveal';
import TiltCard from '../TiltCard';
import { site } from '@/data/site';

const pillars = [
  {
    n: '01',
    title: 'Dubai-based, internationally minded',
    text: 'Years of delivering projects for clients, brands and teams in Dubai and on international projects — across exhibitions, retail, events and corporate spaces.',
  },
  {
    n: '02',
    title: 'Design, 3D and technical — in one person',
    text: 'From brand graphics and spatial concepts to photoreal renders and AutoCAD fabrication drawings, the whole design chain stays consistent.',
  },
  {
    n: '03',
    title: 'Real production knowledge',
    text: 'Hands-on with fabricators, CNC operators, printers and installers. Designs are made to be built — on budget, on time, on site.',
  },
];

const stats = [
  { value: `${site.experienceYears}+`, label: 'Years of experience' },
  { value: '6', label: 'Design & production disciplines' },
  { value: '8', label: 'Professional software tools' },
  { value: '1', label: 'Partner from concept to install' },
];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__grid">
          <Reveal className="about__portrait-wrap">
            <TiltCard className="about__portrait">
              {site.portrait ? (
                <Image
                  src={site.portrait}
                  alt={`Portrait of ${site.name}`}
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  className="media__img"
                />
              ) : (
                <div className="portrait-placeholder" role="img" aria-label="Portrait placeholder">
                  <span className="display">{site.monogram}</span>
                  <small>Professional photo — add to /public/images/profile</small>
                </div>
              )}
              <div className="about__badge">
                <span className="display">{site.experienceYears}+</span>
                <small>Years in Dubai&apos;s creative &amp; production industry</small>
              </div>
            </TiltCard>
          </Reveal>

          <div className="about__text">
            <Reveal>
              <p className="eyebrow">About Me</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title display">
                Creativity that <em>gets built.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead">
                I&apos;m Muazzam — a Dubai-based technical production designer with over seven years of hands-on
                experience across exhibition stands, events, brand activations, interiors, 3D visualization and
                fabrication drawings. Today I work with {site.company}, a Dubai production company that designs,
                fabricates and delivers events, retail displays, exhibitions and installations for brands across the
                UAE.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p>
                My work doesn&apos;t stop at the concept. I understand the full journey of a project — from the first
                creative idea to technical drawings, material selection, production, fabrication and final
                installation. I work closely with clients, design teams, suppliers, fabricators, CNC operators,
                printing teams and installers to turn ideas into spaces people can walk into.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p>
                That combination — a designer&apos;s eye with a production mindset — means fewer surprises, smarter
                material choices and results that look on site exactly as they did on screen.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="pillars">
          {pillars.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1} className="pillar">
              <span className="pillar__n">{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stat">
              <span className="stat__value display">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
