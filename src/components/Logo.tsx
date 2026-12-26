export function LogoMark({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      className={`logo-mark ${className}`.trim()}
      width={(size * 48) / 44}
      height={size}
      viewBox="0 0 48 44"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="24" cy="10.5" r="9.2" fill="#B18AFF" />
      <rect x="3" y="23" width="20" height="19" rx="6" fill="#4A9BFF" />
      <path
        d="M36 22.5C37 22.5 37.7 23 38.3 24.1L46.2 39.1C47 40.9 46.1 42 44.2 42H27.8C25.9 42 25 40.9 25.8 39.1L33.7 24.1C34.3 23 35 22.5 36 22.5Z"
        fill="#1FD68E"
      />
    </svg>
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
