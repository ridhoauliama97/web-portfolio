import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import { Footer } from '../components/Footer';
import { Mascot } from '../components/Mascot';
import { ProjectMockup } from '../components/ProjectMockup';
import { projects } from '../data/portfolio';
import type { MascotType, Project } from '../data/portfolio';
import type { InquiryRequest } from '../lib/inquiry';
import { Link } from '../lib/router';

const mascotFor: Record<Project['kind'], MascotType> = {
  nova: 'block',
  lumen: 'pixel',
  orbit: 'orb',
  kite: 'can',
  pulse: 'cone',
  harbor: 'loop',
};

interface ProjectPageProps {
  project: Project;
  onInquiry: (draft: InquiryRequest) => void;
}

export function ProjectPage({ project, onInquiry }: ProjectPageProps) {
  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  const style = {
    '--a': project.accent,
    '--a2': project.accent2,
    '--tint': project.tint,
  } as CSSProperties;

  return (
    <>
      <article className="project-page" style={style}>
        <header className="project-hero">
          <div className="project-hero-in">
            <Link to="/#work" className="project-back">
              <span aria-hidden="true">←</span> All work
            </Link>

            <div className="project-hero-grid">
              <div className="project-hero-copy">
                <p className="eyebrow">
                  {project.category} · {project.year}
                </p>
                <h1>{project.name}</h1>
                <p className="project-tagline">{project.tagline}</p>
                <div className="project-hero-actions">
                  <Link to="/#contact" className="btn">
                    Start a project like this
                    <span className="btn-circle" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <Link to="/#work" className="project-ghost-link">
                    Back to all projects
                  </Link>
                </div>
              </div>
              <div className="project-hero-mascot" aria-hidden="true">
                <span className="project-hero-blob" />
                <Mascot type={mascotFor[project.kind]} />
              </div>
            </div>

            <dl className="project-meta">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Timeline</dt>
                <dd>{project.timeline}</dd>
              </div>
              <div>
                <dt>Platform</dt>
                <dd>{project.platform}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            </dl>

            <div className="project-visual" role="img" aria-label={`${project.name} interface preview — ${project.tagline}`}>
              <div className="project-visual-glow" aria-hidden="true" />
              <ProjectMockup project={project} />
            </div>
          </div>
        </header>

        <div className="project-body">
          <section className="project-intro">
            <p className="eyebrow">Overview</p>
            <p className="project-summary">{project.summary}</p>
          </section>

          <div className="project-two-col">
            <section>
              <p className="eyebrow">The challenge</p>
              <h2>What needed to change</h2>
              <p>{project.challenge}</p>
            </section>
            <section>
              <p className="eyebrow">The approach</p>
              <h2>How I shaped it</h2>
              <p>{project.approach}</p>
            </section>
          </div>

          <section className="project-highlights">
            <div className="project-section-head">
              <p className="eyebrow">What I built</p>
              <h2>Three details that make it work.</h2>
            </div>
            <div className="project-highlight-grid">
              {project.highlights.map((highlight, highlightIndex) => (
                <article key={highlight.title} className="project-highlight-card">
                  <span className="phc-num">0{highlightIndex + 1}</span>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.text}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="project-two-col project-outcome">
            <section>
              <p className="eyebrow">The outcome</p>
              <h2>Where it landed</h2>
              <p>{project.outcome}</p>
            </section>
            <div className="project-facts">
              <div>
                <h3>Services</h3>
                <div className="project-chip-row">
                  {project.services.map((service) => (
                    <span key={service}>{service}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3>Stack</h3>
                <div className="project-chip-row">
                  {project.stack.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section className="project-next" aria-labelledby="next-project-title">
            <Link
              to={`/work/${next.slug}`}
              className="project-next-card"
              style={{ '--a': next.accent, '--a2': next.accent2, '--tint': next.tint } as CSSProperties}
            >
              <div className="project-next-copy">
                <p className="eyebrow">Next case study</p>
                <h2 id="next-project-title">{next.name}</h2>
                <p>{next.tagline}</p>
                <span className="project-next-link">
                  View project <ArrowRight size={18} aria-hidden="true" />
                </span>
              </div>
              <div className="project-next-mascot" aria-hidden="true">
                <Mascot type={mascotFor[next.kind]} />
              </div>
            </Link>
          </section>
        </div>
      </article>
      <Footer onInquiry={onInquiry} />
    </>
  );
}
