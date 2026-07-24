'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { useRoute } from '@/lib/router';
import { usePrefersReducedMotion } from '@/lib/hooks';

const HERO_MODULE_PILLS = [
  { label: 'AI for Real Estate', border: '#31D67B' },
  { label: 'AI for Healthcare', border: '#FF7A00' },
  { label: 'AI for Manufacturing', border: '#8B5CF6' },
  { label: 'AI for Financial Services', border: '#F5C542' },
  { label: 'AI for Smart Communities', border: '#4EA5FF' },
] as const;

export function HeroSection() {
  const { navigate } = useRoute();
  const reduced = usePrefersReducedMotion();
  const [activePill, setActivePill] = useState(0);

  const fade = (delay: number) =>
    reduced
      ? undefined
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#0F2743]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 12% 8%, rgba(39,196,164,0.25), transparent 58%), radial-gradient(ellipse 80% 70% at 50% 50%, #143452 0%, #0F2743 52%, #0D2138 100%)',
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 42%, rgba(8,18,32,0.55) 100%)',
        }}
        aria-hidden
      />

      <div className="home-container relative z-10 flex min-h-[80vh] items-center py-10 lg:py-12">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.5fr)_auto_minmax(0,1fr)] lg:gap-0 xl:gap-x-2">
          <motion.div className="relative min-w-0 lg:pr-10 xl:pr-14" {...fade(0.05)}>
            <h1 className="mt-8 text-3xl font-extrabold leading-snug tracking-tight text-white sm:text-5xl sm:leading-snug lg:text-6xl lg:leading-tight">
              <span>Building </span>
              <span className="text-white">AI-Native</span>
              <span> Enterprises.</span>
            </h1>

            <div className="mt-6 h-px w-44 bg-gradient-to-r from-[#FF7A00] via-[#4EA5FF] to-[#31D67B]" aria-hidden />

            <p className="mt-6 max-w-[650px] text-lg leading-relaxed text-[#C9D6E4] sm:text-xl lg:text-2xl lg:leading-[1.55]">
              Requanto Technologies helps organizations modernize operations through AI-powered SaaS
              platforms, low-code workflow automation, cybersecurity consulting, and managed technology
              services.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={() => navigate('/contact#consultation')}
                className="inline-flex h-[56px] shrink-0 items-center justify-center gap-2.5 rounded-full border-2 border-[#FF7A00] bg-transparent px-7 text-[15px] font-semibold text-[#FF7A00] transition-all duration-300 hover:scale-[1.02] hover:bg-[#FF7A00] hover:text-white hover:shadow-[0_0_24px_rgba(255,122,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2743] motion-reduce:transform-none sm:px-8 sm:text-base"
              >
                <Play className="h-4 w-4 shrink-0 fill-current" />
                Schedule Strategy Session
              </button>
              <button
                type="button"
                onClick={() => navigate('/solutions')}
                className="inline-flex h-[56px] shrink-0 items-center justify-center gap-2 rounded-full border-2 border-white/25 bg-transparent px-7 text-[15px] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:border-white/50 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2743] motion-reduce:transform-none sm:px-8 sm:text-base"
              >
                <Sparkles className="h-4 w-4 shrink-0 text-[#FF7A00]" />
                Explore AI Solutions
              </button>
            </div>
          </motion.div>

          <div className="relative hidden h-full min-h-[420px] w-px self-stretch lg:block" aria-hidden>
            <div className="absolute inset-y-8 left-0 w-px border-l border-dashed border-white/20" />
          </div>

          <motion.div className="relative min-w-0 lg:pl-10 xl:pl-14" {...fade(0.18)}>
            <div className="mb-7">
              <h2 className="text-2xl font-bold tracking-tight text-white lg:text-3xl">
                Enterprise AI Solutions
              </h2>
              <p className="mt-1.5 text-base font-medium text-[#C9D6E4] lg:text-xl">
                Designed for Every Industry
              </p>
              <div className="mt-3 flex gap-1.5" aria-hidden>
                <span className="h-[3px] w-8 rounded-full bg-[#4EA5FF]" />
                <span className="h-[3px] w-8 rounded-full bg-[#31D67B]" />
                <span className="h-[3px] w-8 rounded-full bg-[#FF7A00]" />
                <span className="h-[3px] w-8 rounded-full bg-[#8B5CF6]" />
                <span className="h-[3px] w-8 rounded-full bg-[#F5C542]" />
              </div>
            </div>

            <div className="flex flex-col items-start gap-2.5" role="list">
              {HERO_MODULE_PILLS.map((pill, i) => {
                const isActive = activePill === i;
                return (
                  <button
                    key={pill.label}
                    type="button"
                    role="listitem"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActivePill(i)}
                    onFocus={() => setActivePill(i)}
                    onClick={() => {
                      setActivePill(i);
                      navigate('/products');
                    }}
                    className="group inline-flex w-fit items-center gap-3 rounded-full border bg-[#102A43]/85 px-5 py-3 text-left transition-all duration-300 hover:scale-[1.02] hover:bg-[#143452] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2743] motion-reduce:transform-none"
                    style={{
                      borderColor: pill.border,
                      boxShadow: isActive ? `0 0 0 1px ${pill.border}, 0 0 18px ${pill.border}55` : undefined,
                    }}
                  >
                    <span className="whitespace-nowrap text-[15px] font-semibold tracking-wide text-white lg:text-lg">
                      {pill.label}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                      style={{ color: pill.border }}
                      strokeWidth={2}
                      aria-hidden
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
