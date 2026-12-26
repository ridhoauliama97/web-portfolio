import { useEffect, useState } from 'react';
import { LogoMark } from './Logo';

export function Preloader() {
  const [skip, setSkip] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visited = false;
    try {
      visited = window.sessionStorage.getItem('hexoda-visited') === '1';
    } catch {
      visited = false;
    }
    if (reduced || visited) {
      setSkip(true);
      setDone(true);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const leaveTimer = window.setTimeout(() => setLeaving(true), 850);
    const doneTimer = window.setTimeout(() => {
      setDone(true);
      document.body.style.overflow = previousOverflow;
      try {
        window.sessionStorage.setItem('hexoda-visited', '1');
      } catch {
        /* storage unavailable — the loader simply runs again next time */
      }
    }, 1600);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (skip || done) return null;

  return (
    <div className={`preloader ${leaving ? 'out' : ''}`} aria-hidden="true">
      <div className="preloader-inner">
        <div className="preloader-mark">
          <span className="pm-orb" />
          <span className="pm-block" />
          <span className="pm-cone" />
        </div>
        <div className="preloader-word">Hexoda</div>
        <div className="preloader-dots">
          <i />
          <i />
          <i />
        </div>
      </div>
      <LogoMark size={18} className="preloader-corner" />
    </div>
  );
}
