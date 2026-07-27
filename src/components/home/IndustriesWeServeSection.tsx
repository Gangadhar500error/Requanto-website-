'use client';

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
  type LucideIcon,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { FadeUp } from './FadeUp';

type IndustryCard = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image?: string;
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
    accent: '#4EA5FF',
  },
  {
    id: 'government',
    title: 'Government',
    description: 'Secure platforms for modern public sector delivery.',
    icon: Scale,
    accent: '#102A43',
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
    accent: '#8B5CF6',
  },
];

export function IndustriesWeServeSection() {
  const { navigate } = useRoute();

  return (
    <section className="home-section-pad border-b border-[#E5E7EB] bg-[#f9f9f9]" aria-labelledby="industries-heading">
      <div className="home-container">
        <FadeUp className="mx-auto max-w-[900px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">Industries</span>
          </div>

          <h2
            id="industries-heading"
            className="mt-5 text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:leading-tight"
          >
            Enterprise Solutions Across Industries
          </h2>

          <p className="mx-auto mt-5 max-w-[820px] text-lg leading-relaxed text-[#64748B] sm:text-[22px] sm:leading-[1.65]">
            Helping organizations modernize operations with AI, cybersecurity, and enterprise platforms.
          </p>
        </FadeUp>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:gap-4">
          {INDUSTRIES.map((industry, i) => {
            const Icon = industry.icon;
            const span =
              i === 0 || i === 4 || i === 5 || i === 9
                ? 'lg:col-span-2'
                : 'lg:col-span-1';

            return (
              <FadeUp key={industry.id} delay={i * 80} className={span}>
                <button
                  type="button"
                  onClick={() => navigate('/industries')}
                  className="group flex h-full min-h-[148px] w-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#FF7A00] hover:shadow-[0_10px_28px_rgba(16,42,67,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40 motion-reduce:transform-none"
                >
                  <div className="relative h-[72px] shrink-0 overflow-hidden bg-[#F1F5F9]">
                    {industry.image ? (
                      <img
                        src={industry.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transform-none"
                      />
                    ) : (
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          background: `linear-gradient(135deg, ${industry.accent}, transparent 70%)`,
                        }}
                      />
                    )}
                    <span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-lg bg-white/95 text-[#102A43] shadow-sm">
                      <Icon className="h-4 w-4" strokeWidth={1.7} style={{ color: industry.accent }} />
                    </span>
                  </div>

                  <div className="flex flex-1 items-end justify-between gap-2 px-4 py-3.5">
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold tracking-tight text-[#102A43]">{industry.title}</h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-snug text-[#64748B]">{industry.description}</p>
                    </div>
                    <ArrowRight
                      className="mb-0.5 h-4 w-4 shrink-0 text-[#64748B] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#FF7A00]"
                      aria-hidden
                    />
                  </div>
                </button>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
