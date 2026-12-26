import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from '../lib/router';
import { site } from '../data/portfolio';
import type { InquiryRequest } from '../lib/inquiry';
import { HeroMockup } from './HeroMockup';

interface HeroProps {
  onInquiry: (draft: InquiryRequest) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Hero({ onInquiry }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Modern browsers drive the hero scroll fade/tilt on the compositor via CSS scroll timelines.
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()')) return;
    const el = sectionRef.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const limit = Math.max(420, Math.min(760, window.innerHeight));
      const t = Math.min(1, Math.max(0, window.scrollY / limit));
      el.style.setProperty('--hs', t.toFixed(3));
      el.style.setProperty('--tilt', (0.46 * (1 - t)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError('Please add a valid email so I know where to reply.');
      inputRef.current?.focus();
      return;
    }
    setError('');
    onInquiry({ email: value, projectType: 'Project build' });
  };

  return (
    <section id="top" className="hx" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hx-in">
        <p className="hx-badge">
          <span className="hx-pb">
            <span className="hx-dot" aria-hidden="true" />
            {site.hero.badge}
          </span>
          <span className="hx-run">
            {site.hero.badgeTail.split(' · ').map((part, index) => (
              <span key={part}>
                {index > 0 && <i className="hx-sep">·</i>}
                {part}
              </span>
            ))}
          </span>
        </p>

        <h1 id="hero-title" className="hx-h">
          <span className="hx-line">
            <span>{site.hero.line1}</span>
          </span>
          <span className="hx-line">
            <span className="hx-blue">{site.hero.line2}</span>
          </span>
        </h1>

        <p className="hx-sub">{site.hero.sub}</p>

        <div className="hx-cta">
          <form className={`hx-form ${error ? 'has-error' : ''}`.trim()} noValidate onSubmit={onSubmit} aria-label="Start a project">
            <label className="sr-only" htmlFor="hero-email">
              Your email
            </label>
            <input
              ref={inputRef}
              id="hero-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={site.hero.placeholder}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError('');
              }}
              aria-invalid={error ? 'true' : undefined}
              aria-describedby={error ? 'hero-email-error' : undefined}
              required
            />
            <button className="hx-go" type="submit">
              {site.hero.primaryCta}
              <span aria-hidden="true">→</span>
            </button>
          </form>
          <Link to="/#work" className="hx-see">
            {site.hero.secondaryCta}
            <span aria-hidden="true">↓</span>
          </Link>
        </div>

        {error && (
          <p className="hx-error" id="hero-email-error" role="alert">
            {error}
          </p>
        )}
        <p className="hx-note">{site.hero.note}</p>
      </div>

      <HeroMockup />
    </section>
  );
}
