import { useId } from 'react';
import type { ReactNode } from 'react';
import type { CustomEyes, CustomShape, MascotType } from '../data/portfolio';

const INK = '#0B0B2A';

type BodyKind = 'orb' | 'cone' | 'block' | 'can' | 'pixel' | 'loop';

const palettes: Record<MascotType, { main: string; light: string }> = {
  orb: { main: '#A881F6', light: '#D8C2FF' },
  cone: { main: '#13C885', light: '#63EEB5' },
  block: { main: '#3F8EF5', light: '#8BC8FF' },
  can: { main: '#FF5337', light: '#FF9877' },
  pixel: { main: '#FF72CC', light: '#FFB8E8' },
  loop: { main: '#FFC426', light: '#FFE786' },
};

interface Geometry {
  body: ReactNode;
  feet: ReactNode;
  shade: ReactNode;
  highlight: ReactNode;
}

function geometryFor(kind: BodyKind): Geometry {
  const feet = (
    <>
      <ellipse cx="113" cy="252" rx="25" ry="17" fill="currentColor" stroke={INK} strokeWidth="7" />
      <ellipse cx="187" cy="252" rx="25" ry="17" fill="currentColor" stroke={INK} strokeWidth="7" />
    </>
  );

  switch (kind) {
    case 'orb':
      return {
        body: <ellipse cx="150" cy="154" rx="102" ry="97" />,
        feet,
        shade: <path d="M36 190 C80 248 220 248 264 186 L264 264 L36 264 Z" fill={INK} opacity="0.14" />,
        highlight: <ellipse cx="112" cy="112" rx="34" ry="19" fill="#fff" opacity="0.32" transform="rotate(-34 112 112)" />,
      };
    case 'cone':
      return {
        body: <path d="M150 34 L265 238 Q274 258 252 258 L48 258 Q26 258 35 238 Z" />,
        feet,
        shade: <path d="M20 238 L286 238 L286 274 L20 274 Z" fill={INK} opacity="0.15" />,
        highlight: <path d="M140 76 L66 222" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" opacity="0.3" />,
      };
    case 'block':
      return {
        body: <rect x="52" y="78" width="196" height="162" rx="36" />,
        feet,
        shade: <path d="M42 194 C110 170 190 170 258 194 L258 250 L42 250 Z" fill={INK} opacity="0.13" />,
        highlight: <rect x="74" y="96" width="54" height="15" rx="7.5" fill="#fff" opacity="0.34" transform="rotate(-22 74 96)" />,
      };
    case 'can':
      return {
        body: <rect x="76" y="56" width="148" height="190" rx="54" />,
        feet,
        shade: <path d="M60 210 C110 188 190 188 240 210 L240 260 L60 260 Z" fill={INK} opacity="0.14" />,
        highlight: <rect x="95" y="80" width="16" height="92" rx="8" fill="#fff" opacity="0.3" />,
      };
    case 'pixel':
      return {
        body: <path d="M150 32 L268 150 L150 268 L32 150 Z" />,
        feet,
        shade: <path d="M150 150 L268 150 L150 268 L32 150 Z" fill={INK} opacity="0.14" />,
        highlight: <path d="M143 56 L64 135" fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round" opacity="0.34" />,
      };
    case 'loop':
    default:
      return {
        body: (
          <path
            d="M150 48 A104 104 0 1 1 149.98 48 Z M150 104 A48 48 0 1 0 150.02 104 Z"
            fillRule="evenodd"
            clipRule="evenodd"
          />
        ),
        feet,
        shade: <path d="M34 206 C92 260 208 260 266 206 L266 290 L34 290 Z" fill={INK} opacity="0.15" />,
        highlight: <path d="M72 104 A104 104 0 0 1 134 52" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" opacity="0.34" />,
      };
  }
}

