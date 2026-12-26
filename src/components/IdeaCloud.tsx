import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { ideaChips } from '../data/portfolio';
import type { IdeaChip } from '../data/portfolio';
import type { InquiryRequest } from '../lib/inquiry';

interface IdeaCloudProps {
  onInquiry: (draft: InquiryRequest) => void;
}

function ChipButton({
  chip,
  active,
  onSelect,
  className = '',
}: {
  chip: IdeaChip;
  active: boolean;
  onSelect: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={`idea-chip ${active ? 'on' : ''} ${className}`.trim()}
      aria-pressed={active}
      onClick={onSelect}
    >
      <span className={`chip-shape shape-${chip.shape}`} style={{ background: chip.color }} aria-hidden="true" />
      {chip.label}
    </button>
  );
}

export function IdeaCloud({ onInquiry }: IdeaCloudProps) {
  const [prompt, setPrompt] = useState('');
  const [hint, setHint] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const selectChip = (chip: IdeaChip) => {
    setPrompt(chip.label);
    setHint('');
    inputRef.current?.focus({ preventScroll: true });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = prompt.trim();
    if (!value) {
      setHint('Pick a chip or type a starting point first.');
      inputRef.current?.focus();
      return;
    }
    setHint('');
    onInquiry({ brief: value, projectType: 'Launch sprint' });
  };

  const rows: [IdeaChip[], IdeaChip[]] = [ideaChips.slice(0, 4), ideaChips.slice(6)];

  return (
    <section id="ideas" className="ideas" aria-labelledby="ideas-title">
      <div className="ideas-in">
        <div className="ideas-head">
          <p className="eyebrow">Bring the half-formed idea</p>
          <h2 id="ideas-title">
            What should we <span className="ideas-em">build together?</span>
          </h2>
          <p className="ideas-sub">
            Pick a starting point below, or type your own. I’ll help you shape the rest — scope, story, build and launch.
          </p>
        </div>

        <div className="ideas-cloud">
          <div className="ideas-row ideas-row-top">
            {rows[0].map((chip) => (
              <ChipButton key={chip.label} chip={chip} active={prompt === chip.label} onSelect={() => selectChip(chip)} />
            ))}
          </div>

          <div className="ideas-mid">
            <ChipButton
              chip={ideaChips[4]}
              active={prompt === ideaChips[4].label}
              onSelect={() => selectChip(ideaChips[4])}
              className="ideas-side-chip left"
            />
            <form className={`ideas-form ${hint ? 'has-hint' : ''}`.trim()} onSubmit={submit}>
              <label className="sr-only" htmlFor="idea-prompt">
                Describe what you want to build
              </label>
              <input
                ref={inputRef}
                id="idea-prompt"
                type="text"
                value={prompt}
                onChange={(event) => {
                  setPrompt(event.target.value);
                  if (hint) setHint('');
                }}
                placeholder="Tell me what you’re building…"
                autoComplete="off"
                aria-describedby={hint ? 'idea-hint' : undefined}
              />
              <button type="submit" className="ideas-send" aria-label="Start a project note with this idea">
                <ArrowUp size={22} strokeWidth={2.4} aria-hidden="true" />
              </button>
            </form>
            <ChipButton
              chip={ideaChips[5]}
              active={prompt === ideaChips[5].label}
              onSelect={() => selectChip(ideaChips[5])}
              className="ideas-side-chip right"
            />
          </div>

          <div className="ideas-row ideas-row-bottom">
            {rows[1].map((chip) => (
              <ChipButton key={chip.label} chip={chip} active={prompt === chip.label} onSelect={() => selectChip(chip)} />
            ))}
          </div>
        </div>

        <p className="ideas-foot" id="idea-hint" role={hint ? 'alert' : undefined}>
          {hint || 'Tap a chip or press enter — it becomes the first line of your project note.'}
        </p>
      </div>
    </section>
  );
}
