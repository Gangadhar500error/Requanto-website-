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
    image: '/mysft.png',
    accent: '#8B5CF6',
  },
];

export function IndustriesWeServeSection() {
  const { navigate } = useRoute();

  return (
    <section
      className={`${sectionShellClass} border-b border-[#E5E7EB] bg-[#f9f9f9]`}
      aria-labelledby="industries-heading"
    >
      <div className="home-container">
        <SectionIntro
          label="Industries"
          headingId="industries-heading"
          title="Enterprise Solutions Across Industries"
          description="Helping organizations modernize operations with AI, cybersecurity, and enterprise platforms."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES.map((industry, i) => {
            const Icon = industry.icon;

            return (
              <FadeUp key={industry.id} delay={i * 60}>
                <button
                  type="button"
                  onClick={() => navigate('/industries')}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-lg bg-gradient-to-r from-[#FF7A00] via-[#4EA5FF] to-[#31D67B] p-px text-left transition-shadow duration-300 hover:shadow-[0_6px_22px_rgba(78,165,255,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40"
                >
                  <div className="flex h-full flex-col overflow-hidden rounded-[7px] bg-white">
                    <div className="relative h-[88px] shrink-0 overflow-hidden bg-[#F1F5F9]">
                      <img
                        src={industry.image}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transform-none"
                      />
                      <div className="absolute inset-0 bg-[#102A43]/20" />
                    </div>

                    <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-gray-100 transition-colors duration-300 group-hover:bg-orange-50">
                          <Icon className="h-4 w-4" strokeWidth={1.7} style={{ color: industry.accent }} />
                        </span>
                        <h3 className="min-w-0 flex-1 text-[15px] font-semibold tracking-tight text-[#262e36] sm:text-base">
                          {industry.title}
                        </h3>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-[#64748B] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#FF7A00]"
                          aria-hidden
                        />
                      </div>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-[#64748B] sm:text-[14px]">
                        {industry.description}
                      </p>
                    </div>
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
