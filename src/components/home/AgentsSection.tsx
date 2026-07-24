'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Layers3,
  Sparkles,
  ShieldCheck,
  Users,
  ChevronRight,
  User,
  Brain,
  ShoppingCart,
  Headphones,
  TrendingUp,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { useInView } from '@/lib/hooks';

const MARKETPLACE_AGENTS = [
  { name: 'AI Sales Agent', icon: TrendingUp },
  { name: 'AI Compliance Agent', icon: ShieldCheck },
  { name: 'AI Procurement Agent', icon: ShoppingCart },
  { name: 'AI Vendor Agent', icon: Users },
  { name: 'AI Service Desk Agent', icon: Headphones },
  { name: 'AI Resident Copilot', icon: User },
  { name: 'AI Security Analyst', icon: ShieldCheck },
  { name: 'AI Executive Assistant', icon: Sparkles },
] as const;

const MARKETPLACE_PLATFORMS = [
  {
    number: '01',
    id: 'mysft',
    name: 'mySFT AI',
    description: 'AI Real Estate Lifecycle & Community Operations Platform.',
    to: '/products#mysft',
    variant: 'mysft' as const,
  },
  {
    number: '02',
    id: 'studio',
    name: 'Requanto Studio',
    description: 'AI Low-Code / No-Code Workflow Platform.',
    to: '/products#studio',
    variant: 'studio' as const,
  },
  {
    number: '03',
    id: 'shield',
    name: 'Requanto Shield',
    description: 'Cybersecurity & GRC Platform.',
    to: '/products#shield',
    variant: 'shield' as const,
  },
  {
    number: '04',
    id: 'command',
    name: 'Requanto Command',
    description: 'Enterprise AI Operations Platform.',
    to: '/products#command',
    variant: 'command' as const,
  },
] as const;

function MarketplaceBackground() {
  const particles = [
    { left: '8%', top: '18%', delay: '0s' },
    { left: '92%', top: '22%', delay: '2s' },
    { left: '15%', top: '72%', delay: '1.2s' },
    { left: '85%', top: '68%', delay: '3.4s' },
  ];

  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-white" />
      <div className="dot-bg pointer-events-none absolute inset-0 opacity-[0.22]" />
      <div className="hero-mesh pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(22,63,53,0.04),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_100%_80%,rgba(255,107,0,0.04),transparent_55%)]" />
      {particles.map((p, i) => (
        <span
          key={i}
          className="marketplace-orbit-dot pointer-events-none absolute h-1 w-1 rounded-full bg-[#FF6B00]/50"
          style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          aria-hidden
        />
      ))}
      <svg className="pointer-events-none absolute left-0 top-24 h-48 w-72 opacity-30" viewBox="0 0 280 160" fill="none" aria-hidden>
        <path d="M0 120 C80 60 160 40 280 80" stroke="#FF6B00" strokeWidth="1.2" strokeOpacity="0.35" />
        <path d="M0 140 C100 90 180 70 280 110" stroke="#FF6B00" strokeWidth="0.8" strokeOpacity="0.2" strokeDasharray="4 6" />
      </svg>
      <svg className="pointer-events-none absolute right-0 top-32 h-48 w-72 opacity-30" viewBox="0 0 280 160" fill="none" aria-hidden>
        <path d="M280 120 C200 60 120 40 0 80" stroke="#FF6B00" strokeWidth="1.2" strokeOpacity="0.35" />
        <path d="M280 140 C180 90 100 70 0 110" stroke="#FF6B00" strokeWidth="0.8" strokeOpacity="0.2" strokeDasharray="4 6" />
      </svg>
    </>
  );
}

function PlatformIllustration({ variant }: { variant: 'mysft' | 'studio' | 'shield' | 'command' }) {
  const images = {
    mysft: '/mysft.png',
    studio: '/rquanto.png',
    shield: '/requanto_sheild.png',
    command: '/requantocomand.png',
  } as const;

  const backgrounds = {
    mysft: 'from-[#EEF4F2] to-[#E8F0EC]',
    studio: 'from-[#FFF7F0] via-[#FAFBFC] to-[#EEF2FF]',
    shield: 'from-[#EEF4F2] to-[#D8E8E3]',
    command: 'from-[#E8EDF2] via-[#EEF2F6] to-[#E8F0EC]',
  } as const;

  return (
    <div className={`marketplace-illus-float relative h-full w-full overflow-hidden bg-gradient-to-br ${backgrounds[variant]}`}>
      <img
        src={images[variant]}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
    </div>
  );
}

