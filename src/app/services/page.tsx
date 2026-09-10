'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/lib/hooks';
import { SERVICES, type ServiceCard } from '@/data/content';
import { CheckCircle2, ArrowRight, Play, Sparkles } from 'lucide-react';
import { useRoute } from '@/lib/router';

const ENGAGE = [
  { phase: 'Assess', days: 'Week 1–2', desc: 'Deep-dive discovery, maturity assessment and value hypothesis.' },
  { phase: 'Architect', days: 'Week 3–5', desc: 'Target architecture, roadmap and platform selection.' },
  { phase: 'Build', days: 'Week 6–12', desc: 'AI platforms, workflows and agents deployed with governance.' },
  { phase: 'Run', days: 'Ongoing', desc: 'Managed services, optimization and continuous improvement.' },
];

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />

      <section className="section border-b border-[#E5E7EB]">
        <div className="container-rq">
          <SectionHeading
            align="center"
            eyebrow="Service Catalog"
            title={<>Senior leadership in <span className="gradient-text">every engagement.</span></>}
            description="A connected suite of services — security, technology, cloud and AI adoption."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <ServiceItem key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-b border-[#E5E7EB] bg-section">
        <div className="container-rq">
          <SectionHeading
            align="center"
            eyebrow="Engagement Model"
            title={<>Outcome-driven in <span className="gradient-text">four phases.</span></>}
            description="A predictable engagement that turns ambition into a shipped, measurable AI transformation."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ENGAGE.map((e, i) => (
              <EngageStep key={e.phase} step={e} index={i} />
            ))}
          </div>
        </div>
      </section>

      {SERVICES.slice(0, 3).map((s, i) => (
        <ServiceDeepDive key={s.id} service={s} reversed={i % 2 === 1} />
      ))}
    </>
  );
}

