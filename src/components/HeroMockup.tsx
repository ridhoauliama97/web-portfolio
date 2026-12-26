import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { Mascot } from './Mascot';
import type { MascotType } from '../data/portfolio';

const STAGE_COUNT = 4;
const READY = [2, 3, 4, 5];

const projects: { name: string; sub: string; mascot: MascotType; badge?: string; activeAt: number }[] = [
  { name: '#nova-launch', sub: 'Frontend: plan is set — full stack + AI', mascot: 'block', activeAt: 0 },
  { name: 'Lumen', sub: 'Creative: 3 scenes ready', mascot: 'pixel', badge: '2', activeAt: 1 },
  { name: 'Orbit', sub: 'Strategy: research brief ready', mascot: 'orb', badge: '1', activeAt: 1 },
  { name: 'Kite', sub: 'Backend: preview deployed', mascot: 'can', activeAt: 2 },
  { name: 'Pulse', sub: 'Launch: 18 checks passed', mascot: 'loop', activeAt: 3 },
];

const handoffs = [
  { label: 'Plan & scope', doneAt: 0 },
  { label: 'Design tokens', doneAt: 1 },
  { label: 'Frontend build', doneAt: 2 },
  { label: 'QA & launch', doneAt: 3 },
];

const typing: { name: string; mascot: MascotType }[] = [
  { name: 'Design', mascot: 'pixel' },
  { name: 'Backend', mascot: 'can' },
  { name: 'Launch', mascot: 'loop' },
];

function MiniChip({ mascot, label }: { mascot: MascotType; label: string }) {
  return (
    <span className="hx-chip">
      <Mascot type={mascot} />
      {label}
    </span>
  );
}

function Toast({ mascot, title, meta }: { mascot: MascotType; title: string; meta: string }) {
  return (
    <div className="hx-toast">
      <Mascot type={mascot} />
      <span>
        <b>{title}</b>
        <small>{meta}</small>
      </span>
      <span className="hx-check">
        <Check size={11} strokeWidth={3} aria-hidden="true" />
      </span>
    </div>
  );
}

