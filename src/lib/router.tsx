import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';

interface RouterValue {
  path: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => undefined });

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let activeScrollFrame = 0;

/** Distance-aware smooth scroll: long jumps stay quick instead of crawling through 20k pixels. */
export function scrollToY(targetY: number, behavior: 'smooth' | 'auto' = 'smooth') {
  const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const destination = Math.min(maxY, Math.max(0, targetY));

  if (activeScrollFrame) {
    cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = 0;
  }

  if (behavior === 'auto' || prefersReducedMotion()) {
    window.scrollTo(0, destination);
    return;
  }

  const start = window.scrollY;
  const distance = destination - start;
  if (Math.abs(distance) < 2) return;
  const duration = Math.min(780, Math.max(360, Math.abs(distance) * 0.055));
  const startedAt = performance.now();

  const step = (now: number) => {
    const t = Math.min(1, (now - startedAt) / duration);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    window.scrollTo(0, start + distance * eased);
    if (t < 1) {
      activeScrollFrame = requestAnimationFrame(step);
    } else {
      activeScrollFrame = 0;
    }
  };
  activeScrollFrame = requestAnimationFrame(step);
}

export function scrollToId(id: string, behavior: 'smooth' | 'auto' = 'smooth') {
  const el = document.getElementById(id);
  if (!el) return;
  scrollToY(el.getBoundingClientRect().top + window.scrollY, behavior);
}

/** Deployment base without a trailing slash, e.g. "" at root or "/web-portfolio" on GitHub Pages. */
export const BASE_PATH = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

/** Convert a browser pathname (which may include the deployment base) into an app route. */
export function stripBase(pathname: string) {
  let route = pathname;
  if (BASE_PATH) {
    if (route === BASE_PATH) {
      route = '/';
    } else if (route.startsWith(`${BASE_PATH}/`)) {
      route = route.slice(BASE_PATH.length);
    }
  }
  return route.replace(/\/+$/, '') || '/';
}

/** Prefix an internal app path with the deployment base so hrefs work on project Pages sites. */
export function withBase(to: string) {
  if (!BASE_PATH || !to.startsWith('/')) return to;
  return `${BASE_PATH}${to}`;
}

function currentPath() {
  return stripBase(window.location.pathname);
}

function isExternalTarget(to: string) {
  return /^(https?:|mailto:|tel:|#)/.test(to);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(() => currentPath());
  const pendingAnchor = useRef<string | null>(null);

  const navigate = useCallback((to: string) => {
    const url = new URL(isExternalTarget(to) ? to : withBase(to), window.location.origin);
    const nextPath = stripBase(url.pathname);
    const hash = url.hash ? url.hash.slice(1) : null;
    const current = currentPath();

    if (nextPath === current) {
      if (hash) {
        window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
        scrollToId(hash);
      } else {
        window.history.replaceState({}, '', `${url.pathname}${url.search}`);
        scrollToY(0);
      }
      return;
    }

    pendingAnchor.current = hash;
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    setPath(nextPath);
  }, []);

  useEffect(() => {
    const onPop = () => {
      pendingAnchor.current = window.location.hash ? window.location.hash.slice(1) : null;
      setPath(currentPath());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const anchor = pendingAnchor.current;
    pendingAnchor.current = null;
    if (anchor) {
      const run = () => requestAnimationFrame(() => requestAnimationFrame(() => scrollToId(anchor, 'auto')));
      run();
    } else {
      window.scrollTo(0, 0);
    }
  }, [path]);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (isExternalTarget(to) && !to.startsWith('#')) return;
    event.preventDefault();
    navigate(to);
  };
  return (
    <a href={isExternalTarget(to) ? to : withBase(to)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
