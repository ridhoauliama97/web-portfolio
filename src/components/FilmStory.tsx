import { useRef } from 'react';
import type { ReactNode } from 'react';
import { Check, FileText, Sparkles } from 'lucide-react';
import { filmActs } from '../data/portfolio';
import type { MascotType } from '../data/portfolio';
import { useSceneIndex } from '../hooks/useScene';
import { Burst } from './Confetti';
import { Mascot } from './Mascot';

const sideChats: { name: string; sub: string; mascot: MascotType; badge?: string }[] = [
  { name: '#lumen-launch', sub: 'Design: here’s the plan', mascot: 'cone', badge: '2' },
  { name: 'Strategy → Design', sub: 'Audience brief attached', mascot: 'orb', badge: '1' },
  { name: 'Lumen build', sub: 'Frontend: tokens synced', mascot: 'pixel' },
  { name: 'Backend', sub: 'Preview live on staging', mascot: 'can' },
  { name: 'Launch', sub: '18 checks passed', mascot: 'loop' },
];

function WindowChrome({
  url,
  live,
  children,
  className = '',
}: {
  url: string;
  live: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`film-win ${className}`.trim()} aria-hidden="true">
      <div className="hx-bar">
        <span className="hx-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="hx-url">{url}</span>
        <span className="hx-live">
          <b />
          <span>{live}</span>
        </span>
      </div>
      <div className="film-win-body">
        <aside className="film-side">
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
              <Mascot key={type} type={type} className={i < 4 ? 'on' : ''} />
            ))}
          </div>
          <p className="hx-lab">Projects</p>
          <ul className="hx-chats film-chats">
            {sideChats.map((chat, index) => (
              <li key={chat.name} className={index === 0 ? 'on' : ''}>
                <Mascot type={chat.mascot} />
                <span className="hx-chat-copy">
                  <b>{chat.name}</b>
                  <small>{chat.sub}</small>
                </span>
                {chat.badge && <span className="hx-badge-count">{chat.badge}</span>}
              </li>
            ))}
          </ul>
          <div className="hx-plan film-plan">
            <span className="hx-spark" />
            <span>Design × Code × AI</span>
          </div>
        </aside>
        <div className="film-main">{children}</div>
      </div>
    </div>
  );
}

function ChatHead({ mascots, title, subtitle, pill }: { mascots: MascotType[]; title: string; subtitle: string; pill: string }) {
  return (
    <div className="film-chat-head">
      <span className="film-chat-av">
        {mascots.map((type) => (
          <Mascot key={type} type={type} />
        ))}
      </span>
      <span className="film-chat-title">
        <b>{title}</b>
        <small>{subtitle}</small>
      </span>
      <span className="film-live-pill">{pill}</span>
    </div>
  );
}

function ProgressRow({ label, state, percent = 100, color = '#12C982' }: { label: string; state: string; percent?: number; color?: string }) {
  return (
    <div className="film-progress-row">
      <span>{label}</span>
      <b>{state}</b>
      <i>
        <em style={{ width: `${percent}%`, background: color }} />
      </i>
    </div>
  );
}

function Composer({ placeholder = 'Add a note…' }: { placeholder?: string }) {
  return (
    <div className="film-composer">
      <span>{placeholder}</span>
      <span className="film-composer-chip">
        <i />
        Design × Code × AI
      </span>
      <b>↑</b>
    </div>
  );
}

function PlanScene() {
  return (
    <div className="film-win-wrap">
      <WindowChrome url="app.hexoda · #lumen-launch" live="1 partner · you">
        <ChatHead mascots={['cone', 'orb']} title="#lumen-launch" subtitle="Lumen Studio · 6 weeks · one plan" pill="On track" />
        <ProgressRow label="Story & structure" state="ready ✓" />
        <div className="film-feed">
          <p className="film-mini-event">
            <Mascot type="block" />
            <b>Frontend</b> Watching every piece.
          </p>
          <p className="film-mini-event">
            <Mascot type="loop" />
            <b>Launch</b> QA plan queued.
          </p>
          <div className="film-msg">
            <Mascot type="cone" className="film-av" />
            <div className="film-msg-body">
              <div className="film-who">
                <b>Design</b>
                <span>craft lead</span>
                <time>9:41</time>
              </div>
              <p>Here’s the plan — six weeks, three clear milestones.</p>
              <div className="film-check-chips">
                <span>
                  <Check size={12} strokeWidth={3} /> Reviewed the studio’s work
                </span>
                <span>
                  <Check size={12} strokeWidth={3} /> Mapped the visitor journey
                </span>
                <span>
                  <Check size={12} strokeWidth={3} /> Locked the launch date
                </span>
              </div>
              <div className="film-doc">
                <div className="film-doc-head">
                  <span className="film-doc-ic">
                    <FileText size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <b>Lumen launch plan</b>
                    <small>doc · owner Ridho · edited just now</small>
                  </div>
                </div>
                <div className="film-doc-rows">
                  <div>
                    <span>Week 1–2</span>
                    <p>Story, sitemap and copy direction</p>
                  </div>
                  <div>
                    <span>Week 3–5</span>
                    <p>Design, WebGL scene and CMS</p>
                  </div>
                  <div>
                    <span>Week 6</span>
                    <p>QA, accessibility and launch</p>
                  </div>
                </div>
              </div>
              <div className="film-reactions">
                <span>🔥 2</span>
                <span>💡 1</span>
              </div>
            </div>
          </div>
          <div className="film-msg">
            <Mascot type="cone" className="film-av" />
            <div className="film-msg-body">
              <div className="film-who">
                <b>Design</b>
                <span>craft lead</span>
                <time>9:41</time>
              </div>
              <p>Next up — opening the design canvas.</p>
            </div>
          </div>
        </div>
        <Composer />
      </WindowChrome>
    </div>
  );
}

