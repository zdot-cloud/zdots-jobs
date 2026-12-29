import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

interface NavTab {
  label: string;
  path: string;
  match: (pathname: string) => boolean;
  icon: React.ReactNode;
}

const TABS: NavTab[] = [
  {
    label: 'Home',
    path: '/dashboard',
    match: (p) => p === '/dashboard' || p === '/admin',
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 10.5L12 3l9 7.5" />
        <path d="M5 9.5V19a1.5 1.5 0 0 0 1.5 1.5H10v-5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V20.5h3.5A1.5 1.5 0 0 0 19 19V9.5" />
      </svg>
    ),
  },
  {
    label: 'Jobs',
    path: '/jobs',
    match: (p) => p.startsWith('/jobs') || p.startsWith('/admin/post-job'),
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="7" width="20" height="14" rx="2.5" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
  {
    label: 'Applied',
    path: '/applications',
    match: (p) => p.startsWith('/applications'),
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
  {
    label: 'Profile',
    path: '/profile',
    match: (p) =>
      p.startsWith('/profile') || p.startsWith('/talent') || p.startsWith('/settings'),
    icon: (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-3.8 3.6-6.5 8-6.5s8 2.7 8 6.5" />
      </svg>
    ),
  },
];

const PADDING_X = 6;
const STIFFNESS_POS = 390;
const DAMPING_POS = 29;
const STIFFNESS_SCALE = 360;
const DAMPING_SCALE = 24;

function stepSpring(
  value: number,
  velocity: number,
  target: number,
  stiffness: number,
  damping: number,
  dt: number
): [number, number] {
  const force = (target - value) * stiffness;
  const accel = force - velocity * damping;
  const nextVel = velocity + accel * dt;
  const nextVal = value + nextVel * dt;
  return [nextVal, nextVel];
}

function applyRubberBand(x: number, min: number, max: number) {
  if (x < min) return min - (min - x) * 0.22;
  if (x > max) return max + (x - max) * 0.22;
  return x;
}

export const LiquidBottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const routeIndex = Math.max(
    0,
    TABS.findIndex((t) => t.match(location.pathname))
  );

  const [activeIndex, setActiveIndex] = useState(routeIndex);
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef({
    activeIndex: routeIndex,
    isDragging: false,
    pointerId: null as number | null,
    itemWidth: 0,
    x: PADDING_X,
    vx: 0,
    targetX: PADDING_X,
    scaleX: 1,
    vScaleX: 0,
    scaleY: 1,
    vScaleY: 0,
    navScale: 1,
    vNavScale: 0,
    targetNavScale: 1,
  });

  // Sync active tab when route changes externally
  useEffect(() => {
    const idx = Math.max(
      0,
      TABS.findIndex((t) => t.match(location.pathname))
    );
    setActiveIndex(idx);
    stateRef.current.activeIndex = idx;
    if (stateRef.current.itemWidth > 0 && !stateRef.current.isDragging) {
      stateRef.current.targetX = PADDING_X + idx * stateRef.current.itemWidth;
    }
  }, [location.pathname]);

  useEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measureLayout = (snap = false) => {
      const rect = nav.getBoundingClientRect();
      if (rect.width <= 0) return;
      const innerWidth = rect.width - PADDING_X * 2;
      const w = innerWidth / TABS.length;
      stateRef.current.itemWidth = w;
      indicator.style.width = `${w}px`;
      stateRef.current.targetX = PADDING_X + stateRef.current.activeIndex * w;
      if (snap) {
        stateRef.current.x = stateRef.current.targetX;
        stateRef.current.vx = 0;
        indicator.style.transform = `translate3d(${stateRef.current.x}px, 0, 0) scale(1, 1)`;
      }
    };

    measureLayout(true);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;
      const s = stateRef.current;

      if (prefersReduced) {
        s.x = s.targetX;
        s.scaleX = 1;
        s.scaleY = 1;
        s.navScale = 1;
      } else {
        [s.x, s.vx] = stepSpring(
          s.x,
          s.vx,
          s.targetX,
          s.isDragging ? 520 : STIFFNESS_POS,
          s.isDragging ? 34 : DAMPING_POS,
          dt
        );

        const velocityStretch = Math.min(Math.abs(s.vx) / 2200, 0.24);
        const dynamicTargetScaleX = (s.isDragging ? 1.05 : 1) + velocityStretch;
        const dynamicTargetScaleY = (s.isDragging ? 1.07 : 1) - velocityStretch * 0.22;

        [s.scaleX, s.vScaleX] = stepSpring(
          s.scaleX,
          s.vScaleX,
          dynamicTargetScaleX,
          STIFFNESS_SCALE,
          DAMPING_SCALE,
          dt
        );
        [s.scaleY, s.vScaleY] = stepSpring(
          s.scaleY,
          s.vScaleY,
          dynamicTargetScaleY,
          STIFFNESS_SCALE,
          DAMPING_SCALE,
          dt
        );
        [s.navScale, s.vNavScale] = stepSpring(
          s.navScale,
          s.vNavScale,
          s.targetNavScale,
          420,
          28,
          dt
        );
      }

      indicator.style.transform = `translate3d(${s.x}px, 0, 0) scale(${s.scaleX}, ${s.scaleY})`;
      nav.style.transform = `scale(${s.navScale})`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    const onResize = () => measureLayout(true);
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const selectTab = (index: number, shouldNavigate: boolean) => {
    const clamped = Math.max(0, Math.min(TABS.length - 1, index));
    const changed = clamped !== stateRef.current.activeIndex;
    stateRef.current.activeIndex = clamped;
    setActiveIndex(clamped);
    if (shouldNavigate && changed) {
      navigate(TABS[clamped].path);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const nav = navRef.current;
    if (!nav) return;

    const s = stateRef.current;
    s.isDragging = true;
    s.pointerId = e.pointerId;
    nav.setPointerCapture(e.pointerId);
    s.targetNavScale = 0.975;

    const rect = nav.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const minX = PADDING_X;
    const maxX = PADDING_X + (TABS.length - 1) * s.itemWidth;
    const desiredX = relX - s.itemWidth / 2;
    s.targetX = applyRubberBand(desiredX, minX, maxX);

    const nearest = Math.round(
      (Math.max(minX, Math.min(maxX, desiredX)) - PADDING_X) / s.itemWidth
    );
    selectTab(nearest, false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const s = stateRef.current;
    const nav = navRef.current;
    if (!s.isDragging || e.pointerId !== s.pointerId || !nav) return;

    const rect = nav.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const minX = PADDING_X;
    const maxX = PADDING_X + (TABS.length - 1) * s.itemWidth;
    const desiredX = relX - s.itemWidth / 2;
    s.targetX = applyRubberBand(desiredX, minX, maxX);

    const nearest = Math.round(
      (Math.max(minX, Math.min(maxX, desiredX)) - PADDING_X) / s.itemWidth
    );
    if (nearest !== s.activeIndex) {
      selectTab(nearest, false);
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLElement>) => {
    const s = stateRef.current;
    const nav = navRef.current;
    if (!s.isDragging) return;
    if (s.pointerId !== null && e.pointerId !== s.pointerId) return;

    s.isDragging = false;
    try {
      if (nav && s.pointerId !== null) nav.releasePointerCapture(s.pointerId);
    } catch {
      // ignore
    }
    s.pointerId = null;

    s.targetNavScale = 1;
    s.targetX = PADDING_X + s.activeIndex * s.itemWidth;
    navigate(TABS[s.activeIndex].path);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (stateRef.current.activeIndex + 1) % TABS.length;
      selectTab(next, true);
      stateRef.current.targetX = PADDING_X + next * stateRef.current.itemWidth;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (stateRef.current.activeIndex - 1 + TABS.length) % TABS.length;
      selectTab(prev, true);
      stateRef.current.targetX = PADDING_X + prev * stateRef.current.itemWidth;
    }
  };

  return (
    <div className="lg:hidden fixed bottom-5 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        ref={navRef}
        aria-label="Mobile Navigation"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onKeyDown={handleKeyDown}
        className="glass-nav pointer-events-auto relative flex items-center w-full max-w-[360px] h-[68px] p-1.5 rounded-full cursor-grab active:cursor-grabbing"
      >
        <div ref={indicatorRef} className="liquid-indicator" />

        {TABS.map((tab, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={tab.label}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              className={`liquid-nav-item flex-1 h-full flex flex-col items-center justify-center gap-0.5 rounded-full focus:outline-none ${
                isActive ? 'active text-white' : 'text-[#A7A7B8]'
              }`}
            >
              {tab.icon}
              <span className="text-[10.5px] font-medium tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
