import { useRef } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { processPhases } from '../data/portfolio';
import type { InquiryRequest } from '../lib/inquiry';
import { useSceneIndex } from '../hooks/useScene';
import { Mascot } from './Mascot';

interface ProcessStoryProps {
  onInquiry: (draft: InquiryRequest) => void;
}

const phaseColors = ['#1FD68E', '#FF8AD8', '#4A9BFF', '#FFD43B'];

export function ProcessStory({ onInquiry }: ProcessStoryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const active = useSceneIndex(sectionRef, processPhases.length);
  const phase = processPhases[active];

  return (
    <section id="process" className="process" ref={sectionRef} aria-labelledby="process-title">
      <div className="process-sticky">
        <div className="process-head">
          <p className="eyebrow">How it works</p>
          <h2 id="process-title">
            A simple process for <span>every project.</span>
          </h2>
        </div>

        <div className="process-stage">
          <div
            className="process-win"
            role="img"
            aria-label={`Process preview, phase ${active + 1} of ${processPhases.length}: ${phase.title}. ${phase.note}`}
          >
            <div className="hx-bar" aria-hidden="true">
              <span className="hx-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="hx-url">app.hexoda · new-project</span>
              <span className="hx-live">
                <b />
                <span>1 partner · you</span>
              </span>
            </div>

            <div className="process-body" aria-hidden="true">
              <aside className="process-side">
                <div className="hx-ws">
                  <span className="hx-ws-logo">H</span>
                  <span>
                    <b>Hexoda</b> <small>studio</small>
                  </span>
                </div>
                <div className="hx-search">
                  <span>Search projects</span>
                  <kbd>⌘K</kbd>
                </div>
                <p className="hx-lab">Phases</p>
                <div className="process-steps">
                  {processPhases.map((item, index) => (
                    <div key={item.id} className={`process-step ${active === index ? 'on' : ''} ${active > index ? 'done' : ''}`.trim()}>
                      <span className="process-step-num" style={{ background: active === index ? phaseColors[index] : undefined }}>
                        {active > index ? <Check size={13} strokeWidth={3} /> : `0${index + 1}`}
                      </span>
                      <span className="process-step-copy">
                        <b>{item.short}</b>
                        <small>{index === 0 ? 'Goal & scope' : index === 1 ? 'Roadmap & flows' : index === 2 ? 'Design + code' : 'QA & handover'}</small>
                      </span>
                    </div>
                  ))}
                </div>
                <p className="hx-lab">Status</p>
                <div className="process-side-note">
                  <span className="status-dot" />
                  <span>
                    <b>{active === 3 ? 'Ready for launch' : 'On track'}</b>
                    <small>Week {active + 1} of 4 · weekly demo Friday</small>
                  </span>
                </div>
                <div className="hx-plan process-plan">
                  <span className="hx-spark" />
                  <span>One plan · one thread</span>
                </div>
              </aside>

              <div className="process-main">
                {/* Phase 1 — Scope */}
                <div className={`process-pane ${active === 0 ? 'on' : ''}`.trim()}>
                  <p className="process-kicker">Phase 01 · Scope</p>
                  <div className="hx-msg hx-you process-you">
                    <span className="hx-me">Y</span>
                    <div>
                      <div className="hx-who">
                        You <time>9:41</time>
                      </div>
                      <span className="hx-txt">A spatial portfolio for a boutique architecture studio.</span>
                    </div>
                  </div>
                  <div className="process-field">
                    <span>New project</span>
                    <p>
                      Launch by Friday with one clear story<span className="caret" />
                    </p>
                  </div>
                  <div className="process-assembling">
                    <h3>Assembling the plan</h3>
                    <span>1 of 4 scoped</span>
                  </div>
                  <div className="process-cards">
                    <div className="process-card ready">
                      <Mascot type="orb" />
                      <div>
                        <b>Strategy</b>
                        <span>Scope, users &amp; architecture</span>
                        <small>
                          <span className="status-dot" /> Ready · brief shaped
                        </small>
                      </div>
                    </div>
                    <div className="process-card">
                      <Mascot type="cone" />
                      <div>
                        <b>Design</b>
                        <span>Interface &amp; identity</span>
                        <small className="muted">
                          <span className="spinner" /> Exploring directions…
                        </small>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phase 2 — Blueprint */}
                <div className={`process-pane ${active === 1 ? 'on' : ''}`.trim()}>
                  <p className="process-kicker">Phase 02 · Blueprint</p>
                  <h3 className="process-pane-title">Your build plan, at a glance</h3>
                  <p className="process-pane-sub">Six weeks, four clear milestones, one owner.</p>
                  <div className="process-roadmap">
                    <div className="process-road-row done">
                      <span className="process-road-week">Week 1</span>
                      <span className="process-road-dot" style={{ background: '#1FD68E' }} />
                      <span className="process-road-copy">
                        <b>Scope &amp; story</b>
                        <small>Goals, audience, sitemap and copy direction</small>
                      </span>
                      <span className="process-road-tag">Done</span>
                    </div>
                    <div className="process-road-row done">
                      <span className="process-road-week">Week 2</span>
                      <span className="process-road-dot" style={{ background: '#FF8AD8' }} />
                      <span className="process-road-copy">
                        <b>Visual direction</b>
                        <small>Type, colour, motion language and key frames</small>
                      </span>
                      <span className="process-road-tag">Done</span>
                    </div>
                    <div className="process-road-row active">
                      <span className="process-road-week">Weeks 3–5</span>
                      <span className="process-road-dot" style={{ background: '#4A9BFF' }} />
                      <span className="process-road-copy">
                        <b>Design &amp; build</b>
                        <small>Interface, WebGL scene, CMS and content</small>
                      </span>
                      <span className="process-road-tag now">In progress</span>
                    </div>
                    <div className="process-road-row">
                      <span className="process-road-week">Week 6</span>
                      <span className="process-road-dot" style={{ background: '#FFD43B' }} />
                      <span className="process-road-copy">
                        <b>QA &amp; launch</b>
                        <small>Accessibility, performance, handover and go-live</small>
                      </span>
                      <span className="process-road-tag muted">Queued</span>
                    </div>
                  </div>
                  <div className="process-plan-bar">
                    <span style={{ width: '58%' }} />
                  </div>
                </div>

                {/* Phase 3 — Build */}
                <div className={`process-pane ${active === 2 ? 'on' : ''}`.trim()}>
                  <p className="process-kicker">Phase 03 · Build</p>
                  <div className="process-build-grid">
                    <div className="process-code">
                      <div className="process-code-top">
                        <span>Hero.tsx</span>
                        <small>TypeScript · live</small>
                      </div>
                      <pre>
                        <code>
                          <span className="c-key">export function</span> <span className="c-fn">Hero</span>() {'{'}
                          {'\n'}  <span className="c-key">const</span> scene = <span className="c-fn">useScene</span>(<span className="c-str">'lumen'</span>);
                          {'\n'}  <span className="c-key">return</span> (
                          {'\n'}    &lt;<span className="c-tag">Canvas</span> scene={'{'}scene{'}'}&gt;
                          {'\n'}      &lt;<span className="c-tag">Headline</span>&gt;Space, in motion.&lt;/<span className="c-tag">Headline</span>&gt;
                          {'\n'}    &lt;/<span className="c-tag">Canvas</span>&gt;
                          {'\n'}  );
                          {'\n'}{'}'}
                        </code>
                      </pre>
                    </div>
                    <div className="process-preview">
                      <div className="process-preview-bar">
                        <span>
                          <i />
                          <i />
                          <i />
                        </span>
                        <small>lumen.hexoda.dev</small>
                      </div>
                      <div className="process-preview-canvas">
                        <span className="pv-sun" />
                        <span className="pv-arch a1" />
                        <span className="pv-arch a2" />
                        <span className="pv-floor" />
                        <div className="pv-copy">
                          <small>Lumen Studio · Selected works</small>
                          <b>Space, in motion.</b>
                          <span>Explore the walkthrough →</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phase 4 — Launch */}
                <div className={`process-pane ${active === 3 ? 'on' : ''}`.trim()}>
                  <p className="process-kicker">Phase 04 · Launch</p>
                  <div className="process-launch-head">
                    <div>
                      <h3 className="process-pane-title">Launch checklist</h3>
                      <p className="process-pane-sub">Everything checked. Nothing left to chance.</p>
                    </div>
                    <span className="process-pass">
                      <Sparkles size={14} aria-hidden="true" /> 4 of 4 passed
                    </span>
                  </div>
                  <div className="process-checks">
                    {[
                      ['Performance budget met', 'Critical path under 90 kB · 0.7s first paint'],
                      ['Accessible by default', 'WCAG 2.2 AA · keyboard paths and screen-reader labels'],
                      ['Responsive on six breakpoints', 'From 360px phones to 5K displays'],
                      ['Handover pack ready', 'Repo, design tokens, docs, analytics and a walkthrough video'],
                    ].map(([title, meta]) => (
                      <div key={title} className="process-check">
                        <span className="process-check-mark">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <span>
                          <b>{title}</b>
                          <small>{meta}</small>
                        </span>
                        <span className="process-check-done">Passed</span>
                      </div>
                    ))}
                  </div>
                  <div className="process-launch-note">
                    <Mascot type="loop" />
                    <p>
                      <b>Ready when you are.</b> Launch day is just a Tuesday with better coffee.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating cards — visual only */}
          <div className={`process-float pf-1 ${active === 0 ? 'on' : ''}`.trim()} aria-hidden="true">
            <span className="pf-icon green">
              <Check size={16} strokeWidth={3} />
            </span>
            <span>
              <b>Brief captured</b>
              <small>Scope · one page</small>
            </span>
          </div>
          <div className={`process-float pf-2 ${active === 1 ? 'on' : ''}`.trim()} aria-hidden="true">
            <span className="pf-icon pink">
              <Sparkles size={16} />
            </span>
            <span>
              <b>Plan ready</b>
              <small>4 phases · 1 owner</small>
            </span>
          </div>
          <div className={`process-float pf-3 ${active === 2 ? 'on' : ''}`.trim()} aria-hidden="true">
            <span className="pf-icon blue">
              <Sparkles size={16} />
            </span>
            <span>
              <b>Tokens synced</b>
              <small>Figma ↔ code</small>
            </span>
          </div>
          <div className={`process-float pf-4 ${active === 2 ? 'on' : ''}`.trim()} aria-hidden="true">
            <span className="pf-icon green">
              <Check size={16} strokeWidth={3} />
            </span>
            <span>
              <b>Preview live</b>
              <small>staging build ready</small>
            </span>
          </div>
          <div className={`process-float pf-5 ${active === 3 ? 'on' : ''}`.trim()} aria-hidden="true">
            <span className="pf-icon green">
              <Check size={16} strokeWidth={3} />
            </span>
            <span>
              <b>Shipped!</b>
              <small>4 of 4 checks passed</small>
            </span>
          </div>

          <button type="button" className="btn process-cta" onClick={() => onInquiry({ projectType: 'Launch sprint' })}>
            Start your project
            <span className="btn-circle" aria-hidden="true">
              →
            </span>
          </button>
        </div>

        <p className="process-caption" aria-live="polite">
          <span>
            0{active + 1} / 0{processPhases.length}
          </span>
          {phase.short} — {phase.note}
        </p>
      </div>
    </section>
  );
}