function BuildScene() {
  return (
    <div className="film-win-wrap">
      <WindowChrome url="app.hexoda · #lumen-build" live="1 partner · you">
        <ChatHead mascots={['pixel', 'block']} title="#lumen-build" subtitle="Design + Frontend · design and code in one thread" pill="Building" />
        <ProgressRow label="Design & build" state="in progress" percent={64} color="#4A9BFF" />
        <div className="film-feed">
          <p className="film-mini-event">
            <Mascot type="block" />
            <b>Frontend</b> Picking up the hero scene.
          </p>
          <div className="film-msg">
            <Mascot type="pixel" className="film-av" />
            <div className="film-msg-body">
              <div className="film-who">
                <b>Design</b>
                <span>interface</span>
                <time>9:42</time>
              </div>
              <p>Three directions, one system. It should feel like walking through glass.</p>
              <div className="film-build-grid">
                <div className="film-token-card">
                  <small>Tokens · Space &amp; Light</small>
                  <div className="film-swatches">
                    <i style={{ background: '#0B0B2A' }} />
                    <i style={{ background: '#1FD68E' }} />
                    <i style={{ background: '#D6F8EA' }} />
                    <i style={{ background: '#FF8AD8' }} />
                    <i style={{ background: '#F4F5FA' }} />
                  </div>
                  <b>Display / 64</b>
                  <span>Space, in motion.</span>
                </div>
                <div className="film-lumen-card">
                  <span className="lumen-sun" />
                  <span className="lumen-arch la1" />
                  <span className="lumen-arch la2" />
                  <span className="lumen-floor" />
                  <small>Home · live preview</small>
                  <b>Space, in motion.</b>
                  <em>Explore ↗</em>
                </div>
              </div>
            </div>
          </div>
          <div className="film-msg">
            <Mascot type="block" className="film-av" />
            <div className="film-msg-body">
              <div className="film-who">
                <b>Frontend</b>
                <span>engineering</span>
                <time>9:43</time>
              </div>
              <p>Scene is wired. Tokens compile straight from the design file.</p>
              <div className="film-code-chip">
                <div>
                  <span>Hero.tsx</span>
                  <small>TypeScript</small>
                </div>
                <code>
                  <i>const</i> scene = useScene(<em>'lumen'</em>);
                  <br />
                  <i>return</i> &lt;Canvas scene={'{'}scene{'}'} /&gt;;
                </code>
              </div>
            </div>
          </div>
          <div className="film-msg">
            <Mascot type="can" className="film-av" />
            <div className="film-msg-body">
              <div className="film-who">
                <b>Backend</b>
                <span>api &amp; data</span>
                <time>9:44</time>
              </div>
              <p>CMS and image pipeline are live. Preview is ready on staging.</p>
              <span className="film-file-chip">
                <span className="status-dot" /> staging.lumen.hexoda.dev
              </span>
            </div>
          </div>
          <p className="film-typing">
            <Mascot type="loop" />
            <b>Launch</b> is checking the build
            <span className="hx-typing-dots">
              <i />
              <i />
              <i />
            </span>
          </p>
        </div>
        <Composer />
      </WindowChrome>
    </div>
  );
}

