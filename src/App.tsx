import { useCallback, useEffect, useMemo, useState } from 'react';
import { BgCanvas } from './components/BgCanvas';
import { CookieNotice } from './components/CookieNotice';
import { Nav } from './components/Nav';
import { Preloader } from './components/Preloader';
import { legalPages, projectBySlug, site } from './data/portfolio';
import type { InquiryDraft, InquiryRequest } from './lib/inquiry';
import { Link, RouterProvider, scrollToId, useRouter } from './lib/router';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { ProjectPage } from './pages/ProjectPage';

function NotFound() {
  return (
    <section className="notfound">
      <p className="eyebrow">404 · Wrong turn</p>
      <h1>
        This page took a <span>creative detour.</span>
      </h1>
      <p>The link is broken or the page moved. Let’s get you back to the good stuff.</p>
      <div className="notfound-actions">
        <Link to="/" className="btn">
          Back to home <span className="btn-circle" aria-hidden="true">→</span>
        </Link>
        <Link to="/#work" className="project-ghost-link">
          Browse selected work
        </Link>
      </div>
    </section>
  );
}

function AppShell() {
  const { path, navigate } = useRouter();
  const [inquiry, setInquiry] = useState<InquiryDraft | null>(null);

  const requestInquiry = useCallback(
    (draft: InquiryRequest) => {
      setInquiry({ ...draft, nonce: Date.now() });
      if (path === '/') {
        scrollToId('contact');
      } else {
        navigate('/#contact');
      }
    },
    [path, navigate],
  );

  const legal = legalPages.find((page) => `/${page.slug}` === path);
  const projectSlug = path.startsWith('/work/') ? path.slice('/work/'.length) : '';
  const project = projectSlug ? projectBySlug(projectSlug) : undefined;

  const { title, description } = useMemo(() => {
    if (path === '/') {
      return {
        title: site.seoTitle,
        description: site.seoDescription,
      };
    }
    if (project) {
      return {
        title: `${project.name} — Case study · ${site.name}`,
        description: project.tagline,
      };
    }
    if (legal) {
      return {
        title: `${legal.title} · ${site.name}`,
        description: legal.lead,
      };
    }
    return { title: `Page not found · ${site.name}`, description: 'The page you were looking for could not be found.' };
  }, [path, project, legal]);

  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
  }, [title, description]);

  let content;
  if (path === '/') {
    content = <HomePage inquiry={inquiry} onInquiry={requestInquiry} />;
  } else if (project) {
    content = <ProjectPage project={project} onInquiry={requestInquiry} />;
  } else if (legal) {
    content = <LegalPage page={legal} />;
  } else {
    content = <NotFound />;
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Preloader />
      <BgCanvas />
      {!legal && <Nav />}
      {legal ? content : <main id="main-content">{content}</main>}
      <CookieNotice />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