function MarketplaceAgentNav({
  activeIndex,
  onSelect,
  onNavigate,
  inView,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  onNavigate: (to: string) => void;
  inView: boolean;
}) {
  return (
    <div
      className={`relative flex h-full min-h-full flex-col overflow-hidden rounded-[20px] border border-white/15 bg-gradient-to-b from-[#1a4a3e] via-[#163F35] to-[#0f2d26] p-4 shadow-[0_8px_24px_rgba(22,63,53,0.2)] transition-all duration-700 sm:p-5 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-100'}`}
    >
      <div className="pointer-events-none absolute -inset-px rounded-[20px] bg-gradient-to-br from-[#FF6B00]/10 via-transparent to-[#3DD68C]/6 opacity-60" />
      <svg
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 w-full opacity-25"
        viewBox="0 0 400 120"
        preserveAspectRatio="none"
        aria-hidden
      >
        <path d="M0 80 Q100 40 200 70 T400 50 V120 H0 Z" fill="rgba(255,255,255,0.04)" />
        <path d="M0 95 Q120 55 240 85 T400 65" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
        <path d="M0 105 Q80 75 160 95 T320 80" fill="none" stroke="rgba(255,107,0,0.15)" strokeWidth="0.6" strokeDasharray="3 5" />
      </svg>

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start gap-3">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#FF6B00]/35 bg-[#0d2420]/80 shadow-[0_0_16px_rgba(255,107,0,0.12)]">
            <Brain className="h-5 w-5 text-[#FF6B00]" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold tracking-tight text-white sm:text-[17px]">Enterprise AI Agents</h3>
            <p className="mt-1.5 text-[11px] leading-relaxed text-white/65 sm:text-xs">
              Pre-built AI agents that work across your business to automate tasks, reduce costs, and drive smarter
              decisions.
            </p>
          </div>
        </div>

        <ul className="mt-4 flex-1 space-y-0">
          {MARKETPLACE_AGENTS.map((agent, i) => {
            const Icon = agent.icon;
            const isActive = activeIndex === i;
            return (
              <li key={agent.name}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(i);
                    onNavigate('/agents');
                  }}
                  className={`group flex w-full items-center gap-2.5 rounded-lg px-1.5 py-2 text-left transition-all duration-300 sm:px-2 sm:py-2.5 ${
                    isActive
                      ? 'bg-white/10 shadow-[0_0_20px_rgba(255,107,0,0.18)] ring-1 ring-[#FF6B00]/30'
                      : 'hover:bg-white/5'
                  }`}
                >
                  <div className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-white text-[#111827] shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </div>
                  <span className={`min-w-0 flex-1 text-[11px] font-medium leading-tight sm:text-xs ${isActive ? 'text-white' : 'text-white/90'}`}>
                    {agent.name}
                  </span>
                  <ChevronRight
                    className={`h-3.5 w-3.5 shrink-0 text-[#FF6B00] transition-all duration-300 ${isActive ? 'translate-x-0.5' : 'group-hover:translate-x-1'}`}
                    strokeWidth={2.5}
                  />
                </button>
                {i < MARKETPLACE_AGENTS.length - 1 && (
                  <div className="h-px bg-white/10" aria-hidden />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function MarketplacePlatformCard({
  id,
  number,
  name,
  description,
  variant,
  to,
  onNavigate,
  delay,
  inView,
}: {
  id: string;
  number: string;
  name: string;
  description: string;
  variant: 'mysft' | 'studio' | 'shield' | 'command';
  to: string;
  onNavigate: (to: string) => void;
  delay: number;
  inView: boolean;
}) {
  const borderCls = {
    mysft: 'border-[#DCEAE3]',
    studio: 'border-[#F5DCC9]',
    shield: 'border-[#D7E7E0]',
    command: 'border-[#DCE3EB]',
  }[variant];

  return (
    <button
      type="button"
      onClick={() => onNavigate(to)}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
      className={`relative flex h-full min-h-[136px] w-full flex-row overflow-hidden rounded-2xl border bg-white text-left shadow-[0_2px_12px_rgba(17,24,39,0.05)] transition-all duration-500 ${borderCls} ${inView ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-100'}`}
    >
      <div className="relative w-[46%] shrink-0 overflow-hidden bg-[#F8FAFC] sm:w-[44%]">
        <span className="absolute left-2.5 top-2.5 z-10 grid h-6 w-6 place-items-center rounded-md bg-[#163F35] text-[10px] font-bold text-white shadow-sm">
          {number}
        </span>
        <PlatformIllustration variant={variant} />
      </div>
      <div className="relative flex min-w-0 flex-1 flex-col justify-center px-3.5 py-3 sm:px-4">
        <h4 className={`text-[12px] font-bold leading-snug tracking-tight text-[#163F35] ${id === 'mysft' ? 'sm:text-[12.5px]' : 'sm:text-sm'}`}>
          {name}
        </h4>
        <p className="mt-1 line-clamp-3 text-[10px] leading-snug text-[#52627D] sm:text-[11px]">{description}</p>
      </div>
    </button>
  );
}

function MarketplacePlatformsPanel({
  onNavigate,
  inView,
}: {
  onNavigate: (to: string) => void;
  inView: boolean;
}) {
  return (
    <div className="flex h-full min-h-full flex-col rounded-[20px] border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_14px_rgba(17,24,39,0.05)] sm:p-5 lg:p-6">
      <div className="mb-4 flex shrink-0 items-start gap-3 sm:mb-5">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#E5E7EB] bg-[#F8FAF9] text-[#163F35] shadow-sm">
          <Layers3 className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold tracking-tight text-[#163F35] sm:text-xl">Enterprise Platforms</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#52627D] sm:text-sm">
            Powerful AI-native platforms built for modern enterprises.
          </p>
        </div>
      </div>
      <div className="grid min-h-0 flex-1 auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {MARKETPLACE_PLATFORMS.map((platform, i) => (
          <MarketplacePlatformCard
            key={platform.id}
            id={platform.id}
            number={platform.number}
            name={platform.name}
            description={platform.description}
            variant={platform.variant}
            to={platform.to}
            onNavigate={onNavigate}
            delay={200 + i * 100}
            inView={inView}
          />
        ))}
      </div>
    </div>
  );
}

export function AgentsSection() {
  const { navigate } = useRoute();
  const { ref, inView } = useInView();
  const [activeAgent, setActiveAgent] = useState(0);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-[#E5E7EB] home-section-pad bg-white">
      <MarketplaceBackground />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-7 lg:px-10">
        <div
          className={`mx-auto max-w-[760px] text-center transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#374151]">
              AI Solutions Marketplace
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] md:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            Enterprise <span className="text-[#FF6B00]">AI Solutions</span>.
            <br />
            One Marketplace.
          </h2>
          {/* <p className="mt-4 text-base leading-relaxed text-[#52627D] md:text-[17px] md:leading-[1.7]">
            Explore enterprise-ready AI agents and intelligent platforms designed to automate operations,
            strengthen security, improve compliance, and accelerate digital transformation.
          </p> */}
        </div>

        <div className="section-block-gap grid items-stretch gap-5 lg:grid-cols-[34%_66%] lg:gap-6 xl:gap-8">
          <div className="flex h-full w-full min-w-0">
            <MarketplaceAgentNav
              activeIndex={activeAgent}
              onSelect={setActiveAgent}
              onNavigate={navigate}
              inView={inView}
            />
          </div>

          <div className="h-full min-w-0">
            <MarketplacePlatformsPanel onNavigate={navigate} inView={inView} />
          </div>
        </div>

        <div
          className={`section-block-gap-sm transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
          style={{ transitionDelay: inView ? '600ms' : '0ms' }}
        >
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_14px_rgba(17,24,39,0.05)] sm:p-5 lg:flex-row lg:items-center">
            <div className="flex max-w-lg items-start gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#163F35]/20 bg-[#F0F7F4] text-[#163F35]">
                <Sparkles className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-base font-semibold leading-snug tracking-tight text-[#111827] sm:text-[17px]">
                  One Marketplace.
                  <br />
                  Infinite Enterprise Possibilities.
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#52627D]">
                  Deploy AI agents and enterprise platforms together to modernize operations with a unified AI ecosystem.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/solutions')}
              className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-[13px] font-semibold text-white shadow-[0_6px_20px_rgba(255,107,0,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#E55D00]"
            >
              Explore AI Solutions
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
