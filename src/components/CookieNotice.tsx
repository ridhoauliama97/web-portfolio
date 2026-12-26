import { useEffect, useState } from 'react';
import { Link, useRouter } from '../lib/router';

const STORAGE_KEY = 'hexoda-cookie-note';

function hasDismissed() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { until?: number };
    if (parsed.until && parsed.until < Date.now()) {
      window.localStorage.removeItem(STORAGE_KEY);
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function CookieNotice() {
  const { path } = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (path === '/privacy' || path === '/cookies') return;
    if (hasDismissed()) return;
    const timer = window.setTimeout(() => setVisible(true), 1500);
    return () => window.clearTimeout(timer);
  }, [path]);

  if (!visible || path === '/privacy' || path === '/cookies') return null;

  const dismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ value: 'dismissed', until: Date.now() + 180 * 24 * 60 * 60 * 1000 }));
    } catch {
      /* private mode — notice simply comes back next visit */
    }
  };

  return (
    <aside className="cookie-note" aria-label="Cookie notice">
      <h2>Cookies? Not really.</h2>
      <p>
        No trackers, no ads, no third-party scripts. Just one tiny browser preference so this note stays closed.{' '}
        <Link to="/cookies" className="inline-link">
          Cookie note
        </Link>
      </p>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn ghost" onClick={dismiss}>
          Privacy first
        </button>
        <button type="button" className="cookie-btn dark" onClick={dismiss}>
          Got it
        </button>
      </div>
    </aside>
  );
}
