import { useId } from 'react';
import type { CSSProperties } from 'react';
import type { Project } from '../data/portfolio';

interface ProjectMockupProps {
  project: Project;
  className?: string;
}

function NovaMock({ areaId }: { areaId: string }) {
  return (
    <div className="pm pm-nova">
      <aside className="pn-side">
        <div className="pn-brand">
          <span className="pn-logo">N</span> Nova
        </div>
        <div className="pn-nav">
          <span className="on">Weekly brief</span>
          <span>Signals</span>
          <span>Explore</span>
          <span>Reports</span>
        </div>
        <div className="pn-side-foot">
          <i /> Acme team
        </div>
      </aside>
      <div className="pn-main">
        <div className="pn-top">
          <div>
            <small>Week 48 · Monday brief</small>
            <b>Good morning, Alex.</b>
          </div>
          <span className="pn-pill">
            <i /> Live data
          </span>
        </div>
        <div className="pn-kpis">
          <div>
            <small>Weekly active teams</small>
            <b>1,284</b>
            <em>↗ 12.4%</em>
          </div>
          <div>
            <small>Activation rate</small>
            <b>38.2%</b>
            <em>↗ 4.1%</em>
          </div>
          <div>
            <small>Time to first value</small>
            <b>2m 14s</b>
            <em>↘ 36s</em>
          </div>
        </div>
        <div className="pn-panels">
          <div className="pn-chart">
            <div className="pn-panel-head">
              <b>Momentum</b>
              <span>Last 8 weeks</span>
            </div>
            <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--a)" stopOpacity="0.34" />
                  <stop offset="1" stopColor="var(--a)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 92 C30 86 40 72 66 76 S110 60 134 64 S176 40 200 48 S242 20 268 24 S288 12 300 10 L300 110 L0 110 Z"
                fill={`url(#${areaId})`}
              />
              <path
                d="M0 92 C30 86 40 72 66 76 S110 60 134 64 S176 40 200 48 S242 20 268 24 S288 12 300 10"
                fill="none"
                stroke="var(--a2)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <div className="pn-days">
              <span>W1</span>
              <span>W2</span>
              <span>W3</span>
              <span>W4</span>
              <span>W5</span>
              <span>W6</span>
              <span>W7</span>
              <span>W8</span>
            </div>
          </div>
          <div className="pn-brief">
            <div className="pn-panel-head">
              <b>This week’s brief</b>
              <span>3 signals</span>
            </div>
            <div className="pn-brief-item">
              <i className="blue" />
              <div>
                <b>Onboarding is clicking</b>
                <p>New teams reach their first chart 36s faster.</p>
              </div>
            </div>
            <div className="pn-brief-item">
              <i className="green" />
              <div>
                <b>Reports bring teams back</b>
                <p>Shared reports returned 42 teams this week.</p>
              </div>
            </div>
            <div className="pn-brief-item">
              <i className="coral" />
              <div>
                <b>Watch mobile exports</b>
                <p>Two steps feel cramped under 390px.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LumenMock() {
  return (
    <div className="pm pm-lumen">
      <div className="pl-scene">
        <span className="pl-sun" />
        <span className="pl-arch a1" />
        <span className="pl-arch a2" />
        <span className="pl-arch a3" />
        <span className="pl-floor" />
        <span className="pl-stair s1" />
        <span className="pl-stair s2" />
        <span className="pl-stair s3" />
      </div>
      <div className="pl-nav">
        <b>LUMEN</b>
        <span>Work</span>
        <span>Studio</span>
        <span>Contact</span>
        <em>EST. 2012</em>
      </div>
      <div className="pl-copy">
        <small>Architecture · Light · Space</small>
        <b>
          Space, <br />
          in motion.
        </b>
      </div>
      <div className="pl-foot">
        <span>01 / 06 — Glass Pavilion</span>
        <span>Scroll to walk through ↗</span>
      </div>
      <span className="pl-badge">WebGL walkthrough</span>
    </div>
  );
}

function OrbitMock() {
  return (
    <div className="pm pm-orbit">
      <aside className="po-side">
        <div className="po-brand">
          <span className="po-logo">O</span> Orbit
        </div>
        <div className="po-nav">
          <span>Library</span>
          <span className="on">Notebooks</span>
          <span>Briefs</span>
        </div>
        <small className="po-side-label">Notebooks</small>
        <div className="po-notebooks">
          <span className="on">
            <b>Human attention</b>
            <small>12 sources · 4 notes</small>
          </span>
          <span>
            <b>Climate tech</b>
            <small>8 sources · 2 notes</small>
          </span>
          <span>
            <b>Spatial computing</b>
            <small>14 sources · 6 notes</small>
          </span>
        </div>
      </aside>
      <div className="po-main">
        <div className="po-top">
          <div>
            <small>Brief · Human attention</small>
            <b>What actually holds attention?</b>
          </div>
          <span className="po-pill">12 sources</span>
        </div>
        <div className="po-body">
          <div className="po-paper">
            <p className="po-lead">Across 12 studies, three patterns keep showing up:</p>
            <div className="po-point">
              <b>01</b>
              <p>
                Clear pacing beats constant stimulation.<sup>[1][4]</sup>
              </p>
            </div>
            <div className="po-point">
              <b>02</b>
              <p>
                Calm layouts are recalled more accurately a day later.<sup>[2][7]</sup>
              </p>
            </div>
            <div className="po-point">
              <b>03</b>
              <p>
                Agency — knowing what happens next — keeps people exploring.<sup>[4][9]</sup>
              </p>
            </div>
            <div className="po-quote">
              <i>“</i>
              <span>Attention follows trust. Trust follows clarity.</span>
            </div>
          </div>
          <div className="po-insight">
            <span className="po-insight-ic">✦</span>
            <small>Orbit synthesis</small>
            <b>Calm interfaces are remembered better.</b>
            <p>Supported by 4 sources in this notebook.</p>
            <div className="po-cites">
              <span>[1]</span>
              <span>[4]</span>
              <span>[7]</span>
              <span>[9]</span>
            </div>
            <div className="po-source">
              <i />
              <div>
                <b>The Shape of Quiet Interfaces</b>
                <small>pp. 14–18 · highlighted</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function KiteMock() {
  return (
    <div className="pm pm-kite">
      <div className="pk-nav">
        <b>KITE</b>
        <span>New in</span>
        <span>Bags</span>
        <span>Journal</span>
        <em>Bag (2)</em>
      </div>
      <div className="pk-hero">
        <div className="pk-copy">
          <small>Drop 04 · Field notes</small>
          <b>
            Carry less.
            <br />
            Notice more.
          </b>
          <p>Everyday bags made in small runs from recycled canvas and vegetable-tanned leather.</p>
          <div className="pk-actions">
            <span className="pk-btn">Add to bag — £128</span>
            <span className="pk-link">View the drop →</span>
          </div>
          <div className="pk-swatches">
            <i className="on" />
            <i />
            <i />
            <small>Colour · Clay</small>
          </div>
        </div>
        <div className="pk-visual">
          <span className="pk-blob" />
          <span className="pk-bag">
            <i className="pk-handle" />
            <i className="pk-pocket" />
            <i className="pk-tag" />
          </span>
          <span className="pk-note">No. 04 · made for daily detours</span>
        </div>
      </div>
      <div className="pk-strip">
        <span>
          <i className="one" />
          <b>The Day Tote</b>
          <small>£128 · 4 colours</small>
        </span>
        <span>
          <i className="two" />
          <b>The Sling</b>
          <small>£96 · 3 colours</small>
        </span>
        <span>
          <i className="three" />
          <b>The Weekender</b>
          <small>£184 · 2 colours</small>
        </span>
      </div>
    </div>
  );
}

function PulseMock() {
  return (
    <div className="pm pm-pulse">
      <aside className="pp-side">
        <div className="pp-brand">
          <span>P</span> Pulse
        </div>
        <div className="pp-nav">
          <span>Foundations</span>
          <span className="on">Components</span>
          <span>Patterns</span>
          <span>Brand themes</span>
        </div>
        <div className="pp-version">v2.4 · 48 primitives</div>
      </aside>
      <div className="pp-main">
        <div className="pp-top">
          <div>
            <small>Design system · Core</small>
            <b>One system. Every brand.</b>
          </div>
          <span className="pp-pill">Synced with code</span>
        </div>
        <div className="pp-grid">
          <div className="pp-card pp-swatches">
            <small>Colour tokens</small>
            <div className="pp-swatch-row">
              <i style={{ background: '#FF8AD8' }} />
              <i style={{ background: '#B18AFF' }} />
              <i style={{ background: '#4A9BFF' }} />
              <i style={{ background: '#1FD68E' }} />
              <i style={{ background: '#FFD43B' }} />
              <i style={{ background: '#0B0B2A' }} />
            </div>
            <div className="pp-token-labels">
              <span>brand.300</span>
              <span>ink.900</span>
            </div>
          </div>
          <div className="pp-card pp-type">
            <small>Typography</small>
            <b>Aa</b>
            <span>Funnel Display / 64</span>
            <p>Good systems disappear into the work.</p>
          </div>
          <div className="pp-card pp-buttons">
            <small>Actions</small>
            <span className="pp-btn primary">Primary →</span>
            <span className="pp-btn secondary">Secondary</span>
            <span className="pp-btn ghost">Ghost</span>
          </div>
          <div className="pp-card pp-fields">
            <small>Inputs &amp; states</small>
            <div className="pp-input">
              <span>Email address</span>
              <i className="pp-focus" />
            </div>
            <div className="pp-toggle-row">
              <span className="pp-toggle">
                <i />
              </span>
              <small>Notifications on</small>
            </div>
            <div className="pp-toast">
              <i>✓</i> Tokens published
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HarborMock() {
  return (
    <div className="pm pm-harbor">
      <div className="ph-nav">
        <b>Harbor</b>
        <span>Stays</span>
        <span>Map</span>
        <span>Journal</span>
        <em>Saved · 2</em>
      </div>
      <div className="ph-body">
        <div className="ph-map">
          <span className="ph-coast c1" />
          <span className="ph-coast c2" />
          <span className="ph-coast c3" />
          <span className="ph-pin p1" />
          <span className="ph-pin p2" />
          <span className="ph-pin p3" />
          <div className="ph-map-card">
            <small>St Ives · Cornwall</small>
            <b>Three nights by the water</b>
            <span>From £420 · 2 guests</span>
          </div>
        </div>
        <div className="ph-book">
          <small>Plan your stay</small>
          <b>Find your quiet corner.</b>
          <div className="ph-field">
            <span>Dates</span>
            <b>12 — 15 June</b>
          </div>
          <div className="ph-field">
            <span>Guests</span>
            <b>2 adults</b>
          </div>
          <div className="ph-total">
            <span>Total, all in</span>
            <b>£420</b>
          </div>
          <span className="ph-btn">Check availability →</span>
          <em>Free cancellation · No booking fee</em>
        </div>
      </div>
    </div>
  );
}

export function ProjectMockup({ project, className = '' }: ProjectMockupProps) {
  const rawId = useId();
  const areaId = `${rawId.replace(/[^a-zA-Z0-9]/g, '')}-area`;
  const style = {
    '--a': project.accent,
    '--a2': project.accent2,
    '--tint': project.tint,
  } as CSSProperties;

  return (
    <div className={`pm-window ${className}`.trim()} style={style} aria-hidden="true">
      <div className="pm-bar">
        <span className="pm-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pm-url">{project.name.toLowerCase()}.hexoda.dev</span>
        <span className="pm-live">
          <i /> Live preview
        </span>
      </div>
      <div className="pm-screen-wrap">
        {project.kind === 'nova' && <NovaMock areaId={areaId} />}
        {project.kind === 'lumen' && <LumenMock />}
        {project.kind === 'orbit' && <OrbitMock />}
        {project.kind === 'kite' && <KiteMock />}
        {project.kind === 'pulse' && <PulseMock />}
        {project.kind === 'harbor' && <HarborMock />}
      </div>
    </div>
  );
}

export default ProjectMockup;
