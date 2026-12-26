import { useRef } from 'react';
import type { CSSProperties } from 'react';
import { Check } from 'lucide-react';
import { memoryExchanges } from '../data/portfolio';
import type { MascotType } from '../data/portfolio';
import { useSceneIndex } from '../hooks/useScene';
import { Mascot } from './Mascot';

const darkChats: { name: string; sub: string; mascot: MascotType; time: string }[] = [
  { name: '#details', sub: 'What makes it memorable', mascot: 'orb', time: 'now' },
  { name: 'Nova · polish', sub: 'Weekly brief feels calm', mascot: 'block', time: '9:57' },
  { name: 'Lumen · motion', sub: 'Hero scene at 60fps', mascot: 'pixel', time: '9:55' },
  { name: 'Orbit · reading', sub: 'Every source linked', mascot: 'cone', time: '9:52' },
  { name: 'Kite · storefront', sub: 'Checkout verified', mascot: 'can', time: '9:50' },
  { name: 'Pulse · tokens', sub: 'Synced to code', mascot: 'loop', time: '9:46' },
];

export function MemoryStory() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const active = useSceneIndex(sectionRef, memoryExchanges.length);
  const visible = memoryExchanges.slice(0, active + 1);

  return (
    <section id="details" className="memory" ref={sectionRef} aria-labelledby="memory-title">
      <div className="memory-sticky">
        <div className="memory-dots" aria-hidden="true" />
        <div className="memory-inner">
          <div className="memory-copy">
            <div className="memory-icon">
              <Mascot type="orb" />
            </div>
            <h2 id="memory-title">
              Built to be <span>remembered.</span>
            </h2>
            <p>
              Good products work. Memorable ones get the details right — the pacing, the polish, the tiny moments that make
              people smile, and the engineering that makes it all feel effortless.
            </p>
            <ul className="memory-notes" aria-label="Details that matter">
              {memoryExchanges.map((item, index) => (
                <li key={item.chip} className={index === active ? 'on' : index < active ? 'done' : ''}>
                  <span className="memory-note-dot" style={{ background: item.chipColor }}>
                    {index < active ? <Check size={11} strokeWidth={3} /> : null}
                  </span>
                  {item.chip.replace('Memory · ', '')}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="memory-win"
            role="img"
            aria-label={`Dark workspace preview: a note thread about the details that make a product memorable. Currently showing: “${memoryExchanges[active].prompt}”`}
          >
            <div className="hx-bar" aria-hidden="true">
              <span className="hx-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="hx-url">app.hexoda · #details</span>
              <span className="hx-live">
                <b />
                <span>all done</span>
              </span>
            </div>

            <div className="memory-win-body" aria-hidden="true">
              <aside className="memory-side">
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
                  {(['orb', 'cone', 'block', 'can', 'pixel', 'loop'] as MascotType[]).map((type) => (
                    <Mascot key={type} type={type} className="on" />
                  ))}
                </div>
                <p className="hx-lab">Threads</p>
                <ul className="hx-chats memory-chats">
                  {darkChats.map((chat, index) => (
                    <li key={chat.name} className={index === 0 ? 'on' : ''}>
                      <Mascot type={chat.mascot} />
                      <span className="hx-chat-copy">
                        <b>{chat.name}</b>
                        <small>{chat.sub}</small>
                      </span>
                      <time>{chat.time}</time>
                    </li>
                  ))}
                </ul>
                <div className="hx-plan memory-plan">
                  <span className="hx-spark" />
                  <span>Design × Code × AI</span>
                </div>
              </aside>

              <div className="memory-main">
                <div className="memory-head">
                  <span className="memory-head-av">
                    <Mascot type="orb" />
                    <Mascot type="pixel" />
                  </span>
                  <div>
                    <b>#details</b>
                    <small>What makes it memorable</small>
                  </div>
                </div>

                <div className="memory-feed">
                  {visible.map((exchange, index) => (
                    <div key={exchange.chip} className={`memory-exchange ${index === active ? 'current' : ''}`.trim()}>
                      <div className="memory-msg user">
                        <span className="memory-me">Y</span>
                        <div>
                          <div className="memory-who">
                            You <time>now</time>
                          </div>
                          <span className="memory-bubble">{exchange.prompt}</span>
                        </div>
                      </div>
                      <div className="memory-msg reply">
                        <Mascot type={index === 1 ? 'pixel' : index === 2 ? 'block' : 'cone'} className="memory-reply-av" />
                        <div>
                          <div className="memory-who">
                            <b>Ridho</b>
                            <span>Full Stack Developer</span>
                          </div>
                          <span className="memory-chip" style={{ '--chip': exchange.chipColor } as CSSProperties}>
                            <i />
                            {exchange.chip}
                          </span>
                          <p>{exchange.reply}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="memory-composer">
                  <span>You’re watching — scroll to add a note</span>
                  <span className="memory-comp-chip">
                    <i />
                    Design × Code × AI
                  </span>
                  <b>↑</b>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="memory-corners" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i key={i} className={`mc-shape mc-${i % 5}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
