import { useEffect, useRef } from 'react';

const COLORS = ['#D9C2FF', '#8EC5FF', '#3BE39C', '#FF5A3C', '#FFD43B', '#FF8AD8'];
const STEP = 32;

function mulberry(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return value / 2147483647;
  };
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
    let running = true;
    const pointer = { x: -999, y: -999 };
    const smooth = { x: -999, y: -999 };

    type Cell = {
      x: number;
      y: number;
      kind: number;
      color: string;
      glow: number;
      phase: number;
      rot: number;
      twistAt: number;
      from: number;
      to: number;
    };
    let cells: Cell[] = [];

    const rebuild = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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
            phase: rnd() * Math.PI * 2,
            rot: 0,
            twistAt: 0,
            from: 0,
            to: 0,
          });
        }
      }
      if (reduced) draw(0);
    };

    const draw = (time: number) => {
      smooth.x += (pointer.x - smooth.x) * 0.16;
      smooth.y += (pointer.y - smooth.y) * 0.16;
      ctx.clearRect(0, 0, width, height);

      for (const cell of cells) {
        if (cell.twistAt) {
          const t = Math.min(1, (time - cell.twistAt) / 700);
          const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          cell.rot = cell.from + (cell.to - cell.from) * eased;
          if (t >= 1) cell.twistAt = 0;
        }

        const dx = cell.x - smooth.x;
        const dy = cell.y - smooth.y;
        const dist = Math.hypot(dx, dy);
        const focus = Math.max(0, 1 - dist / 260);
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
    };

    const loop = (time: number) => {
      if (!running) return;
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    rebuild();
    window.addEventListener('resize', rebuild);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    if (reduced) {
      draw(0);
    } else {
      raf = requestAnimationFrame(loop);
      document.addEventListener('visibilitychange', onVisibility);
      const twist = window.setInterval(() => {
        if (document.hidden) return;
        const active = cells[Math.floor(Math.random() * cells.length)];
        if (active) {
          active.twistAt = performance.now();
          active.from = active.rot;
          active.to = active.rot + Math.PI / 2;
        }
      }, 900);
      return () => {
        running = false;
        cancelAnimationFrame(raf);
        window.clearInterval(twist);
        window.removeEventListener('resize', rebuild);
        window.removeEventListener('pointermove', onPointer);
        window.removeEventListener('pointerleave', onLeave);
        document.removeEventListener('visibilitychange', onVisibility);
      };
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', rebuild);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" aria-hidden="true" />;
}
