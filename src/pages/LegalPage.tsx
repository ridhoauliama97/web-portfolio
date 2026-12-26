import { Logo } from '../components/Logo';
import { legalPages, site } from '../data/portfolio';
import type { LegalPage as LegalPageData } from '../data/portfolio';
import { Link } from '../lib/router';

interface LegalPageProps {
  page: LegalPageData;
}

export function LegalPage({ page }: LegalPageProps) {
  const hasToc = page.sections.length > 2;

  return (
    <div className="legal-page">
      <header className="legal-top">
        <Link to="/" className="legal-brand" aria-label="Hexoda — home">
          <Logo markSize={24} />
        </Link>
        <Link to="/" className="legal-go">
          <span aria-hidden="true">←</span> Back to portfolio
        </Link>
      </header>

      <main className="legal-main" id="main-content">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p className="legal-lead">{page.lead}</p>

        {hasToc && (
          <nav className="legal-toc" aria-label="On this page">
            <p>On this page</p>
            <ol>
              {page.sections.map((section, index) => (
                <li key={section.heading}>
                  <a href={`#${page.slug}-${index}`}>{section.heading}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {page.sections.map((section, index) => (
          <section key={section.heading} id={`${page.slug}-${index}`} className="legal-section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="legal-callout">
          <div>
            <b>Still have a question?</b>
            <p>
              Email{' '}
              <a href={`mailto:${site.email}`} className="inline-link">
                {site.email}
              </a>{' '}
              or send a note through the contact form — I usually reply within one working day.
            </p>
          </div>
          <Link to="/#contact" className="btn dark">
            Start a conversation <span aria-hidden="true">→</span>
          </Link>
        </div>
      </main>

      <footer className="legal-foot">
        <nav aria-label="Legal pages">
          {legalPages.map((item) => (
            <Link key={item.slug} to={`/${item.slug}`} aria-current={item.slug === page.slug ? 'page' : undefined}>
              {item.title}
            </Link>
          ))}
        </nav>
        <p>© 2026 Hexoda · Made with care, not cookies.</p>
      </footer>
    </div>
  );
}
