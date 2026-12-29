import React, { useEffect, useRef, useState } from 'react';

interface RevealCardProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export const RevealCard: React.FC<RevealCardProps> = ({
  children,
  delayMs = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${Math.min(delayMs, 240)}ms` }}
      className={`reveal-card ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
