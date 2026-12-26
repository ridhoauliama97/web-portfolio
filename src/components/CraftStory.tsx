import { useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { Shuffle } from 'lucide-react';
import { Link, scrollToId } from '../lib/router';
import {
  crafts,
  customColors,
  customEyes,
  customShapes,
} from '../data/portfolio';
import type { CustomEyes, CustomShape } from '../data/portfolio';
import type { InquiryRequest } from '../lib/inquiry';
import { scrollToSceneIndex, useSceneIndex } from '../hooks/useScene';
import { ConfettiGrid } from './Confetti';
import { CustomMascot, Mascot } from './Mascot';

interface CraftStoryProps {
  onInquiry: (draft: InquiryRequest) => void;
}

function ShapeGlyph({ shape }: { shape: CustomShape }) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      {shape === 'circle' && <circle cx="10" cy="10" r="6.5" />}
      {shape === 'square' && <rect x="4" y="4" width="12" height="12" rx="3" />}
      {shape === 'triangle' && <path d="M10 3.5 L17 16 H3 Z" />}
      {shape === 'capsule' && <rect x="5" y="2.5" width="10" height="15" rx="5" />}
      {shape === 'diamond' && <path d="M10 2.5 L17.5 10 L10 17.5 L2.5 10 Z" />}
      {shape === 'ring' && <path d="M10 3 a7 7 0 1 1 0 14 a7 7 0 1 1 0-14 Z M10 7.2 a2.8 2.8 0 1 0 0 5.6 a2.8 2.8 0 1 0 0-5.6 Z" fillRule="evenodd" />}
    </svg>
  );
}

