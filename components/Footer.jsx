import ScrollLink from './ScrollLink';
import { site, navLinks } from '@/data/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__big display" aria-hidden="true">
          Muazzam <em>Iqbal</em>
        </div>
        <div className="footer__row">
          <p>
            © {new Date().getFullYear()} {site.name}. {site.locationShort}.
          </p>
          <nav className="footer__links" aria-label="Footer">
            {navLinks.map((l) => (
              <ScrollLink key={l.id} to={l.id}>
                {l.label}
              </ScrollLink>
            ))}
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </nav>
          <ScrollLink to="top" className="footer__top">
            Back to top ↑
          </ScrollLink>
        </div>
      </div>
    </footer>
  );
}
