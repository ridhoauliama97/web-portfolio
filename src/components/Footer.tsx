import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { navItems, site, socials } from '../data/portfolio';
import type { InquiryRequest } from '../lib/inquiry';
import { Link } from '../lib/router';
import { Logo } from './Logo';

interface FooterProps {
  onInquiry: (draft: InquiryRequest) => void;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer({ onInquiry }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError('Add a valid email to start a note.');
      return;
    }
    setError('');
    setEmail('');
    onInquiry({ email: value, projectType: 'Launch sprint' });
  };

  return (
    <footer id="foot" className="footer">
      <div className="footer-in">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" aria-label="Hexoda — home">
              <Logo markSize={26} />
            </Link>
            <p>{site.footerBlurb}</p>
            <form className="footer-form" noValidate onSubmit={submit} aria-label="Quick contact">
              <label className="sr-only" htmlFor="footer-email">
                Your email
              </label>
              <input
                id="footer-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError('');
                }}
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? 'footer-email-error' : undefined}
              />
              <button type="submit" className="btn footer-btn">
                Let’s talk
                <span className="footer-btn-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </form>
            {error && (
              <p className="footer-error" id="footer-email-error" role="alert">
                {error}
              </p>
            )}
          </div>

          <nav className="footer-col" aria-label="Explore">
            <h2>Explore</h2>
            {navItems.map((item) => (
              <Link key={item.id} to={`/#${item.id}`}>
                {item.label}
              </Link>
            ))}
            <Link to="/#contact">Contact</Link>
          </nav>

          <nav className="footer-col" aria-label="Connect">
            <h2>Connect</h2>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer noopener">
                {social.label} <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
            <Link to="/#packages">Book an intro call</Link>
          </nav>

          <nav className="footer-col" aria-label="More">
            <h2>More</h2>
            <Link to="/colophon">Colophon</Link>
            <Link to="/work/nova">Selected work</Link>
            <Link to="/privacy">Privacy note</Link>
            <Link to="/terms">Terms of use</Link>
            <Link to="/cookies">Cookie note</Link>
          </nav>
        </div>

        <div className="footer-meta">
          <span>© 2026 Hexoda. Built with care and a lot of coffee.</span>
          <span className="footer-meta-links">
            <Link to="/colophon">Colophon</Link>
            <i>·</i>
            <Link to="/privacy">Privacy</Link>
            <i>·</i>
            <Link to="/terms">Terms</Link>
            <i>·</i>
            <Link to="/cookies">Cookies</Link>
          </span>
          <span>Designed &amp; built by Ridho Aulia</span>
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">
        Hexoda
      </div>
    </footer>
  );
}