function faceShape(kind: BodyKind, customEyes?: CustomEyes): ReactNode {
  switch (kind) {
    case 'orb':
      return (
        <>
          <path d="M116 154 q11 -13 22 0" />
          <path d="M162 154 q11 -13 22 0" />
          <path d="M140 180 q10 9 20 0" />
        </>
      );
    case 'cone':
      return (
        <>
          <path d="M126 186 q13 -16 26 0" />
          <path d="M148 186 q13 -16 26 0" />
          <path d="M140 212 q10 8 20 0" />
        </>
      );
    case 'block':
      return (
        <>
          <path d="M103 140 L133 150" />
          <path d="M197 140 L167 150" />
          <circle cx="120" cy="162" r="6.5" fill={INK} stroke="none" />
          <circle cx="180" cy="162" r="6.5" fill={INK} stroke="none" />
          <path d="M140 188 H160" />
        </>
      );
    case 'can':
      return (
        <>
          <rect x="102" y="120" width="96" height="26" rx="13" fill={INK} stroke="none" />
          <circle cx="122" cy="132" r="4" fill="#fff" opacity="0.8" stroke="none" />
          <circle cx="140" cy="132" r="2.5" fill="#fff" opacity="0.55" stroke="none" />
          <path d="M138 184 H162" />
        </>
      );
    case 'pixel':
      return (
        <>
          <path d="M112 148 q14 -18 28 0" />
          <path d="M160 148 q14 -18 28 0" />
          <path d="M140 176 q10 9 20 0" />
          <ellipse cx="102" cy="180" rx="11" ry="7" fill="#fff" opacity="0.34" stroke="none" />
          <ellipse cx="198" cy="180" rx="11" ry="7" fill="#fff" opacity="0.34" stroke="none" />
        </>
      );
    case 'loop':
    default: {
      if (customEyes) return null;
      return (
        <>
          <circle cx="124" cy="88" r="7.5" fill={INK} stroke="none" />
          <circle cx="176" cy="88" r="7.5" fill={INK} stroke="none" />
          <circle cx="121.5" cy="85.5" r="2.2" fill="#fff" stroke="none" />
          <circle cx="173.5" cy="85.5" r="2.2" fill="#fff" stroke="none" />
        </>
      );
    }
  }
}

interface GenericFaceProps {
  eyes: CustomEyes;
  cx?: number;
  cy?: number;
  spread?: number;
  compact?: boolean;
}

