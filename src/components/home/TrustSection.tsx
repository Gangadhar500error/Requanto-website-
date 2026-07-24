'use client';

import { useInView, useCountUp, usePrefersReducedMotion } from '@/lib/hooks';
import { FadeUp } from './FadeUp';

type Metric =
  | { id: string; kind: 'count'; target: number; suffix: string; label: string; color: string }
  | { id: string; kind: 'text'; value: string; label: string; color: string };

const METRICS: Metric[] = [
  { id: 'workflows', kind: 'count', target: 100, suffix: '+', label: 'Enterprise Workflows', color: '#FF7A00' },
  { id: 'usecases', kind: 'count', target: 50, suffix: '+', label: 'AI Use Cases', color: '#4EA5FF' },
  { id: 'industries', kind: 'text', value: 'Multiple', label: 'Industry Solutions', color: '#31D67B' },
  { id: 'delivery', kind: 'text', value: 'Global', label: 'Delivery Model', color: '#8B5CF6' },
];

function MetricValue({ metric, active }: { metric: Metric; active: boolean }) {
  const reduced = usePrefersReducedMotion();
  const count = useCountUp(
    metric.kind === 'count' ? metric.target : 0,
    active && metric.kind === 'count' && !reduced,
    1400,
  );

  if (metric.kind === 'text') return <>{metric.value}</>;
  if (reduced) {
    return (
      <>
        {metric.target}
        {metric.suffix}
      </>
    );
  }
  return (
    <>
      {Math.round(count)}
      {metric.suffix}
    </>
  );
}

function MetricCard({ metric, delay }: { metric: Metric; delay: number }) {
  const { ref, inView } = useInView();

  return (
    <FadeUp key={metric.id} delay={delay}>
      <div
        ref={ref}
        className="group flex h-full flex-col items-center justify-center rounded-xl border border-[#E5E7EB] bg-[#F9F9F9] px-3 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#FF7A00]/35 hover:shadow-[0_8px_24px_rgba(16,42,67,0.06)] motion-reduce:transform-none"
      >
        <div
          className="text-2xl font-extrabold tracking-tight sm:text-3xl"
          style={{ color: metric.color }}
        >
          <MetricValue metric={metric} active={inView} />
        </div>
        <div className="mt-2 text-xs font-medium leading-snug text-[#64748B] sm:text-lg">
          {metric.label}
        </div>
      </div>
    </FadeUp>
  );
}

export function TrustSection() {
  return (
    <section className="home-section-pad border-b border-[#E5E7EB] bg-[#f9f9f9]" aria-labelledby="success-metrics-heading">
      <div className="home-container">
        <FadeUp className="text-center">
          <h2
            id="success-metrics-heading"
            className="text-lg font-medium leading-relaxed text-[#64748B] sm:text-xl"
          >
            Proven results for enterprise teams.
          </h2>
        </FadeUp>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {METRICS.map((metric, i) => (
            <MetricCard key={metric.id} metric={metric} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
