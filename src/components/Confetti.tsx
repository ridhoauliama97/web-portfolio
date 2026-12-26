import type { CSSProperties } from 'react';

const COLORS = ['#FF5A3C', '#FFD43B', '#1FD68E', '#4A9BFF', '#B18AFF', '#FF8AD8', '#7BE8B9', '#FFB38A'];

interface ConfettiGridProps {
  className?: string;
  count?: number;
  columns?: number;
  seed?: number;
}

/** Decorative pastel shape grid used near the corners of story scenes. */
export function ConfettiGrid({ className = '', count = 42, columns = 7, seed = 3 }: ConfettiGridProps) {
  const items = Array.from({ length: count }, (_, i) => {
    const kind = (i * 7 + seed) % 5;
    const color = COLORS[(i * 3 + seed) % COLORS.length];
    const fade = 1 - (Math.floor(i / columns) / Math.ceil(count / columns)) * 0.55;
    return (
      <i
        key={i}
        className={`cf cf-${kind}`}
        style={{ '--c': color, '--o': fade.toFixed(2) } as CSSProperties}
      />
    );
  });
  return (
    <div
      className={`confetti-grid ${className}`.trim()}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
      aria-hidden="true"
    >
      {items}
    </div>
  );
}

export function Burst({ className = '' }: { className?: string }) {
  const pieces = Array.from({ length: 44 }, (_, i) => {
    const angle = (i / 44) * Math.PI * 2 + (i % 3) * 0.2;
    const distance = 130 + ((i * 53) % 190);
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance * 0.72 - 40;
    const delay = ((i * 37) % 100) / 500;
    const duration = 1.6 + ((i * 29) % 100) / 100;
    const kind = i % 5;
    const color = COLORS[i % COLORS.length];
    return (
      <i
        key={i}
        className={`burst-piece bp-${kind}`}
        style={{
          '--x': `${x.toFixed(1)}px`,
          '--y': `${y.toFixed(1)}px`,
          '--r': `${(i * 47) % 360}deg`,
          '--c': color,
          '--d': `${delay}s`,
          '--t': `${duration}s`,
        } as CSSProperties}
      />
    );
  });
  return (
    <div className={`burst ${className}`.trim()} aria-hidden="true">
      {pieces}
    </div>
  );
}
