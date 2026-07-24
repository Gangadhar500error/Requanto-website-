'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRoute } from '@/lib/router';

type Industry = {
  id: string;
  title: string;
  shortTitle: string;
  image: string;
  problems: readonly string[];
  solutions: readonly string[];
  to: string;
};

const INDUSTRIES: Industry[] = [
  {
    id: 'realestate',
    title: 'AI for Real Estate',
    shortTitle: 'Real Estate',
    image: '/real-state.png',
    problems: ['Slow sales cycles', 'Manual vendor management', 'Poor operational visibility'],
    solutions: ['Lead Intelligence', 'Vendor Intelligence', 'Procurement Automation', 'Resident Copilot'],
    to: '/innovation-lab#realestate',
  },
  {
    id: 'healthcare',
    title: 'AI for Healthcare',
    shortTitle: 'Healthcare',
    image: '/hospital.png',
    problems: ['Administrative burden', 'Compliance complexity'],
    solutions: ['Document Intelligence', 'Workflow Automation', 'Compliance Monitoring'],
    to: '/innovation-lab#healthcare',
  },
  {
    id: 'manufacturing',
    title: 'AI for Manufacturing',
    shortTitle: 'Manufacturing',
    image: '/manufraturing.png',
    problems: ['Procurement delays', 'Vendor inefficiencies'],
    solutions: ['Predictive Procurement', 'Supplier Intelligence', 'Operational Analytics'],
    to: '/innovation-lab#manufacturing',
  },
  {
    id: 'financial',
    title: 'AI for Financial Services',
    shortTitle: 'Financial Services',
    image: '/frelance.png',
    problems: ['Regulatory complexity', 'Operational risk'],
    solutions: ['Risk Intelligence', 'Audit Automation', 'Compliance Workflows'],
    to: '/innovation-lab#financial',
  },
  {
    id: 'smart',
    title: 'AI for Smart Communities',
    shortTitle: 'Smart Communities',
    image: '/ai-smartcommunity.png',
    problems: ['Resident complaints', 'Manual service management'],
    solutions: ['Resident Copilot', 'Visitor Intelligence', 'Maintenance Automation'],
    to: '/innovation-lab#smart',
  },
];

const fadeEase = [0.22, 1, 0.36, 1] as const;

function SectionHeader() {
  return (
    <div className="mx-auto max-w-[900px] text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
          Industry Solutions
        </span>
      </div>

      <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:leading-tight">
        Solving Real Business Problems with <span className="text-[#FF7A00]">AI</span>
      </h2>

      <p className="mx-auto mt-5 text-lg leading-relaxed text-[#64748B] sm:text-[22px] sm:leading-[1.65]">
        Instead of selling AI, we solve real operational challenges across industries.
      </p>
    </div>
  );
}

function FeaturedIndustryCard({
  industry,
  onNavigate,
}: {
  industry: Industry;
  onNavigate: (to: string) => void;
}) {
  return (
    /* Stable shell — never unmounts, so no white flash between swaps */
    <div className="h-full rounded-2xl bg-gradient-to-r from-[#FF7A00] via-[#4EA5FF] to-[#31D67B] p-px">
      <article className="flex h-full flex-col overflow-hidden rounded-[15px] bg-white">
        <div className="relative h-[220px] shrink-0 overflow-hidden bg-[#102A43] sm:h-[280px] lg:h-[320px]">
          <AnimatePresence initial={false}>
            <motion.img
              key={industry.image}
              src={industry.image}
              alt=""
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1.03 }}
              exit={{ opacity: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: fadeEase }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102A43]/90 via-[#102A43]/40 to-transparent" />
          <motion.h3
            key={industry.id + '-title'}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: fadeEase }}
            className="absolute bottom-5 left-5 text-xl font-bold tracking-tight text-white sm:bottom-6 sm:left-6 sm:text-2xl"
          >
            {industry.title}
          </motion.h3>
        </div>

        <div className="flex flex-1 flex-col px-5 py-5 sm:px-6 sm:py-6">
          <motion.div
            key={industry.id + '-body'}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: fadeEase }}
            className="flex flex-1 flex-col"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">Problems</div>
                <ul className="mt-3 space-y-2">
                  {industry.problems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-[#102A43] sm:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">AI Solutions</div>
                <ul className="mt-3 space-y-2">
                  {industry.solutions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-[#102A43] sm:text-base">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#102A43]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-auto border-t border-[#E5E7EB] pt-5">
              <button
                type="button"
                onClick={() => onNavigate(industry.to)}
                className="group inline-flex items-center gap-2 text-base font-semibold text-[#FF7A00] transition-colors hover:text-[#E56E00]"
              >
                Learn More
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </article>
    </div>
  );
}

function IndustryCard({
  industry,
  onSelect,
}: {
  industry: Industry;
  onSelect: () => void;
}) {
  return (
    <div className="rounded-xl bg-gradient-to-r from-[#FF7A00] via-[#4EA5FF] to-[#31D67B] p-px transition-shadow duration-300 hover:shadow-[0_4px_20px_rgba(78,165,255,0.12)]">
      <button
        type="button"
        onMouseEnter={onSelect}
        onFocus={onSelect}
        onClick={onSelect}
        className="group flex h-[100px] w-full overflow-hidden rounded-[11px] bg-white text-left transition-colors duration-300 hover:bg-[#FFF7F0] sm:h-[110px] lg:h-[120px]"
      >
        <div className="relative w-[36%] shrink-0 overflow-hidden sm:w-[34%]">
          <img
            src={industry.image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[#102A43]/20" />
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-between gap-3 px-4 py-3">
          <span className="truncate text-sm font-semibold text-[#102A43] sm:text-[15px]">{industry.shortTitle}</span>
          <ArrowRight className="h-4 w-4 shrink-0 text-[#64748B] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#FF7A00]" />
        </div>
      </button>
    </div>
  );
}

export function InnovationLabSection() {
  const { navigate } = useRoute();
  const [activeId, setActiveId] = useState('realestate');

  const active = INDUSTRIES.find((i) => i.id === activeId) ?? INDUSTRIES[0];
  const compact = INDUSTRIES.filter((i) => i.id !== activeId);

  return (
    <section className="home-section-pad bg-white">
      <div className="home-container">
        <SectionHeader />

        <div className="mt-12 lg:mt-14">
          <div className="hidden lg:flex lg:items-stretch lg:gap-4">
            <div className="min-w-0 flex-[7]">
              <FeaturedIndustryCard industry={active} onNavigate={navigate} />
            </div>
            <div className="flex min-w-0 flex-[3] flex-col gap-3">
              {compact.map((industry) => (
                <IndustryCard key={industry.id} industry={industry} onSelect={() => setActiveId(industry.id)} />
              ))}
            </div>
          </div>

          <div className="lg:hidden">
            <FeaturedIndustryCard industry={active} onNavigate={navigate} />
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {compact.map((industry) => (
                <IndustryCard key={industry.id} industry={industry} onSelect={() => setActiveId(industry.id)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
