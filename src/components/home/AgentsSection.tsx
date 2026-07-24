'use client';

import { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useRoute } from '@/lib/router';
import { FadeUp } from './FadeUp';

const AGENTS = [
  'AI Sales Agent',
  'AI Compliance Agent',
  'AI Procurement Agent',
  'AI Vendor Agent',
  'AI Service Desk Agent',
  'AI Resident Copilot',
  'AI Security Analyst',
  'AI Executive Assistant',
] as const;

const PLATFORMS = [
  {
    number: '01',
    id: 'mysft',
    name: 'mySFT AI',
    description: 'AI Real Estate Lifecycle & Community Operations Platform.',
    to: '/products#mysft',
    image: '/mysft.png',
  },
  {
    number: '02',
    id: 'studio',
    name: 'Requanto Studio',
    description: 'AI Low-Code / No-Code Workflow Platform.',
    to: '/products#studio',
    image: '/rquanto.png',
  },
  {
    number: '03',
    id: 'shield',
    name: 'Requanto Shield',
    description: 'Cybersecurity & GRC Platform.',
    to: '/products#shield',
    image: '/requanto_sheild.png',
  },
  {
    number: '04',
    id: 'command',
    name: 'Requanto Command',
    description: 'Enterprise AI Operations Platform.',
    to: '/products#command',
    image: '/requantocomand.png',
  },
] as const;

function SectionHeader() {
  return (
    <FadeUp className="mx-auto max-w-[900px] text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" />
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
          AI Marketplace
        </span>
      </div>

      <h2
        id="marketplace-heading"
        className="mt-5 text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:leading-tight"
      >
        <span className="text-[#FF7A00]">AI Solutions</span> Marketplace
      </h2>

      <p className="mx-auto mt-5 text-lg leading-relaxed text-[#64748B] sm:text-[22px] sm:leading-[1.65]">
        Enterprise-ready AI agents and platforms in one place.
      </p>
    </FadeUp>
  );
}

function AgentsPanel({
  activeIndex,
  onSelect,
  onNavigate,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  onNavigate: (to: string) => void;
}) {
  return (
    <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#102A43]">
      <div className="border-b border-white/10 px-5 py-5 sm:px-6">
        <h3 className="text-xl font-bold tracking-tight text-white">Enterprise AI Agents</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-white/65">
          Pre-built agents that automate work across your business.
        </p>
      </div>

      <ul className="flex flex-1 flex-col" role="listbox" aria-label="AI Agents">
        {AGENTS.map((name, i) => {
          const isActive = activeIndex === i;
          return (
            <li key={name} className="border-b border-white/10 last:border-b-0">
              <button
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  onSelect(i);
                  onNavigate('/agents');
                }}
                className={`group relative flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/50 focus-visible:ring-inset sm:px-6 ${
                  isActive ? 'bg-white/10' : 'hover:bg-white/5'
                }`}
              >
                <span
                  className={`absolute left-0 top-0 h-full w-0.5 bg-[#FF7A00] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden
                />
                <span className={`text-[15px] font-medium sm:text-base ${isActive ? 'text-white' : 'text-white/85'}`}>
                  {name}
                </span>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 text-[#FF7A00] transition-transform duration-200 ${
                    isActive ? 'translate-x-0.5' : 'group-hover:translate-x-1'
                  }`}
                  strokeWidth={2}
                  aria-hidden
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function PlatformCard({
  number,
  name,
  description,
  image,
  to,
  onNavigate,
}: {
  number: string;
  name: string;
  description: string;
  image: string;
  to: string;
  onNavigate: (to: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onNavigate(to)}
      className="group flex h-full min-h-[140px] w-full overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F9F9F9] text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF7A00]/40 hover:shadow-[0_12px_28px_rgba(16,42,67,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40 motion-reduce:transform-none"
    >
      <div className="relative w-[42%] shrink-0 overflow-hidden bg-[#F0F0F0] sm:w-[44%]">
        <span className="absolute left-2.5 top-2.5 z-10 grid h-7 w-7 place-items-center bg-[#102A43] text-[11px] font-bold text-white">
          {number}
        </span>
        <img
          src={image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.03] motion-reduce:transform-none"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-3.5 sm:px-5">
        <h4 className="text-base font-bold tracking-tight text-[#102A43] sm:text-[17px]">{name}</h4>
        <p className="mt-2 line-clamp-3 text-sm leading-snug text-[#64748B]">{description}</p>
      </div>
    </button>
  );
}

function PlatformsPanel({ onNavigate }: { onNavigate: (to: string) => void }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F9F9F9] p-5 sm:p-6">
      <div className="mb-5">
        <h3 className="text-xl font-bold tracking-tight text-[#102A43]">Enterprise Platforms</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[#64748B]">
          AI-native platforms built for modern enterprises.
        </p>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {PLATFORMS.map((platform) => (
          <PlatformCard key={platform.id} {...platform} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}

function MarketplaceCta({ onNavigate }: { onNavigate: (to: string) => void }) {
  return (
    <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F9F9F9] px-5 py-5 sm:mt-10 sm:flex-row sm:items-center sm:px-6">
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-[#102A43] sm:text-xl">
          One Marketplace. Infinite Enterprise Possibilities.
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[#64748B]">
          Deploy AI agents and platforms together in a unified ecosystem.
        </p>
      </div>
      <button
        type="button"
        onClick={() => onNavigate('/solutions')}
        className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF7A00] px-5 text-[15px] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#E56E00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40 focus-visible:ring-offset-2 motion-reduce:transform-none"
      >
        Explore AI Solutions
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
      </button>
    </div>
  );
}

export function AgentsSection() {
  const { navigate } = useRoute();
  const [activeAgent, setActiveAgent] = useState(0);

  return (
    <section
      className="home-section-pad relative z-0 w-full border-b border-[#E5E7EB]"
      style={{ backgroundColor: '#F9F9F9' }}
      aria-labelledby="marketplace-heading"
    >
      <div className="home-container">
        <SectionHeader />

        <div className="mt-12 grid w-full min-w-0 items-stretch gap-4 lg:mt-14 lg:grid-cols-[34%_66%] lg:gap-5">
          <FadeUp>
            <AgentsPanel activeIndex={activeAgent} onSelect={setActiveAgent} onNavigate={navigate} />
          </FadeUp>
          <FadeUp delay={80}>
            <PlatformsPanel onNavigate={navigate} />
          </FadeUp>
        </div>

        <FadeUp delay={120}>
          <MarketplaceCta onNavigate={navigate} />
        </FadeUp>
      </div>
    </section>
  );
}
