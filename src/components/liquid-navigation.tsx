import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { LiquidNavigationQueue, type NavigationIntent } from '@/lib/liquid-navigation';

const NavigationContext = createContext({ active: 'home', busy: false, setActive: (_id: string) => {} });
export function useLiquidNavigation() { return useContext(NavigationContext); }
const duration = 1.08;

export function LiquidNavigation({ children }: { children: ReactNode }) {
  const [active, setActive] = useState('home');
  const [busy, setBusy] = useState(false);
  const [cycle, setCycle] = useState(0);
  const progress = useMotionValue(0);
  const filter = useRef<SVGFilterElement>(null);
  const displacement = useRef<SVGFEDisplacementMapElement>(null);
  const turbulence = useRef<SVGFETurbulenceElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  useEffect(() => {
    const queue = new LiquidNavigationQueue();
    let mounted = true;
    let control: { stop: () => void } | null = null;
    let lastHash = window.location.hash;
    let finishCurrent: (() => void) | null = null;
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    const targetFromHash = () => window.location.hash.slice(1) || 'home';
    const region = () => {
      filter.current?.setAttribute('y', String(window.scrollY - 28));
      filter.current?.setAttribute('width', String(window.innerWidth + 56));
      filter.current?.setAttribute('height', String(window.innerHeight + 56));
    };
    const commit = (intent: NavigationIntent) => {
      const target = document.getElementById(intent.id);
      if (!target) return;
      if (intent.history === 'push' && window.location.hash !== `#${intent.id}`) {
        window.history.pushState(null, '', `#${intent.id}`);
      }
      lastHash = window.location.hash;
      const offset = window.innerWidth <= 700 ? 105 : 120;
      const top = intent.id === 'home' || intent.id === 'main' ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      region();
      setActive(intent.id === 'main' ? 'home' : intent.id);
      // Keyboard navigation arrives at the destination without adding a tab stop.
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    const supported = () => CSS.supports('filter', 'url("#fluxgate-liquid-warp")') && 'SVGFEDisplacementMapElement' in window;
    const settle = () => {
      progress.set(0);
      displacement.current?.setAttribute('scale', '0');
      finishCurrent = null;
      if (mounted) setBusy(false);
    };
    const run = (intent: NavigationIntent) => {
      if (!mounted) return;
      if (reducedRef.current || !supported()) {
        commit(intent); settle();
        const next = queue.complete();
        if (next) run(next);
        return;
      }
      setActive(intent.id === 'main' ? 'home' : intent.id);
      region(); progress.set(0); setCycle(value => value + 1); setBusy(true);
      let committed = false;
      const finish = () => {
        if (!mounted) return;
        if (!committed) { committed = true; commit(intent); }
        settle();
        const next = queue.complete();
        if (next) run(next);
      };
      finishCurrent = finish;
      control = animate(progress, 1, {
        duration, ease: [0.42, 0, 0.2, 1],
        onUpdate: value => {
          const envelope = Math.sin(Math.PI * value);
          displacement.current?.setAttribute('scale', String(envelope * (window.innerWidth <= 700 ? 22 : 48)));
          turbulence.current?.setAttribute('baseFrequency', `${.007 + value * .004} ${.011 - value * .003}`);
          if (veil.current) veil.current.style.opacity = String(envelope * .78);
          if (value >= .48 && !committed) { committed = true; commit(intent); }
        },
        onComplete: finish,
      });
    };
    const request = (intent: NavigationIntent) => {
      if (!document.getElementById(intent.id)) return;
      const next = queue.request(intent);
      if (next) run(next);
    };
    const click = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute('download') || anchor.target === '_blank') return;
      const id = anchor.hash.slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      request({ id, history: 'push' });
    };
    const historyNavigation = () => {
      if (lastHash === window.location.hash) return;
      lastHash = window.location.hash;
      request({ id: targetFromHash(), history: 'none' });
    };
    const stopForPreference = () => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      reducedRef.current = true;
      control?.stop();
      finishCurrent?.();
    };
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    document.addEventListener('click', click);
    window.addEventListener('popstate', historyNavigation);
    window.addEventListener('hashchange', historyNavigation);
    window.addEventListener('resize', region);
    media.addEventListener('change', stopForPreference);
    setActive(targetFromHash());
    return () => {
      mounted = false; control?.stop(); queue.reset();
      document.removeEventListener('click', click);
      window.removeEventListener('popstate', historyNavigation);
      window.removeEventListener('hashchange', historyNavigation);
      window.removeEventListener('resize', region);
      media.removeEventListener('change', stopForPreference);
      window.history.scrollRestoration = previousRestoration;
    };
  }, [progress]);

  return <NavigationContext.Provider value={{ active, setActive, busy }}>
    <div className="liquid-site" data-testid="liquid-site" data-transition={busy ? 'running' : 'idle'}>
      <svg className="liquid-filter-definitions" aria-hidden="true" width="0" height="0"><defs>
        <filter id="fluxgate-liquid-warp" ref={filter} filterUnits="userSpaceOnUse" x="-28" y="0" width="1500" height="1000" colorInterpolationFilters="sRGB">
          <feTurbulence ref={turbulence} type="fractalNoise" baseFrequency=".007 .011" numOctaves="1" seed="8" result="liquid-noise"/>
          <feDisplacementMap ref={displacement} in="SourceGraphic" in2="liquid-noise" scale="0" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </defs></svg>
      {children}
      {busy && <div ref={veil} className="liquid-veil" data-testid="liquid-transition" aria-hidden="true" key={cycle}>
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><defs>
          <filter id="fluxgate-metaballs" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter>
          <linearGradient id="fluxgate-liquid-surface" x1="0" y1="0" x2="1" y2="1"><stop className="liquid-surface-edge" offset="0"/><stop className="liquid-surface-center" offset=".38"/><stop className="liquid-surface-edge" offset=".7"/><stop className="liquid-surface-center" offset="1"/></linearGradient>
          <mask id="fluxgate-liquid-mask"><g filter="url(#fluxgate-metaballs)" fill="white">
            <motion.ellipse cx="200" cy="340" initial={{ rx: 0, ry: 0 }} animate={{ cx: [200, 380, 600], cy: [340, 420, 180], rx: [0, 480, 0], ry: [0, 550, 0] }} transition={{ duration, times: [0,.5,1], ease: 'easeInOut' }}/>
            <motion.ellipse cx="770" cy="580" initial={{ rx: 0, ry: 0 }} animate={{ cx: [770, 610, 330], cy: [580, 510, 850], rx: [0, 530, 0], ry: [0, 580, 0] }} transition={{ duration, times: [0,.5,1], ease: 'easeInOut' }}/>
            <motion.ellipse cx="460" cy="820" initial={{ rx: 0, ry: 0 }} animate={{ cx: [460, 490, 820], cy: [820, 560, 280], rx: [0, 360, 0], ry: [0, 490, 0] }} transition={{ duration, times: [0,.5,1], ease: 'easeInOut' }}/>
          </g></mask>
        </defs><rect width="1000" height="1000" fill="url(#fluxgate-liquid-surface)" mask="url(#fluxgate-liquid-mask)"/>
        </svg>
      </div>}
    </div>
  </NavigationContext.Provider>;
}
