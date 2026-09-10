'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/lib/hooks';
import { INDUSTRIES, type IndustryCard } from '@/data/content';
import { ArrowRight, CheckCircle2, Play, Sparkles } from 'lucide-react';
import { useRoute } from '@/lib/router';

export default function IndustriesPage() {
  const { navigate } = useRoute();
  return (
    <>
      <IndustriesHero />

      <section className="section border-b border-[#E5E7EB] pb-0 sm:pb-0 lg:pb-6">
        <div className="container-rq">
          <SectionHeading
            align="center"
            eyebrow="Industry Cards"
            title={<>Vertical depth with <span className="gradient-text">horizontal reach.</span></>}
            description="Each industry gets purpose-built AI solutions — connected by one platform backbone."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((ind, i) => (
              <IndustryCardItem key={ind.id} industry={ind} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-section pt-0 text-center sm:pt-0 lg:pt-6">
        <div className="container-rq">
          <div className="mx-auto max-w-3xl">
            <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
              <span className="rq-section-badge">Build With Requanto</span>
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1633] md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
              Start with your <span className="gradient-text">industry.</span>
            </h2>
            <p className="rq-card-body mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg sm:leading-relaxed">
              Tell us your industry and outcomes — we&apos;ll bring the AI platforms, automation and advisory.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button onClick={() => navigate('/contact#expert')} className="btn-accent">
              Talk to an industry expert <ArrowRight size={15} />
            </button>
            <button onClick={() => navigate('/assessment')} className="btn-outline">
              Get an AI readiness score <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function IndustriesHero() {
  const { navigate } = useRoute();
  const { ref, visible } = useReveal();

  return (
    <section className="relative overflow-hidden bg-[#1C3F30]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_50%_at_15%_15%,#ffffff14,#0000_60%)]" />

      <div className="container-rq relative z-10 pt-8 pb-12 md:pt-10 md:pb-14 lg:pt-12">
        <div
          ref={ref}
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0092FF]" />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/85">Industries</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            Industry Intelligence, <span className="text-[#0092FF]">AI-native.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Requanto ships deep, industry-specific AI across real estate, financial services, healthcare,
            manufacturing, government and smart communities.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <button
              onClick={() => navigate('/financial-services')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#0092FF] px-5 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(0,146,255,0.28)] transition-all hover:bg-[#0081E2] sm:px-6 sm:text-base"
            >
              <Play className="h-4 w-4 shrink-0 fill-white" />
              Financial Services
            </button>
            <button
              onClick={() => navigate('/assessment')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-[15px] font-medium text-white transition-all hover:bg-white/20 sm:px-6 sm:text-base"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-white" />
              Assess AI Readiness
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function IndustryCardItem({ industry, index }: { industry: IndustryCard; index: number }) {
  const { ref, visible } = useReveal();
  const { navigate } = useRoute();
  const Icon = industry.icon;
  const borderCls = index % 2 === 0 ? 'border-[#DCEAE3]' : 'border-[#C2E0FF]';
  return (
    <div ref={ref} className={`reveal reveal-delay-${(index % 3) + 1} ${visible ? 'is-visible' : ''}`}>
      <button
        onClick={() => navigate(industry.id === 'financialservices' ? '/financial-services' : `/industries#${industry.id}`)}
        className={`flex h-full w-full flex-col items-start rounded-2xl border bg-white p-6 text-left shadow-[0_2px_12px_rgba(17,24,39,0.06)] ${borderCls}`}
      >
        <div className="flex w-full items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#163F35] text-[#0092FF]">
            <Icon size={22} />
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className="mt-5 text-lg font-bold text-[#0B1633]">{industry.name}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#52627D]">{industry.blurb}</p>
        <div id={industry.id} className="mt-4 flex flex-wrap gap-1.5 scroll-mt-24">
          {industry.solutions.map((s) => (
            <span key={s} className="flex items-center gap-1 rounded-md bg-[#EEF6F2] px-2 py-0.5 text-[11px] font-medium text-[#163F35]">
              <CheckCircle2 size={10} className="text-[#1F9E69]" />
              {s}
            </span>
          ))}
        </div>
        <span className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-[#163F35]">
          Explore solutions <ArrowRight size={14} />
        </span>
      </button>
    </div>
  );
}
