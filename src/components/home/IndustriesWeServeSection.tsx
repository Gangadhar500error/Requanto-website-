'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Building2,
  HardHat,
  Landmark,
  Shield,
  HeartPulse,
  Factory,
  Zap,
  Scale,
  Network,
  Cpu,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { FadeUp } from './FadeUp';
import { SectionIntro, sectionShellClass } from './SectionIntro';

type IndustryCard = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  accent: string;
};

const INDUSTRIES: IndustryCard[] = [
  {
    id: 'real-estate',
    title: 'Real Estate',
    description: 'Lifecycle operations, vendors, and resident experience.',
    icon: Building2,
    image: '/real-state.png',
    accent: '#FF7A00',
  },
  {
    id: 'construction',
    title: 'Construction',
    description: 'Project visibility, procurement, and workforce workflows.',
    icon: HardHat,
    image: '/manufraturing.png',
    accent: '#F5C542',
  },
  {
    id: 'banking',
    title: 'Banking',
    description: 'Risk, compliance, and intelligent operations at scale.',
    icon: Landmark,
    image: '/frelance.png',
    accent: '#4EA5FF',
  },
  {
    id: 'insurance',
    title: 'Insurance',
    description: 'Claims automation, audit readiness, and policy intelligence.',
    icon: Shield,
    image: '/requanto_sheild.png',
    accent: '#8B5CF6',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description: 'Document intelligence, workflows, and compliance monitoring.',
    icon: HeartPulse,
    image: '/hospital.png',
    accent: '#31D67B',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description: 'Supplier intelligence and predictive procurement.',
    icon: Factory,
    image: '/manufraturing.png',
    accent: '#FF7A00',
  },
  {
    id: 'energy',
    title: 'Energy',
    description: 'Operational analytics and secure digital transformation.',
    icon: Zap,
    image: '/requantocomand.png',
    accent: '#4EA5FF',
  },
  {
    id: 'government',
    title: 'Government',
    description: 'Secure platforms for modern public sector delivery.',
    icon: Scale,
    image: '/rquanto.png',
    accent: '#4EA5FF',
  },
  {
    id: 'smart-cities',
    title: 'Smart Cities',
    description: 'Community operations, visitors, and service automation.',
    icon: Network,
    image: '/ai-smartcommunity.png',
    accent: '#31D67B',
  },
  {
    id: 'technology',
    title: 'Technology',
    description: 'AI platforms, cloud modernization, and engineering governance.',
    icon: Cpu,
    image: '/mysft.png',
    accent: '#8B5CF6',
  },
];

export function IndustriesWeServeSection() {
  const { navigate } = useRoute();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateNav = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < max - 8);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateNav();
    el.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    return () => {
      el.removeEventListener('scroll', updateNav);
      window.removeEventListener('resize', updateNav);
    };
  }, [updateNav]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-industry-card]');
    const step = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      className={`${sectionShellClass} border-b border-white/10 bg-[#052c58]`}
      aria-labelledby="industries-heading"
    >
      <div className="home-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <SectionIntro
              label="Industries"
              headingId="industries-heading"
              title="Enterprise Solutions Across Industries"
              description="Helping organizations modernize operations with AI, cybersecurity, and enterprise platforms."
              tone="dark"
            />
          </div>

          <FadeUp delay={120}>
            <div className="flex shrink-0 items-center gap-2 self-end pb-1">
              <button
                type="button"
                aria-label="Previous industries"
                disabled={!canPrev}
                onClick={() => scrollByCard(-1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                aria-label="Next industries"
                disabled={!canNext}
                onClick={() => scrollByCard(1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-colors duration-200 hover:border-white/40 hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>
          </FadeUp>
        </div>
      </div>

      <FadeUp delay={160}>
        <div className="relative mt-10">
          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-2 sm:px-7 lg:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ scrollPaddingInline: 'clamp(1.25rem, 4vw, 2.5rem)' }}
          >
            {INDUSTRIES.map((industry) => {
              const Icon = industry.icon;

              return (
                <button
                  key={industry.id}
                  type="button"
                  data-industry-card
                  onClick={() => navigate('/industries')}
                  className="group flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-white text-left shadow-[0_4px_18px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40 sm:w-[300px] lg:w-[320px]"
                >
                  <div className="relative h-[168px] shrink-0 overflow-hidden bg-[#F1F5F9] sm:h-[180px]">
                    <img
                      src={industry.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.04] motion-reduce:transform-none"
                    />
                    <div className="absolute inset-0 bg-[#102A43]/12" />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gray-100 transition-colors duration-300 group-hover:bg-orange-50">
                        <Icon className="h-5 w-5" strokeWidth={1.7} style={{ color: industry.accent }} />
                      </span>
                      <h3 className="min-w-0 flex-1 text-[17px] font-semibold tracking-tight text-[#262e36] sm:text-lg">
                        {industry.title}
                      </h3>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#64748B] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#FF7A00]"
                        aria-hidden
                      />
                    </div>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#64748B] sm:text-[15px]">
                      {industry.description}
                    </p>
                  </div>
                </button>
              );
            })}
            <div className="w-1 shrink-0 sm:w-2" aria-hidden />
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
