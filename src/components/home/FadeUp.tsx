'use client';

import type { ReactNode, CSSProperties } from 'react';
import { useInView, usePrefersReducedMotion } from '@/lib/hooks';

export function FadeUp({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView();
  const reduced = usePrefersReducedMotion();

  const style: CSSProperties | undefined = reduced
    ? undefined
    : {
        transitionProperty: 'opacity, transform',
        transitionDuration: '600ms',
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        transitionDelay: inView ? `${delay}ms` : '0ms',
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
      };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
