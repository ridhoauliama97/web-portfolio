interface LogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * Brand mark using the latest icon from /public (icon-192.png).
 * The crop is handled in CSS (see .logo-mark in base.css) so the H tile fills
 * the same optical box as the old vector mark across navbar, footer and preloader.
 */
export function LogoMark({ size = 28, className = '' }: LogoMarkProps) {
  return (
    <span
      className={`logo-mark ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-hidden="true"
    />
  );
}

interface LogoProps {
  className?: string;
  invert?: boolean;
  withByline?: boolean;
  markSize?: number;
}

/** Full brand lockup: mark + wordmark + optional small byline. */
export function Logo({ className = '', invert = false, withByline = false, markSize = 24 }: LogoProps) {
  return (
    <span className={`brand ${invert ? 'brand--invert' : ''} ${className}`.trim()}>
      <LogoMark size={markSize} className="brand-mark" />
      <span className="brand-text">
        <span className="brand-word">Hexoda</span>
        {withByline && <span className="brand-tag">Full Stack × AI</span>}
      </span>
    </span>
  );
}