function EyeGlyph({ eyes }: { eyes: CustomEyes }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 28 16" width="24" height="14" aria-hidden="true">
      {eyes === 'dots' && (
        <>
          <circle cx="8" cy="8" r="2.5" fill="currentColor" />
          <circle cx="20" cy="8" r="2.5" fill="currentColor" />
        </>
      )}
      {eyes === 'happy' && (
        <>
          <path d="M3 10 Q8 2.5 13 10" {...common} />
          <path d="M15 10 Q20 2.5 25 10" {...common} />
        </>
      )}
      {eyes === 'sleepy' && (
        <>
          <path d="M3 6 Q8 13 13 6" {...common} />
          <path d="M15 6 Q20 13 25 6" {...common} />
        </>
      )}
      {eyes === 'wink' && (
        <>
          <circle cx="8" cy="8" r="2.5" fill="currentColor" />
          <path d="M15 10 Q20 2.5 25 10" {...common} />
        </>
      )}
      {eyes === 'stars' && (
        <>
          <path d="M8 2.5 L9.5 6.5 L13.5 8 L9.5 9.5 L8 13.5 L6.5 9.5 L2.5 8 L6.5 6.5 Z" fill="currentColor" />
          <path d="M20 2.5 L21.5 6.5 L25.5 8 L21.5 9.5 L20 13.5 L18.5 9.5 L14.5 8 L18.5 6.5 Z" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export function CraftStory({ onInquiry }: CraftStoryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const total = crafts.length + 1;
  const active = useSceneIndex(sectionRef, total);
  const [shape, setShape] = useState<CustomShape>('circle');
  const [colorId, setColorId] = useState('violet');
  const [eyes, setEyes] = useState<CustomEyes>('happy');

  const chapter = active < crafts.length ? crafts[active] : null;
  const color = customColors.find((c) => c.id === colorId) ?? customColors[0];
  const eyesLabel = customEyes.find((e) => e.id === eyes)?.label.toLowerCase() ?? 'curious';
  const peeks = chapter ? crafts.filter((c) => c.id !== chapter.id).slice(0, 4) : crafts.slice(1, 5);

  const goTo = (index: number) => scrollToSceneIndex(sectionRef.current, index, total);

  const randomize = () => {
    const nextShapes = customShapes.filter((s) => s.id !== shape);
    const nextColors = customColors.filter((c) => c.id !== colorId);
    const nextEyes = customEyes.filter((e) => e.id !== eyes);
    setShape(nextShapes[Math.floor(Math.random() * nextShapes.length)].id);
    setColorId(nextColors[Math.floor(Math.random() * nextColors.length)].id);
    setEyes(nextEyes[Math.floor(Math.random() * nextEyes.length)].id);
  };

  const startCustomProject = () => {
    onInquiry({
      projectType: 'Project build',
      brief: `I’d love a ${shape} / ${color.label.toLowerCase()} / ${eyesLabel} kind of project. Let’s make something that feels like this.`,
    });
  };

  return (
    <section id="work" className="craft" ref={sectionRef} aria-labelledby="craft-title">
      <div className="craft-sticky">
        <ConfettiGrid className="craft-confetti" count={42} columns={7} seed={4} />
        <div className="craft-word" key={`word-${active}`} aria-hidden="true" style={{ color: chapter?.soft ?? '#E7E8F0' }}>
          {chapter?.word ?? 'Yours'}
        </div>

        <div className="craft-peeks" aria-hidden="true">
          {peeks.map((peek, index) => (
            <div key={`${peek.id}-${index}`} className={`craft-peek pk-${index + 1}`}>
              <Mascot type={peek.mascot} />
            </div>
          ))}
        </div>

        <div className="craft-stage">
          {chapter ? (
            <Mascot key={chapter.id} type={chapter.mascot} className="craft-mascot" title={`${chapter.name} mascot`} />
          ) : (
            <CustomMascot
              key="custom"
              shape={shape}
              color={color.value}
              soft={color.soft}
              eyes={eyes}
              className="craft-mascot"
              title={`Your custom mascot: ${shape}, ${color.label}, ${eyesLabel}`}
            />
          )}
        </div>

        <div className="craft-panel" key={`panel-${active}`}>
          {chapter ? (
            <>
              <h2 id="craft-title" className="craft-name">
                {chapter.name}
              </h2>
              <p className="craft-tagline">
                {chapter.tagline} <span>{chapter.taglineMuted}</span>
              </p>
              <p className="craft-desc">{chapter.description}</p>
              <div className="craft-meta-row">
                <div className="craft-tags" aria-label="Capabilities">
                  {chapter.tags.map((tag) => (
                    <span key={tag} className="craft-tag">
                      <i style={{ background: chapter.color }} aria-hidden="true" />
                      {tag}
                    </span>
                  ))}
                </div>
                <Link to={`/work/${chapter.projectSlug}`} className="craft-project-link">
                  {chapter.projectLabel} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </>
          ) : (
            <>
              <h2 id="craft-title" className="craft-name">
                Yours
              </h2>
              <p className="craft-tagline">
                Pick a shape, a colour, a mood. <span>I’ll bring the full-stack craft.</span>
              </p>
              <div className="customizer" aria-label="Customize your project mascot">
                <div className="custom-group" role="group" aria-label="Shape">
                  <span className="custom-label">Shape</span>
                  {customShapes.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`custom-icon-btn ${shape === item.id ? 'on' : ''}`.trim()}
                      aria-pressed={shape === item.id}
                      aria-label={`${item.label} shape`}
                      title={item.label}
                      onClick={() => setShape(item.id)}
                    >
                      <ShapeGlyph shape={item.id} />
                    </button>
                  ))}
                </div>
                <div className="custom-group" role="group" aria-label="Colour">
                  <span className="custom-label">Colour</span>
                  {customColors.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`swatch ${colorId === item.id ? 'on' : ''}`.trim()}
                      style={{ background: item.value }}
                      aria-pressed={colorId === item.id}
                      aria-label={item.label}
                      title={item.label}
                      onClick={() => setColorId(item.id)}
                    />
                  ))}
                </div>
                <div className="custom-group" role="group" aria-label="Mood">
                  <span className="custom-label">Mood</span>
                  {customEyes.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`custom-icon-btn ${eyes === item.id ? 'on' : ''}`.trim()}
                      aria-pressed={eyes === item.id}
                      aria-label={`${item.label} mood`}
                      title={item.label}
                      onClick={() => setEyes(item.id)}
                    >
                      <EyeGlyph eyes={item.id} />
                    </button>
                  ))}
                </div>
                <button type="button" className="custom-random" onClick={randomize}>
                  <Shuffle size={16} aria-hidden="true" />
                  Surprise me
                </button>
              </div>
              <div className="craft-custom-actions">
                <button type="button" className="btn craft-start" onClick={startCustomProject}>
                  Start a project like this
                  <span className="btn-circle" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </>
          )}
        </div>

        <div className="craft-dots" role="group" aria-label="Choose a discipline">
          {crafts.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`craft-dot ${active === index ? 'on' : ''}`.trim()}
              style={{ '--dot': item.color, '--dot-soft': item.soft } as CSSProperties}
              aria-label={`${item.name} — ${item.tagline}`}
              aria-pressed={active === index}
              onClick={() => goTo(index)}
            >
              <Mascot type={item.mascot} />
            </button>
          ))}
          <button
            type="button"
            className={`craft-dot craft-dot-custom ${active === crafts.length ? 'on' : ''}`.trim()}
            aria-label="Yours — customize a mascot"
            aria-pressed={active === crafts.length}
            onClick={() => goTo(crafts.length)}
          >
            <span>✦</span>
          </button>
        </div>

        <button type="button" className="craft-skip" onClick={() => scrollToId('ideas')}>
          Skip <span aria-hidden="true">↓</span>
        </button>
      </div>
    </section>
  );
}
