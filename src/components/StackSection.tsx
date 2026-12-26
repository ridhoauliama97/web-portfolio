import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Asterisk, Code2, KeyRound } from 'lucide-react';
import { stackGroups } from '../data/portfolio';

const summaries: Record<number, string> = {
  3: 'Full-stack range in one pair of hands. Pick the tools that fit your product — I’ll adapt to the rest.',
  2: 'Plenty to ship with. I’ll fill any gaps with tools your team already uses.',
  1: 'Focused help, deep craft. Anything switched off simply stays out of the build.',
  0: 'Bare hands and good questions? That works too — we’ll choose the stack together.',
};

export function StackSection() {
  const [active, setActive] = useState<Record<string, boolean>>({ design: true, code: true, craft: true });
  const activeGroups = stackGroups.filter((group) => active[group.id]);
  const activeTools = activeGroups.flatMap((group) => group.tools);

  const toggle = (id: string) => setActive((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section id="stack" className="stack" aria-labelledby="stack-title">
      <div className="stack-in">
        <p className="eyebrow">Tools &amp; craft</p>
        <h2 id="stack-title">
          Works with the stack <span>you already love.</span>
        </h2>
        <p className="stack-sub">Switch a lane off to see what changes. Good collaboration never depends on one magic tool.</p>

        <div className="stack-cards">
          {stackGroups.map((group) => {
            const on = active[group.id];
            return (
              <button
                key={group.id}
                type="button"
                role="switch"
                aria-checked={on}
                className={`stack-card ${on ? 'on' : 'off'}`.trim()}
                onClick={() => toggle(group.id)}
                style={{ '--group-color': group.color } as CSSProperties}
              >
                <span className={`stack-icon stack-icon-${group.icon}`}>
                  {group.icon === 'spark' && <Asterisk size={30} strokeWidth={3} aria-hidden="true" />}
                  {group.icon === 'code' && <Code2 size={26} strokeWidth={2.4} aria-hidden="true" />}
                  {group.icon === 'key' && <KeyRound size={24} strokeWidth={2.4} aria-hidden="true" />}
                </span>
                <span className="stack-copy">
                  <b>{group.title}</b>
                  <small>{group.subtitle}</small>
                </span>
                <span className="stack-switch" aria-hidden="true">
                  <i />
                </span>
              </button>
            );
          })}
        </div>

        <div className="stack-summary" aria-live="polite">
          <div className="stack-chips">
            {activeTools.length > 0 ? (
              activeTools.map((tool) => <span key={tool}>{tool}</span>)
            ) : (
              <span className="empty">Discovery first — tools second</span>
            )}
          </div>
          <p>{summaries[activeGroups.length]}</p>
        </div>

        <p className="stack-foot">
          <span className="stack-foot-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          Every file, token and doc is yours — no lock-in, no black boxes.
        </p>
      </div>
    </section>
  );
}
