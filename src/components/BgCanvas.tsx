import { useEffect, useRef } from 'react';

const COLORS = ['#D9C2FF', '#8EC5FF', '#3BE39C', '#FF5A3C', '#FFD43B', '#FF8AD8'];
const STEP = 32;
const FOCUS_RADIUS = 260;
const FOCUS_PAD = 16;
const CELL_PAD = 14;
const TWIST_MS = 700;
const SCROLL_QUIET_MS = 140;

function mulberry(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
}

type Cell = {
  x: number;
  y: number;
  kind: number;
  color: string;
  glow: number;
  rot: number;
};

type Rect = { x0: number; y0: number; x1: number; y1: number };

function paintCell(ctx: CanvasRenderingContext2D, cell: Cell, focus: number, dist: number) {
  const fade = Math.max(0, 1 - Math.min(1, dist / 150) * focus);
  const radius = 2.2 + focus * focus * 6.5;
  // Faint element of surprise: only a few cells carry a shape at rest.
  const visibleShape = cell.kind < 2 && cell.glow > 0.48;

  ctx.save();
  ctx.globalAlpha = (0.34 + focus * 0.5) * (0.72 + 0.28 * fade);
  ctx.fillStyle = focus > 0.12 ? cell.color : '#C9CBD8';
  ctx.translate(cell.x, cell.y);
  ctx.rotate(cell.rot);

  if (focus < 0.08 && !visibleShape) {
    ctx.beginPath();
    ctx.arc(0, 0, 1.05, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const size = visibleShape ? Math.max(radius, 3.4) : radius;
    ctx.beginPath();
    if (cell.kind === 0) {
      ctx.arc(0, 0, size, 0, Math.PI * 2);
    } else if (cell.kind === 1) {
      const r = Math.min(6, size * 0.35);
      ctx.roundRect(-size, -size, size * 2, size * 2, r);
    } else if (cell.kind === 2) {
      ctx.moveTo(0, -size * 1.12);
      ctx.lineTo(size * 1.05, size * 0.82);
      ctx.lineTo(-size * 1.05, size * 0.82);
      ctx.closePath();
    } else if (cell.kind === 3) {
      ctx.moveTo(0, -size * 1.15);
      ctx.lineTo(size * 1.15, 0);
      ctx.lineTo(0, size * 1.15);
      ctx.lineTo(-size * 1.15, 0);
      ctx.closePath();
    } else if (cell.kind === 4) {
      ctx.arc(0, 0, size * 0.72, 0, Math.PI * 2);
    } else {
      ctx.arc(0, 0, 1.05, 0, Math.PI * 2);
    }
    ctx.fill();
  }
  ctx.restore();
}

/** Fixed full-viewport canvas of faint geometric dots that wake up near the pointer. */
export function BgCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let twistTimer = 0;
    let scrollTimer = 0;
    let scrolling = false;
    let disposed = false;
    let cells: Cell[] = [];
    let twist: { cell: Cell; from: number; to: number; startedAt: number } | null = null;
    let pointerActive = false;
    let focusDirty = false;
    const pointer = { x: -999, y: -999 };
    const smooth = { x: -999, y: -999 };
    let lastFocusRect: Rect | null = null;

    const focusRectFor = (x: number, y: number): Rect => {
      const reach = FOCUS_RADIUS + FOCUS_PAD;
      const maxX = Math.ceil(width / STEP) * STEP;
      const maxY = Math.ceil(height / STEP) * STEP;
      return {
        x0: Math.max(0, Math.floor((x - reach) / STEP) * STEP),
        y0: Math.max(0, Math.floor((y - reach) / STEP) * STEP),
        x1: Math.min(maxX, Math.ceil((x + reach) / STEP) * STEP),
        y1: Math.min(maxY, Math.ceil((y + reach) / STEP) * STEP),
      };
    };

    const unionRect = (a: Rect, b: Rect): Rect => ({
      x0: Math.min(a.x0, b.x0),
      y0: Math.min(a.y0, b.y0),
      x1: Math.max(a.x1, b.x1),
      y1: Math.max(a.y1, b.y1),
    });

    const inside = (rect: Rect, cell: Cell) => cell.x > rect.x0 && cell.x < rect.x1 && cell.y > rect.y0 && cell.y < rect.y1;

    const clearRectCss = (rect: Rect) => {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const x0 = Math.max(0, Math.round(rect.x0 * dpr));
      const y0 = Math.max(0, Math.round(rect.y0 * dpr));
      const x1 = Math.min(canvas.width, Math.round(rect.x1 * dpr));
      const y1 = Math.min(canvas.height, Math.round(rect.y1 * dpr));
      if (x1 > x0 && y1 > y0) ctx.clearRect(x0, y0, x1 - x0, y1 - y0);
      ctx.restore();
    };

    const focusAt = (cell: Cell) => {
      if (!pointerActive) return { focus: 0, dist: 0 };
      const dist = Math.hypot(cell.x - smooth.x, cell.y - smooth.y);
      return { focus: Math.max(0, 1 - dist / FOCUS_RADIUS), dist };
    };

    const schedule = (force = false) => {
      if (raf || disposed || reduced) return;
      if (document.hidden) return;
      if (scrolling) return;
      if (!force && !twist && !pointerActive) return;
      raf = requestAnimationFrame(frame);
    };

    const frame = (time: number) => {
      raf = 0;
      if (disposed || reduced || scrolling || document.hidden) return;

      let twistCell: Cell | null = null;
      if (twist) {
        twistCell = twist.cell;
        const t = Math.min(1, Math.max(0, (time - twist.startedAt) / TWIST_MS));
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        twist.cell.rot = twist.from + (twist.to - twist.from) * eased;
        if (t >= 1) {
          twist.cell.rot = twist.to;
          twist = null;
        }
      }

      let focusMoving = false;
      if (pointerActive) {
        smooth.x += (pointer.x - smooth.x) * 0.16;
        smooth.y += (pointer.y - smooth.y) * 0.16;
        focusMoving = Math.hypot(pointer.x - smooth.x, pointer.y - smooth.y) > 0.1;
      } else {
        smooth.x = -999;
        smooth.y = -999;
      }

      let dirtyFocus: Rect | null = null;
      if (focusDirty) {
        const nextFocusRect = pointerActive ? focusRectFor(smooth.x, smooth.y) : null;
        if (lastFocusRect && nextFocusRect) dirtyFocus = unionRect(lastFocusRect, nextFocusRect);
        else dirtyFocus = lastFocusRect ?? nextFocusRect;
        lastFocusRect = nextFocusRect;
        focusDirty = focusMoving;
      } else if (focusMoving) {
        focusDirty = true;
      }

      if (dirtyFocus) {
        clearRectCss(dirtyFocus);
        for (const cell of cells) {
          if (!inside(dirtyFocus, cell)) continue;
          const { focus, dist } = focusAt(cell);
          paintCell(ctx, cell, focus, dist);
        }
      }

      if (twistCell && !(dirtyFocus && inside(dirtyFocus, twistCell))) {
        clearRectCss({ x0: twistCell.x - CELL_PAD, y0: twistCell.y - CELL_PAD, x1: twistCell.x + CELL_PAD, y1: twistCell.y + CELL_PAD });
        const { focus, dist } = focusAt(twistCell);
        paintCell(ctx, twistCell, focus, dist);
      }

      if (focusMoving || focusDirty || twist) {
        raf = requestAnimationFrame(frame);
      }
    };

    const rebuild = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const rnd = mulberry(2026);
      cells = [];
      for (let y = STEP / 2; y < height; y += STEP) {
        for (let x = STEP / 2; x < width; x += STEP) {
          const kind = Math.floor(rnd() * 6);
          cells.push({
            x,
            y,
            kind,
            color: COLORS[Math.floor(rnd() * COLORS.length)],
            glow: rnd(),
            rot: 0,
          });
        }
      }

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const cell of cells) paintCell(ctx, cell, 0, 0);

      lastFocusRect = null;
      twist = null;
      if (pointerActive) {
        smooth.x = pointer.x;
        smooth.y = pointer.y;
        focusDirty = true;
        schedule(true);
      }
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!pointerActive || scrolling) {
        pointerActive = true;
        smooth.x = pointer.x;
        smooth.y = pointer.y;
      }
      focusDirty = true;
      if (scrolling) return;
      schedule(true);
    };

    const onLeave = () => {
      if (!pointerActive) return;
      pointerActive = false;
      pointer.x = -999;
      pointer.y = -999;
      focusDirty = true;
      if (scrolling) return;
      schedule(true);
    };

    const onScroll = () => {
      scrolling = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        if (disposed) return;
        if (focusDirty || twist) schedule(true);
      }, SCROLL_QUIET_MS);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      } else if (twist || focusDirty || pointerActive) {
        schedule(true);
      }
    };

    const startTwist = () => {
      if (disposed || reduced || document.hidden || scrolling || twist || cells.length === 0) return;
      const cell = cells[Math.floor(Math.random() * cells.length)];
      if (!cell) return;
      twist = { cell, from: cell.rot, to: cell.rot + Math.PI / 2, startedAt: performance.now() };
      schedule(true);
    };

    rebuild();
    window.addEventListener('resize', rebuild);

    if (!reduced) {
      window.addEventListener('pointermove', onPointer, { passive: true });
      window.addEventListener('pointerleave', onLeave);
      window.addEventListener('scroll', onScroll, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      twistTimer = window.setInterval(startTwist, 900);
    }

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      window.clearInterval(twistTimer);
      window.clearTimeout(scrollTimer);
      window.removeEventListener('resize', rebuild);
      if (!reduced) {
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('pointerleave', onLeave);
        window.removeEventListener('scroll', onScroll);
        document.removeEventListener('visibilitychange', onVisibility);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
}
