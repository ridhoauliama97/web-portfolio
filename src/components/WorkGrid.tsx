import type { CSSProperties } from 'react';
import { projects } from '../data/portfolio';
import { Link } from '../lib/router';
import { ProjectMockup } from './ProjectMockup';

export function WorkGrid() {
  return (
    <section id="projects" className="workgrid" aria-labelledby="projects-title">
      <div className="workgrid-in">
        <div className="workgrid-head">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="projects-title">
              Built to be used. <span>Designed to be remembered.</span>
            </h2>
          </div>
          <p>
            Six recent projects, each designed and built end to end. Open any card for the short story behind it — the
            problem, the choices and what shipped.
          </p>
        </div>

        <div className="workgrid-list">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              to={`/work/${project.slug}`}
              className="work-card"
              style={{ '--a': project.accent, '--a2': project.accent2, '--tint': project.tint } as CSSProperties}
              aria-label={`${project.name} — ${project.category}. View case study.`}
            >
              <div className="work-card-visual">
                <ProjectMockup project={project} />
              </div>
              <div className="work-card-body">
                <div className="work-card-meta">
                  <span>
                    {String(index + 1).padStart(2, '0')} · {project.category}
                  </span>
                  <small>{project.year}</small>
                </div>
                <h3>
                  {project.name} <span aria-hidden="true">↗</span>
                </h3>
                <p>{project.tagline}</p>
                <div className="work-card-foot">
                  <div className="work-card-tags">
                    {project.stack.slice(0, 4).map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                  <span className="work-card-link">
                    View case study <span aria-hidden="true">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