export function HeroMockup() {
  const [stage, setStage] = useState(0);
  const shotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = shotRef.current;
    let timer = 0;
    const start = () => {
      if (timer) return;
      timer = window.setInterval(() => {
        if (document.visibilityState === 'visible') {
          setStage((prev) => (prev + 1) % STAGE_COUNT);
        }
      }, 2900);
    };
    const stop = () => {
      if (!timer) return;
      window.clearInterval(timer);
      timer = 0;
    };
    // Pause the demo loop while the hero is offscreen or the tab is hidden.
    if (!el || typeof IntersectionObserver === 'undefined') {
      start();
      return stop;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else stop();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  const ready = READY[stage];
  const nextTyping = stage < 3 ? typing[stage] : null;

  return (
    <div
      ref={shotRef}
      className="hx-shot"
      role="img"
      aria-label="Preview of the Hexoda project workspace: a launch plan for Nova with updates from strategy, design, frontend, backend and launch."
    >
      <div className="hx-win" aria-hidden="true">
        <div className="hx-bar">
          <span className="hx-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="hx-url">app.hexoda · #nova-launch</span>
          <span className="hx-live">
            <b />
            <span>Full stack · AI-ready</span>
          </span>
        </div>

        <div className="hx-body">
          <aside className="hx-side">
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
            <p className="hx-lab">Disciplines</p>
            <div className="hx-team">
              {(['orb', 'cone', 'block', 'can', 'pixel', 'loop'] as MascotType[]).map((type, i) => (
                <Mascot key={type} type={type} className={i <= stage + 1 ? 'on' : ''} />
              ))}
            </div>
            <p className="hx-lab">Projects</p>
            <ul className="hx-chats">
              {projects.map((project, i) => (
                <li key={project.name} className={`${i === 0 ? 'on' : ''} ${stage >= project.activeAt && i === stage ? 'pulse' : ''}`.trim()}>
                  <Mascot type={project.mascot} />
                  <span className="hx-chat-copy">
                    <b>{project.name}</b>
                    <small>{project.sub}</small>
                  </span>
                  {project.badge && <span className="hx-badge-count">{project.badge}</span>}
                </li>
              ))}
            </ul>
            <div className="hx-plan">
              <span className="hx-spark" />
              <span>Design × Code × AI</span>
            </div>
          </aside>

          <div className="hx-main">
            <div className="hx-head">
              <b>#nova-launch</b>
              <span className="hx-tabs">
                <span className="on">Overview</span>
                <span>Board</span>
              </span>
              <small>Full stack · AI</small>
            </div>

            <div className="hx-kit">
              <b>Project plan</b>
              <span className="hx-count">{ready} of 5 milestones</span>
              <span className="hx-progress">
                <i style={{ transform: `scaleX(${ready / 5})` }} />
              </span>
            </div>

            <div className="hx-stage">
              <div className="hx-feed">
                <div className="hx-msg hx-you">
                  <span className="hx-me">Y</span>
                  <div>
                    <div className="hx-who">
                      You <time>9:41</time>
                    </div>
                    <span className="hx-txt">Launch Nova’s new analytics workspace this week.</span>
                  </div>
                </div>

                <div className="hx-msg" key={`block-${stage >= 0}`}>
                  <Mascot type="block" className="hx-av" />
                  <div>
                    <div className="hx-who">
                      Frontend <span className="hx-role">engineering</span> <time>9:41</time>
                    </div>
                    <p>On it. One plan, four workstreams — scope, design, build and launch.</p>
                    <div className="hx-chips">
                      <MiniChip mascot="orb" label="Strategy" />
                      <MiniChip mascot="pixel" label="Design" />
                      <MiniChip mascot="block" label="Frontend" />
                      <MiniChip mascot="can" label="Backend" />
                      <MiniChip mascot="loop" label="Launch" />
                    </div>
                  </div>
                </div>

                {stage >= 1 && (
                  <div className="hx-msg hx-new">
                    <Mascot type="pixel" className="hx-av" />
                    <div>
                      <div className="hx-who">
                        Design <span className="hx-role">interface</span> <time>9:42</time>
                      </div>
                      <p>Three directions, one system. Tokens and type are ready.</p>
                      <div className="hx-swatches">
                        <span className="s1">
                          <i />
                          <i />
                        </span>
                        <span className="s2">
                          <i />
                          <i />
                        </span>
                        <span className="s3">
                          <i />
                          <i />
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {stage >= 2 && (
                  <div className="hx-msg hx-new">
                    <Mascot type="can" className="hx-av" />
                    <div>
                      <div className="hx-who">
                        Backend <span className="hx-role">api &amp; data</span> <time>9:43</time>
                      </div>
                      <p>API wired, auth in place. Preview is live on staging.</p>
                    </div>
                  </div>
                )}

                {stage >= 3 && (
                  <div className="hx-msg hx-new">
                    <Mascot type="loop" className="hx-av" />
                    <div>
                      <div className="hx-who">
                        Launch <span className="hx-role">QA &amp; release</span> <time>9:44</time>
                      </div>
                      <p>Checked 18 states, fixed two edge cases. Ready to ship.</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="hx-toasts">
                {stage === 0 && <Toast mascot="pixel" title="Design tokens ready" meta="3 directions to review" />}
                {stage === 1 && <Toast mascot="block" title="Frontend started" meta="14 components queued" />}
                {stage === 1 && <Toast mascot="pixel" title="Design system ready" meta="Tokens synced to code" />}
                {stage === 2 && <Toast mascot="can" title="Preview deployed" meta="Preview live on staging" />}
                {stage === 2 && <Toast mascot="pixel" title="Design system ready" meta="Tokens synced to code" />}
                {stage === 3 && <Toast mascot="loop" title="QA passed" meta="18 of 18 checks" />}
                {stage === 3 && <Toast mascot="can" title="Preview deployed" meta="Preview live on staging" />}
              </div>

              <p className="hx-typing">
                {nextTyping ? (
                  <>
                    <Mascot type={nextTyping.mascot} />
                    <b>{nextTyping.name}</b> is typing
                    <span className="hx-typing-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                  </>
                ) : (
                  <>
                    <span className="hx-done-mark">
                      <Check size={11} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <b>All checks passed.</b> Ready when you are.
                  </>
                )}
              </p>
            </div>

            <div className="hx-comp">
              <span>Add a note to this project…</span>
              <span className="hx-comp-chip">
                <i />
                Design × Code × AI
              </span>
              <b>↑</b>
            </div>
          </div>

          <aside className="hx-right">
            <p className="hx-lab">Now</p>
            <p className="hx-due">
              Nova
              <small>Analytics workspace</small>
            </p>
            <p className="hx-lab">Live progress</p>
            <div className="hx-log">
              {handoffs.map((step) => {
                const done = stage >= step.doneAt;
                const current = !done && stage + 1 === step.doneAt;
                return (
                  <div key={step.label} className={`hx-step ${done ? 'done' : ''} ${current ? 'now' : ''}`.trim()}>
                    <span className="hx-step-mark">{done ? <Check size={11} strokeWidth={3} /> : <i />}</span>
                    <span>{step.label}</span>
                    <small>{done ? 'Done' : current ? 'Next' : 'Queued'}</small>
                  </div>
                );
              })}
            </div>
            <div className="hx-bill">
              <p className="hx-lab">Live status</p>
              <b>{stage === 3 ? 'Ready to launch' : 'On track'}</b>
              <span className="hx-tok">{ready} of 5 milestones ready</span>
              <small>0 handoff gaps</small>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
