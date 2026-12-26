import type { CSSProperties } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { MascotType } from '../data/portfolio';
import { Mascot } from './Mascot';

const nodes: { label: string; note: string; mascot: MascotType; color: string; x: number; y: number; tilt: number }[] = [
  { label: 'Strategy', note: 'Asks first', mascot: 'orb', color: '#B18AFF', x: 5, y: 142, tilt: -6 },
  { label: 'Design', note: 'Makes it clear', mascot: 'cone', color: '#1FD68E', x: 21, y: 78, tilt: 5 },
  { label: 'Frontend', note: 'Ships the feel', mascot: 'block', color: '#4A9BFF', x: 37, y: 146, tilt: -4 },
  { label: 'Backend', note: 'Keeps it solid', mascot: 'can', color: '#FF5A3C', x: 53, y: 88, tilt: 4 },
  { label: 'Creative', note: 'Adds the magic', mascot: 'pixel', color: '#FF8AD8', x: 69, y: 150, tilt: -5 },
  { label: 'Launch', note: 'Checks it twice', mascot: 'loop', color: '#FFD43B', x: 85, y: 76, tilt: 5 },
];

export function PartnerBand() {
  return (
    <section id="value" className="relay" aria-labelledby="relay-title">
      <div className="relay-in">
        <p className="eyebrow">Why one partner</p>
        <h2 id="relay-title">
          Hand-offs happen between agencies.
          <span>Great work happens in one thread.</span>
        </h2>

        <div className="relay-stage">
          <svg className="relay-track" viewBox="0 0 1200 250" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="relayGrad" x1="0" x2="1">
                <stop offset="0%" stopColor="#B18AFF" />
                <stop offset="22%" stopColor="#1FD68E" />
                <stop offset="42%" stopColor="#4A9BFF" />
                <stop offset="62%" stopColor="#FF5A3C" />
                <stop offset="80%" stopColor="#FF8AD8" />
                <stop offset="100%" stopColor="#FFD43B" />
              </linearGradient>
            </defs>
            <path
              d="M40 150 C 190 30, 350 230, 600 130 S 980 20, 1168 124"
              fill="none"
              stroke="url(#relayGrad)"
              strokeWidth="3.5"
              strokeDasharray="0.5 13"
              strokeLinecap="round"
            />
          </svg>

          {nodes.map((node) => (
            <div
              key={node.label}
              className="relay-node"
              style={{ '--c': node.color, left: `${node.x}%`, top: `${node.y}px`, '--tilt': `${node.tilt}deg` } as CSSProperties}
            >
              <div className="relay-ava">
                <Mascot type={node.mascot} />
              </div>
              <span className="relay-chip">
                <i />
                {node.label}
              </span>
              <small>{node.note}</small>
            </div>
          ))}
        </div>

        <div className="relay-compare">
          <div className="relay-card old">
            <span className="relay-card-tag">The usual chain</span>
            <h3>Great work, handed off four times.</h3>
            <p>Strategy slides, design files, dev tickets and a QA queue. Every hand-off loses a little context — and usually adds a week.</p>
            <div className="relay-chain-line" aria-hidden="true">
              <span><i className="bad">✕</i> Strategy</span>
              <ArrowRight size={15} />
              <span><i className="bad">✕</i> Design</span>
              <ArrowRight size={15} />
              <span><i className="bad">✕</i> Dev</span>
              <ArrowRight size={15} />
              <span><i className="bad">✕</i> QA</span>
            </div>
          </div>

          <div className="relay-card new">
            <span className="relay-card-tag">
              <Check size={13} strokeWidth={3} aria-hidden="true" /> One thread
            </span>
            <h3>Strategy, design, engineering and launch — in one place.</h3>
            <p>The person asking the questions designs the screens, writes the code, wires the AI and checks the release. Nothing gets lost between “done” and “live”.</p>
            <div className="relay-metrics">
              <span>
                <b>1</b> partner
              </span>
              <span>
                <b>0</b> hand-offs
              </span>
              <span>
                <b>100%</b> context
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