function GenericFace({ eyes, cx = 150, cy = 158, spread = 25, compact = false }: GenericFaceProps) {
  const strokeProps = { fill: 'none', stroke: INK, strokeWidth: compact ? 5.5 : 6.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const l = cx - spread;
  const r = cx + spread;

  if (eyes === 'dots') {
    return (
      <g>
        <ellipse cx={l} cy={cy} rx={compact ? 5.5 : 6.5} ry={compact ? 7.5 : 9.5} fill={INK} />
        <ellipse cx={r} cy={cy} rx={compact ? 5.5 : 6.5} ry={compact ? 7.5 : 9.5} fill={INK} />
        {!compact && <path d={`M${cx - 9} ${cy + 25} q9 8 18 0`} {...strokeProps} />}
      </g>
    );
  }
  if (eyes === 'happy') {
    return (
      <g>
        <path d={`M${l - 13} ${cy + 1} q13 -17 26 0`} {...strokeProps} />
        <path d={`M${r - 13} ${cy + 1} q13 -17 26 0`} {...strokeProps} />
        {!compact && <path d={`M${cx - 10} ${cy + 24} q10 10 20 0`} {...strokeProps} />}
      </g>
    );
  }
  if (eyes === 'sleepy') {
    return (
      <g>
        <path d={`M${l - 13} ${cy - 2} q13 12 26 0`} {...strokeProps} />
        <path d={`M${r - 13} ${cy - 2} q13 12 26 0`} {...strokeProps} />
        {!compact && <path d={`M${cx - 7} ${cy + 25} q7 6 14 0`} {...strokeProps} />}
      </g>
    );
  }
  if (eyes === 'wink') {
    return (
      <g>
        <ellipse cx={l} cy={cy} rx={compact ? 5.5 : 6.5} ry={compact ? 7.5 : 9.5} fill={INK} />
        <path d={`M${r - 13} ${cy + 1} q13 -17 26 0`} {...strokeProps} />
        {!compact && <path d={`M${cx - 9} ${cy + 24} q10 10 22 -2`} {...strokeProps} />}
      </g>
    );
  }
  // stars
  return (
    <g>
      <path d="M0 -11 L3.2 -3.2 L11 -3 L4.8 1.8 L7 9.5 L0 5 L-7 9.5 L-4.8 1.8 L-11 -3 L-3.2 -3.2 Z" fill={INK} transform={`translate(${l} ${cy}) scale(${compact ? 0.78 : 1})`} />
      <path d="M0 -11 L3.2 -3.2 L11 -3 L4.8 1.8 L7 9.5 L0 5 L-7 9.5 L-4.8 1.8 L-11 -3 L-3.2 -3.2 Z" fill={INK} transform={`translate(${r} ${cy}) scale(${compact ? 0.78 : 1})`} />
      {!compact && <ellipse cx={cx} cy={cy + 28} rx="9" ry="7" fill={INK} />}
    </g>
  );
}

function customFaceFor(kind: BodyKind, eyes: CustomEyes): ReactNode {
  switch (kind) {
    case 'orb':
      return <GenericFace eyes={eyes} cx={150} cy={154} />;
    case 'cone':
      return <GenericFace eyes={eyes} cx={150} cy={194} spread={23} />;
    case 'block':
      return <GenericFace eyes={eyes} cx={150} cy={158} />;
    case 'can':
      return <GenericFace eyes={eyes} cx={150} cy={148} spread={23} />;
    case 'pixel':
      return <GenericFace eyes={eyes} cx={150} cy={154} />;
    case 'loop':
    default:
      return <GenericFace eyes={eyes} cx={150} cy={88} spread={26} compact />;
  }
}

interface MascotProps {
  type: MascotType;
  className?: string;
  title?: string;
}

export function Mascot({ type, className = '', title }: MascotProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const fillId = `${uid}-fill`;
  const clipId = `${uid}-clip`;
  const pal = palettes[type];
  const geom = geometryFor(type);

  return (
    <svg
      className={`mascot-svg mascot-${type} ${className}`.trim()}
      viewBox="0 0 300 300"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      style={{ color: pal.main }}
    >
      <defs>
        <linearGradient id={fillId} x1="18%" y1="0%" x2="84%" y2="100%">
          <stop offset="0%" stopColor={pal.light} />
          <stop offset="100%" stopColor={pal.main} />
        </linearGradient>
        <clipPath id={clipId}>{geom.body}</clipPath>
      </defs>
      <ellipse cx="150" cy="270" rx="92" ry="13" fill={INK} opacity="0.09" />
      <g fill={pal.main}>{geom.feet}</g>
      <g clipPath={`url(#${clipId})`}>
        <g fill={`url(#${fillId})`}>{geom.body}</g>
        {geom.shade}
        {geom.highlight}
      </g>
      <g fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
        {geom.body}
      </g>
      <g fill="none" stroke={INK} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
        {faceShape(type)}
      </g>
    </svg>
  );
}

interface CustomMascotProps {
  shape: CustomShape;
  color: string;
  soft: string;
  eyes: CustomEyes;
  className?: string;
  title?: string;
}

const shapeToKind: Record<CustomShape, BodyKind> = {
  circle: 'orb',
  square: 'block',
  triangle: 'cone',
  capsule: 'can',
  diamond: 'pixel',
  ring: 'loop',
};

export function CustomMascot({ shape, color, soft, eyes, className = '', title }: CustomMascotProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9]/g, '');
  const fillId = `${uid}-fill`;
  const clipId = `${uid}-clip`;
  const kind = shapeToKind[shape];
  const geom = geometryFor(kind);
  const isPaper = color.toUpperCase() === '#FFFFFF';

  return (
    <svg
      className={`mascot-svg mascot-custom ${className}`.trim()}
      viewBox="0 0 300 300"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      style={{ color }}
    >
      <defs>
        <linearGradient id={fillId} x1="18%" y1="0%" x2="84%" y2="100%">
          <stop offset="0%" stopColor={isPaper ? '#FFFFFF' : soft} />
          <stop offset="100%" stopColor={color} />
        </linearGradient>
        <clipPath id={clipId}>{geom.body}</clipPath>
      </defs>
      <ellipse cx="150" cy="270" rx="92" ry="13" fill={INK} opacity="0.09" />
      <g fill={color}>{geom.feet}</g>
      <g clipPath={`url(#${clipId})`}>
        <g fill={`url(#${fillId})`}>{geom.body}</g>
        {geom.shade}
        {geom.highlight}
      </g>
      <g fill="none" stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
        {geom.body}
      </g>
      <g fill="none" stroke={INK} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
        {customFaceFor(kind, eyes)}
      </g>
    </svg>
  );
}

export default Mascot;