function QaScene() {
  return (
    <div className="film-win-wrap">
      <WindowChrome url="app.hexoda · #lumen-qa" live="all checks passed">
        <ChatHead mascots={['loop', 'pixel']} title="#lumen-qa" subtitle="Launch + Design · every release gets checked" pill="Ready ✓" />
        <ProgressRow label="Launch kit" state="4 of 4 passed ✓" />
        <div className="film-feed">
          <div className="film-msg">
            <Mascot type="loop" className="film-av" />
            <div className="film-msg-body">
              <div className="film-who">
                <b>Launch</b>
                <span>QA &amp; release</span>
                <time>9:44</time>
              </div>
              <p>I checked the whole site against the plan. Four small edge cases — all fixed.</p>
              <div className="film-qa-card">
                <div className="film-qa-head">
                  <b>QA checklist</b>
                  <span>
                    <Check size={12} strokeWidth={3} /> 4 of 4 passed
                  </span>
                </div>
                {[
                  ['Hero scene holds 60fps on a four-year-old phone', 'Performance'],
                  ['Every interaction works with a keyboard', 'Accessibility'],
                  ['Contrast passes AA on all text and controls', 'Visual'],
                  ['First load stays under 90 kB on 4G', 'Speed'],
                ].map(([item, tag]) => (
                  <div key={item} className="film-qa-row">
                    <span className="film-qa-check">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <p>{item}</p>
                    <small>{tag}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="film-msg">
            <Mascot type="pixel" className="film-av" />
            <div className="film-msg-body">
              <div className="film-who">
                <b>Design</b>
                <span>interface</span>
                <time>9:46</time>
              </div>
              <p>Fixed the contrast on the footer link and tightened mobile spacing. Looks clean.</p>
              <div className="film-qa-thumbs">
                <span className="qt1">
                  <i />
                  <i />
                  <small>Home</small>
                </span>
                <span className="qt2">
                  <i />
                  <i />
                  <small>Work</small>
                </span>
                <span className="qt3">
                  <i />
                  <i />
                  <small>Contact</small>
                </span>
              </div>
            </div>
          </div>
          <div className="film-msg">
            <Mascot type="block" className="film-av" />
            <div className="film-msg-body">
              <div className="film-who">
                <b>Frontend</b>
                <span>engineering</span>
                <time>9:47</time>
              </div>
              <p>Merged. Ready to ship when you are.</p>
            </div>
          </div>
        </div>
        <Composer placeholder="Add a note…" />
      </WindowChrome>

      <div className="film-toasts" aria-hidden="true">
        <div className="hx-toast">
          <Mascot type="block" />
          <span>
            <b>QA passed</b>
            <small>4 of 4 checks green</small>
          </span>
          <span className="hx-check">
            <Check size={11} strokeWidth={3} />
          </span>
        </div>
        <div className="hx-toast">
          <Mascot type="loop" />
          <span>
            <b>Preview live</b>
            <small>staging.lumen.hexoda.dev</small>
          </span>
          <span className="hx-check">
            <Check size={11} strokeWidth={3} />
          </span>
        </div>
      </div>
    </div>
  );
}

function StatArtwork() {
  return (
    <div className="film-stat-win" aria-hidden="true">
      <div className="hx-bar">
        <span className="hx-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="hx-url">app.hexoda · #lumen-launch</span>
        <span className="hx-live">
          <b />
          <span>all done</span>
        </span>
      </div>
      <div className="film-stat-win-body">
        <div className="fsw-side">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="fsw-main">
          <div className="fsw-msg">
            <Mascot type="pixel" />
            <span>
              <i />
              <i />
            </span>
          </div>
          <div className="fsw-cards">
            <span className="c1" />
            <span className="c2" />
            <span className="c3" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function FilmStory() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const active = useSceneIndex(sectionRef, filmActs.length);

  return (
    <section id="how" className="film" ref={sectionRef} aria-label="How I work">
      <div className="film-sticky">
        {filmActs.map((act, index) => {
          const isActive = index === active;
          if (act.kind === 'scene') {
            return (
              <article
                key={act.id}
                className={`film-act film-scene scene-${act.scene} ${index % 2 === 1 ? 'reverse' : ''} ${isActive ? 'on' : ''}`.trim()}
                aria-hidden={!isActive}
              >
                <div className="film-copy">
                  <div className="film-icon" style={{ color: act.color, background: act.soft }}>
                    <Mascot type={act.icon} />
                  </div>
                  <h2 className="film-title" aria-label={act.titleLines?.join(' ')}>
                    {act.titleLines?.map((line) => (
                      <span key={line}>{line}{' '}</span>
                    ))}
                  </h2>
                  <p className="film-sub">{act.subtitle}</p>
                </div>
                <div className="film-window-col">
                  {act.scene === 'plan' && <PlanScene />}
                  {act.scene === 'build' && <BuildScene />}
                  {act.scene === 'qa' && <QaScene />}
                </div>
              </article>
            );
          }

          return (
            <article
              key={act.id}
              className={`film-act film-stat ${isActive ? 'on' : ''} ${act.id === 'stat-zero' ? 'stat-accent' : ''}`.trim()}
              aria-hidden={!isActive}
            >
              <div className="film-burst" aria-hidden="true">
                <Burst />
              </div>
              <div className="film-stat-content">
                <div className="film-stat-row">
                  <span className="film-stat-number">{act.stat}</span>
                  <span className="film-stat-badge" style={{ background: act.soft }}>
                    <Mascot type={act.icon} />
                  </span>
                </div>
                <p className="film-stat-line" aria-label={act.statLines?.join(' ')}>
                  {act.statLines?.map((line) => (
                    <span key={line}>{line}{' '}</span>
                  ))}
                </p>
              </div>
              <StatArtwork />
            </article>
          );
        })}

        <div className="film-rail" aria-hidden="true">
          {filmActs.map((act, index) => (
            <span key={act.id} className={index === active ? 'on' : ''} style={{ background: index === active ? act.color : undefined }} />
          ))}
        </div>
        <div className="film-count" aria-hidden="true">
          <b>0{active + 1}</b> / 0{filmActs.length}
        </div>
        <Sparkles className="film-corner-spark" size={24} aria-hidden="true" />
      </div>
    </section>
  );
}
