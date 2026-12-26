import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { navItems, site } from '../data/portfolio';
import { Link, useRouter } from '../lib/router';
import { Logo } from './Logo';
import { Mascot } from './Mascot';

export function Nav() {
  const { path } = useRouter();
  const [active, setActive] = useState('work');
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const burgerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (path !== '/') {
      setActive('');
      setDark(false);
      return;
    }
    // Cache section offsets so scrolling never forces layout reads.
    let positions: { id: string; top: number }[] = [];
    let darkRange: { top: number; bottom: number } | null = null;
    let cancelled = false;
    let lastActive = '';
    let lastDark = false;

    const update = () => {
      const anchor = Math.min(window.innerHeight * 0.42, 420);
      const probe = window.scrollY + anchor;
      let current = 'work';
      for (const item of positions) {
        if (item.top <= probe) current = item.id;
      }
      if (current !== lastActive) {
        lastActive = current;
        setActive(current);
      }

      let isDark = false;
      if (darkRange) {
        const line = window.scrollY + 46;
        isDark = line >= darkRange.top && line <= darkRange.bottom;
      }
      if (isDark !== lastDark) {
        lastDark = isDark;
        setDark(isDark);
      }
    };

    const measure = () => {
      positions = [];
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        positions.push({ id: item.id, top: rect.top + window.scrollY });
      }
      const details = document.getElementById('details');
      if (details) {
        const rect = details.getBoundingClientRect();
        darkRange = { top: rect.top + window.scrollY, bottom: rect.bottom + window.scrollY };
      } else {
        darkRange = null;
      }
      update();
    };

    measure();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measure);
      observer.observe(document.body);
    }
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });
    return () => {
      cancelled = true;
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, [path]);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => burgerRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>('.mnav-close')?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== 'Tab' || !menuRef.current) return;
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header className={`site-nav ${dark ? 'is-dark' : ''}`.trim()}>
        <Link to="/" className="nav-brand" aria-label="Hexoda — home">
          <Logo markSize={24} />
          <span className="nav-byline">
            <span className="nav-byline-rule" aria-hidden="true" />
            <span className="nav-byline-text">Full Stack Developer</span>
          </span>
        </Link>

        <nav className="menu" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.id}
              to={`/#${item.id}`}
              className={active === item.id ? 'on' : ''}
              aria-current={active === item.id ? 'location' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="nav-right">
          <Link to="/#contact" className="btn nav-cta">
            <span className="btn-mini" aria-hidden="true">
              <i className="m1" />
              <i className="m2" />
              <i className="m3" />
            </span>
            <span>Let’s talk</span>
          </Link>
          <button
            ref={burgerRef}
            type="button"
            className="burger"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <i />
            <i />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div id="mobile-menu" className="mnav" role="dialog" aria-modal="true" aria-label="Site menu" ref={menuRef}>
          <div className="mnav-top">
            <Link to="/" className="nav-brand" aria-label="Hexoda — home" onClick={() => closeMenu(false)}>
              <Logo markSize={28} withByline />
            </Link>
            <button type="button" className="mnav-close" aria-label="Close menu" onClick={() => closeMenu(true)}>
              <X size={26} strokeWidth={2.4} aria-hidden="true" />
            </button>
          </div>

          <p className="mnav-status">
            <span className="status-dot" aria-hidden="true" />
            {site.availability} · {site.role} &amp; {site.enthusiast}
          </p>

          <nav className="mnav-list" aria-label="Mobile">
            {navItems.map((item) => (
              <Link key={item.id} to={`/#${item.id}`} className="mnav-item" onClick={() => closeMenu(false)}>
                <span className="mnav-icon" aria-hidden="true">
                  <Mascot type={item.icon} />
                </span>
                <span className="mnav-copy">
                  <b>{item.label}</b>
                  <small>{item.blurb}</small>
                </span>
                <span className="mnav-arrow" aria-hidden="true">
                  <ArrowRight size={22} strokeWidth={2} />
                </span>
              </Link>
            ))}
          </nav>

          <div className="mnav-bottom">
            <Link to="/#contact" className="mnav-cta" onClick={() => closeMenu(false)}>
              <span>Let’s build something</span>
              <span className="mnav-cta-arrow" aria-hidden="true">
                <ArrowRight size={22} strokeWidth={2.2} />
              </span>
            </Link>
            <p>Free intro call · {site.replyTime}</p>
          </div>
        </div>
      )}
    </>
  );
}
