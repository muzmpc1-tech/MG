import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="not-found container">
      <p className="eyebrow">404</p>
      <h1 className="section-title display">
        This space is <em>still under construction.</em>
      </h1>
      <Link href="/" className="btn btn--gold">
        Back to the portfolio →
      </Link>
    </section>
  );
}