function ServicesHero() {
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
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/85">Services</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            Executive Advisory and <span className="text-[#0092FF]">Managed Transformation.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            From Virtual CISO and Virtual CTO to managed IT, cloud and AI adoption, Requanto embeds senior
            leadership into your transformation.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <button
              onClick={() => navigate('/services#vciso')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#0092FF] px-5 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(0,146,255,0.28)] transition-all hover:bg-[#0081E2] sm:px-6 sm:text-base"
            >
              <Play className="h-4 w-4 shrink-0 fill-white" />
              Schedule vCISO
            </button>
            <button
              onClick={() => navigate('/services#vcto')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-[15px] font-medium text-white transition-all hover:bg-white/20 sm:px-6 sm:text-base"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-white" />
              Schedule vCTO
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceItem({ service, index }: { service: ServiceCard; index: number }) {
  const { ref, visible } = useReveal();
  const { navigate } = useRoute();
  const Icon = service.icon;
  const borderCls = index % 2 === 0 ? 'border-[#DCEAE3]' : 'border-[#C2E0FF]';
  return (
    <div ref={ref} className={`reveal reveal-delay-${(index % 4) + 1} ${visible ? 'is-visible' : ''}`}>
      <div
        id={service.id}
        className={`flex h-full scroll-mt-24 flex-col rounded-2xl border bg-white p-5 text-left shadow-[0_2px_12px_rgba(17,24,39,0.06)] ${borderCls}`}
      >
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#163F35] text-[#0092FF]">
          <Icon size={20} />
        </span>
        <h3 className="mt-4 text-base font-bold text-[#0B1633]">{service.name}</h3>
        <p className="mt-1 text-xs text-[#52627D]">{service.desc}</p>
        <ul className="mt-4 space-y-1.5">
          {service.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-1.5 text-xs text-[#52627D]">
              <CheckCircle2 size={12} className="mt-0.5 shrink-0 text-[#1F9E69]" />
              {f}
            </li>
          ))}
        </ul>
        <button
          onClick={() => navigate(`/services#${service.id}`)}
          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#163F35]"
        >
          Learn more <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}

function ServiceDeepDive({ service, reversed }: { service: ServiceCard; reversed: boolean }) {
  const { ref, visible } = useReveal();
  const { navigate } = useRoute();
  const Icon = service.icon;
  return (
    <section className="section border-b border-[#E5E7EB]">
      <div className="container-rq">
        <div id={service.id} ref={ref} className={`scroll-mt-24 grid items-center gap-8 lg:grid-cols-2 lg:gap-14 reveal ${visible ? 'is-visible' : ''}`}>
          <div className={`${reversed ? 'lg:order-2' : ''} text-center lg:text-center`}>
            <div className="flex items-center justify-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-[#163F35]/20 bg-[#EEF6F2] text-[#163F35]">
                <Icon size={22} />
              </span>
              <span className="rounded-full bg-[#EEF6F2] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#163F35]">
                Service
              </span>
            </div>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0B1633] md:text-4xl">{service.name}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#52627D] sm:text-lg">{service.desc}</p>
            <div className="mx-auto mt-6 grid max-w-3xl gap-2.5 sm:grid-cols-2">
              {service.features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-left text-sm font-medium text-[#334155]">
                  <CheckCircle2 size={15} className="shrink-0 text-[#1F9E69]" />
                  {f}
                </div>
              ))}
            </div>
            <button onClick={() => navigate('/contact#consultation')} className="btn-primary mt-7">
              Schedule a session <ArrowRight size={15} />
            </button>
          </div>
          <div className={reversed ? 'lg:order-1' : ''}>
            <ServiceVisual service={service} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceVisual({ service }: { service: ServiceCard }) {
  const Icon = service.icon;
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl border border-[#DCEAE3] bg-white shadow-[0_2px_14px_rgba(17,24,39,0.05)]">
        <div className="flex items-center justify-between border-b border-[#E7ECF3] bg-[#F8FAFC] px-5 py-3">
          <div className="flex items-center gap-2">
            <Icon size={16} className="text-[#163F35]" />
            <span className="text-sm font-semibold text-[#0B1633]">{service.name}</span>
          </div>
          <span className="rounded-full bg-[#EAF5EF] px-2 py-0.5 text-[10px] font-semibold text-[#2D7A5E]">Active</span>
        </div>
        <div className="p-5">
          <div className="mb-4 text-xs font-semibold uppercase tracking-wide text-[#94A3B8]">Capabilities</div>
          <div className="space-y-2.5">
            {service.features.map((f, i) => (
              <div key={f} className="flex items-center gap-3 rounded-lg border border-[#E7ECF3] bg-[#FCFDFE] p-3">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-[#163F35] text-[10px] font-bold text-white">{i + 1}</span>
                <span className="flex-1 text-xs font-medium text-[#334155]">{f}</span>
                <span className="text-[10px] font-bold text-[#2D7A5E]">Ready</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-[#E7ECF3] bg-gradient-to-r from-[#163F35] to-[#1a4a3e] px-5 py-3 text-white">
          <span className="text-[11px] text-white/70">Maturity delivered</span>
          <span className="text-sm font-bold text-[#0092FF]">Stage 4 · Optimized</span>
        </div>
      </div>
    </div>
  );
}

function EngageStep({ step, index }: { step: typeof ENGAGE[number]; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal reveal-delay-${index + 1} ${visible ? 'is-visible' : ''}`}>
      <div className="relative h-full rounded-2xl border border-[#E5E7EB] bg-white p-6 text-left shadow-[0_2px_14px_rgba(17,24,39,0.05)]">
        <div className="flex items-center justify-between">
          <span className="text-3xl font-bold text-[#E7ECF3]">{String(index + 1).padStart(2, '0')}</span>
          <span className="rounded-full bg-[#EEF6F2] px-2.5 py-1 text-[10px] font-semibold text-[#163F35]">{step.days}</span>
        </div>
        <h3 className="mt-3 text-lg font-bold text-[#0B1633]">{step.phase}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#52627D]">{step.desc}</p>
      </div>
    </div>
  );
}
