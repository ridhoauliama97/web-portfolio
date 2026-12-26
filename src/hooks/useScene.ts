import { useEffect, useState } from 'react';
import type { RefObject } from 'react';
import { scrollToY } from '../lib/router';

export function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Tracks which "act" of a tall sticky section is currently active.
 * Returns an index from 0..count-1 and only re-renders when that index changes.
 */
export function useSceneIndex(ref: RefObject<HTMLElement | null>, count: number) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let current = 0;
    let top = 0;
    let range = 1;
    let measured = false;
    let cancelled = false;

    const update = () => {
      if (!measured) return;
      const progress = clamp((window.scrollY - top) / range);
      const next = Math.min(count - 1, Math.floor(progress * count));
      if (next !== current) {
        current = next;
        setIndex(next);
      }
    };

    // Cache the section geometry; scroll updates are then pure arithmetic with no layout reads.
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      top = rect.top + window.scrollY;
      range = Math.max(1, rect.height - window.innerHeight);
      measured = true;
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
  }, [ref, count]);

  return index;
}

/** Scrolls so that a specific act of a sticky section becomes active. */
export function scrollToSceneIndex(section: HTMLElement | null, index: number, count: number) {
  if (!section) return;
  const rect = section.getBoundingClientRect();
  const top = rect.top + window.scrollY;
  const range = Math.max(1, rect.height - window.innerHeight);
  const target = top + ((index + 0.25) / count) * range;
  scrollToY(target);
}

/** Returns the progress (0..1) through a sticky section via a callback, without React re-renders. */
export function useSceneProgress(ref: RefObject<HTMLElement | null>, onProgress: (progress: number) => void) {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = Math.max(1, rect.height - window.innerHeight);
      onProgress(clamp(-rect.top / range));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, onProgress]);
}
