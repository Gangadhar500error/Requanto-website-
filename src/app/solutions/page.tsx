'use client';

import { useReveal, useInView } from '@/lib/hooks';
import {
  Boxes,
  Workflow,
  ShieldCheck,
  Briefcase,
  ArrowRight,
  Play,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useRoute } from '@/lib/router';

const SOLUTION_AREAS = [
  {
    id: 'enterprise-saas',
    icon: Boxes,
    title: 'AI Enterprise SaaS Platforms',
    tag: 'Vertical AI',
    desc: 'Production-ready AI platforms purpose-built for real estate, communities, finance and operations. Turnkey deployment, enterprise-grade governance.',
    solutions: [
      'AI Real Estate Platforms',
      'Enterprise Workflow Platforms',
      'Community Operations',
      'Vendor Intelligence',
      'Procurement Automation',
      'Operational Analytics',
    ],
    to: '/products',
  },
  {
    id: 'low-code',
    icon: Workflow,
    title: 'AI Low-Code / No-Code Platform',
    tag: 'Automation',
    desc: 'Empower business teams to build AI-powered workflows without engineering debt — drag and drop, automate and orchestrate end-to-end.',
    solutions: [
      'Drag and Drop Workflows',
      'Dynamic Forms',
      'Business Rules Engine',
      'AI Workflow Automation',
      'Approval Management',
      'Process Orchestration',
    ],
    to: '/products#studio',
  },
  {
    id: 'security-grc',
    icon: ShieldCheck,
    title: 'Cybersecurity & GRC',
    tag: 'Security',
    desc: 'From assessments to architecture to ongoing compliance — Requanto secures your enterprise and de-risks your AI adoption.',
    solutions: [
      'Cybersecurity Assessments',
      'Governance Risk & Compliance',
      'Security Architecture Reviews',
      'Security Program Development',
      'Third Party Risk Management',
      'Compliance Readiness',
    ],
    to: '/services#vciso',
  },
  {
    id: 'advisory',
    icon: Briefcase,
    title: 'Executive Advisory',
    tag: 'Strategy',
    desc: 'Virtual CISO and Virtual CTO leadership on demand — strategy, roadmaps, board-ready reporting and transformation leadership.',
    solutions: [
      'Security Strategy & Roadmaps',
      'AI Adoption Roadmap',
      'Board Reporting',
      'Technology Strategy',
      'Engineering Governance',
      'Incident Readiness',
    ],
    to: '/services',
  },
] as const;

const AREA_STYLES = [
  {
    card: 'border-2 border-[#163F35]/65 bg-[#F7FBF9] shadow-[0_8px_28px_rgba(22,63,53,0.14)] ring-1 ring-[#163F35]/10',
    icon: 'border-[#163F35]/30 bg-[#EEF6F2] text-[#163F35]',
    bullet: 'bg-[#163F35]',
    tag: 'bg-[#EEF6F2] text-[#163F35]',
  },
  {
    card: 'border-2 border-[#1A6B8A]/60 bg-[#F5FAFC] shadow-[0_8px_28px_rgba(26,107,138,0.12)] ring-1 ring-[#1A6B8A]/10',
    icon: 'border-[#1A6B8A]/30 bg-[#E8F4F8] text-[#1A6B8A]',
    bullet: 'bg-[#1A6B8A]',
    tag: 'bg-[#E8F4F8] text-[#1A6B8A]',
  },
  {
    card: 'border-2 border-[#2D7A5E]/60 bg-[#F4FAF7] shadow-[0_8px_28px_rgba(45,122,94,0.12)] ring-1 ring-[#2D7A5E]/10',
    icon: 'border-[#2D7A5E]/30 bg-[#EAF5EF] text-[#2D7A5E]',
    bullet: 'bg-[#2D7A5E]',
    tag: 'bg-[#EAF5EF] text-[#2D7A5E]',
  },
  {
    card: 'border-2 border-[#FF6B00]/40 bg-[#FFF9F5] shadow-[0_8px_28px_rgba(255,107,0,0.1)] ring-1 ring-[#FF6B00]/10',
    icon: 'border-[#FF6B00]/30 bg-[#FFF0E6] text-[#FF6B00]',
    bullet: 'bg-[#FF6B00]',
    tag: 'bg-[#FFF0E6] text-[#E55D00]',
  },
] as const;

const TRANSFORM_STEPS = [
  {
    step: '01',
    title: 'Discover',
    desc: 'Assess current operations, data maturity and AI readiness across the enterprise.',
  },
  {
    step: '02',
    title: 'Design',
    desc: 'Co-design the target architecture, platform and automation blueprint.',
  },
  {
    step: '03',
    title: 'Deploy',
    desc: 'Roll out AI platforms and agents with low-code orchestration and governance.',
  },
  {
    step: '04',
    title: 'Operate',
    desc: 'Run managed services and continuous improvement with measurable outcomes.',
  },
] as const;

const OUTCOMES = [
  { metric: '62%', label: 'Faster service turnaround' },
  { metric: '-48%', label: 'AML false positives' },
  { metric: '2x', label: 'Faster audit cycles' },
  { metric: '$3.1M', label: 'Vendor spend savings' },
] as const;

export default function SolutionsPage() {
  return (
    <div className="bg-white text-[#0B1633]">
      <SolutionsHero />
      <SolutionAreasSection />
      <TransformSection />
      <OutcomesSection />
      <SolutionsCtaSection />
    </div>
  );
}

/* ─── HERO ─── */

function SolutionsHero() {
  const { navigate } = useRoute();
  const { ref, visible } = useReveal();

  return (
    <section className="relative overflow-hidden bg-gray-100">
      <div className="hero-checks-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[45%] w-[55%] opacity-30">
        <svg className="h-full w-full" viewBox="0 0 800 500" preserveAspectRatio="xMaxYMax slice" aria-hidden>
          <defs>
            <linearGradient id="solHeroFlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1F9E69" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#0B1633" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path d="M200 500 C350 380 420 280 520 200 C620 120 700 80 800 40" stroke="url(#solHeroFlow)" strokeWidth="2" fill="none" />
          <path d="M300 500 C400 420 460 340 540 260 C620 180 700 130 800 90" stroke="rgba(31,158,105,0.18)" strokeWidth="1" fill="none" strokeDasharray="6 8" />
        </svg>
      </div>

      <div className="container-rq relative z-10 pt-8 pb-14 md:pt-10 md:pb-16 lg:pt-12">
        <div
          ref={ref}
          className={`max-w-3xl transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
            <span className="rq-section-badge">AI Solutions</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0B1633] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            One Partner.{' '}
            <span className="text-[#FF6B00]">Multiple AI Solutions.</span>
          </h1>

          <p className="rq-card-body mt-5 max-w-2xl text-base sm:text-lg">
            Requanto unifies enterprise SaaS platforms, low-code automation, cybersecurity and executive
            advisory into a single AI transformation engine.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              onClick={() => navigate('/contact#consultation')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FF6B00] px-5 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(255,107,0,0.28)] transition-all hover:bg-[#E55D00] sm:px-6 sm:text-base"
            >
              <Play className="h-4 w-4 shrink-0 fill-white" />
              Schedule Strategy Session
            </button>
            <button
              onClick={() => navigate('/products')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-[#FF6B00] bg-white px-5 text-[15px] font-medium text-[#FF6B00] transition-all hover:bg-[#FFF7F0] sm:px-6 sm:text-base"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#FF6B00]" />
              Explore Products
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SOLUTION AREAS ─── */

function SectionBackground() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-white" />
      <div className="hero-checks-bg pointer-events-none absolute inset-0 opacity-[0.22]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_20%,rgba(31,158,105,0.04),transparent_60%)]" />
    </>
  );
}

function SolutionAreasSection() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden home-section-pad">
      <SectionBackground />

      <div className="container-rq relative z-10">
        <div className="mx-auto max-w-[720px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
            <span className="rq-section-badge">Solution Areas</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1633] md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            End-to-End <span className="text-[#FF6B00]">AI Capabilities</span>
          </h2>
          <p className="rq-card-body mx-auto mt-4 max-w-2xl">
            Four integrated pillars that power enterprise AI transformation — from platforms to security to
            executive leadership.
          </p>
        </div>

        <div className="section-block-gap space-y-10 md:space-y-14">
          {SOLUTION_AREAS.map((area, idx) => (
            <SolutionArea key={area.id} area={area} index={idx} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionArea({
  area,
  index,
  inView,
}: {
  area: (typeof SOLUTION_AREAS)[number];
  index: number;
  inView: boolean;
}) {
  const { navigate } = useRoute();
  const reversed = index % 2 === 1;
  const style = AREA_STYLES[index];
  const Icon = area.icon;

  return (
    <div
      id={area.id}
      className={`scroll-mt-24 grid items-center gap-8 transition-all duration-700 lg:grid-cols-2 lg:gap-14 ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
      style={{ transitionDelay: inView ? `${index * 100}ms` : '0ms' }}
    >
      <div className={reversed ? 'lg:order-2' : ''}>
        <div className="flex items-center gap-3">
          <div className={`grid h-12 w-12 place-items-center rounded-xl border ${style.icon}`}>
            <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
          </div>
          <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${style.tag}`}>
            {area.tag}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-[#0B1633] md:text-3xl">{area.title}</h3>
        <p className="rq-card-body mt-4 text-base sm:text-lg">{area.desc}</p>

        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {area.solutions.map((s) => (
            <li key={s} className="rq-card-body flex items-start gap-2">
              <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${style.bullet}`} />
              <span>{s}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => navigate(area.to)}
          className="group mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-5 text-[15px] font-medium text-white shadow-[0_6px_20px_rgba(255,107,0,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#E55D00]"
        >
          Explore
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <div className={reversed ? 'lg:order-1' : ''}>
        <SolutionVisual area={area} style={style} />
      </div>
    </div>
  );
}

function SolutionVisual({
  area,
  style,
}: {
  area: (typeof SOLUTION_AREAS)[number];
  style: (typeof AREA_STYLES)[number];
}) {
  return (
    <div className={`rounded-2xl px-5 py-5 backdrop-blur-sm sm:px-6 sm:py-6 ${style.card}`}>
      <div className="flex items-center justify-between border-b border-[#E7ECF3] pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FF6B00]/70" />
          <span className="h-2 w-2 rounded-full bg-[#163F35]/50" />
          <span className="h-2 w-2 rounded-full bg-[#1F9E69]/70" />
        </div>
        <span className="text-[11px] font-medium text-[#94A3B8]">{area.tag}</span>
      </div>

      <div className="mt-5 space-y-3">
        {area.solutions.slice(0, 4).map((s, i) => (
          <div
            key={s}
            className="flex items-center gap-3 rounded-xl border border-[#E7ECF3] bg-white/80 p-3"
          >
            <span
              className={`grid h-8 w-8 place-items-center rounded-lg text-[11px] font-bold text-white ${style.bullet}`}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <div className="rq-card-title text-sm">{s}</div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E7ECF3]">
                <div
                  className="h-full rounded-full bg-[#FF6B00] transition-all duration-700"
                  style={{ width: `${65 + i * 10}%` }}
                />
              </div>
            </div>
            <span className="text-xs font-bold text-[#163F35]">{65 + i * 10}%</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-gradient-to-r from-[#163F35] to-[#1a4a3e] px-4 py-3 text-white">
        <span className="text-xs font-medium text-white/70">Automation rate</span>
        <span className="text-sm font-bold text-[#FF6B00]">84% · AI-driven</span>
      </div>
    </div>
  );
}

/* ─── TRANSFORM ─── */

function TransformSection() {
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden home-section-pad bg-[#F8FAFC]">
      <div className="dot-bg pointer-events-none absolute inset-0 opacity-[0.25]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(22,63,53,0.04),transparent_55%)]" />

      <div className="container-rq relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
            <span className="rq-section-badge">How We Transform</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1633] md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            A proven path from <span className="text-[#FF6B00]">pilot to enterprise AI.</span>
          </h2>
          <p className="rq-card-body mt-4 max-w-xl">
            Four phases. One outcome-driven engagement model.
          </p>
        </div>

        <div className="section-block-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {TRANSFORM_STEPS.map((step, i) => (
            <TransformStep key={step.step} step={step} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TransformStep({
  step,
  index,
  inView,
}: {
  step: (typeof TRANSFORM_STEPS)[number];
  index: number;
  inView: boolean;
}) {
  return (
    <div
      className={`relative h-full transition-all duration-700 ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
      style={{ transitionDelay: inView ? `${index * 80}ms` : '0ms' }}
    >
      <div className="relative h-full rounded-2xl border border-[#E7ECF3] bg-white p-6 shadow-[0_4px_24px_rgba(17,24,39,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(17,24,39,0.08)]">
        <span className="text-4xl font-bold text-[#E7ECF3]">{step.step}</span>
        <h3 className="mt-2 text-lg font-bold text-[#0B1633]">{step.title}</h3>
        <p className="rq-card-body mt-2">{step.desc}</p>
        {index < 3 && (
          <div className="absolute right-4 top-6 hidden lg:block">
            <ArrowRight className="h-4 w-4 text-[#FF6B00]/50" />
          </div>
        )}
        <div className="mt-4 h-1 w-10 rounded-full bg-[#FF6B00]" />
      </div>
    </div>
  );
}

/* ─── OUTCOMES ─── */

function OutcomesSection() {
  const { ref, inView } = useInView();
  const { navigate } = useRoute();

  return (
    <section ref={ref} className="relative overflow-hidden home-section-pad">
      <SectionBackground />

      <div className="container-rq relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
            <span className="rq-section-badge">Outcome Promise</span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1633] md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            Built for measurable <span className="text-[#FF6B00]">business outcomes.</span>
          </h2>
          <p className="rq-card-body mt-4 max-w-xl">
            Every engagement is measured by real enterprise metrics — not vanity activity.
          </p>
        </div>

        <div className="section-block-gap grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOMES.map((outcome, i) => (
            <OutcomeCard key={outcome.label} {...outcome} index={i} inView={inView} />
          ))}
        </div>

        <div
          className={`section-block-gap-sm transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
          style={{ transitionDelay: inView ? '400ms' : '0ms' }}
        >
          <button
            onClick={() => navigate('/resources#cases')}
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#163F35] px-5 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(22,63,53,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#1E5A4A]"
          >
            See case studies
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}

function OutcomeCard({
  metric,
  label,
  index,
  inView,
}: {
  metric: string;
  label: string;
  index: number;
  inView: boolean;
}) {
  return (
    <div
      className={`transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
      style={{ transitionDelay: inView ? `${index * 80}ms` : '0ms' }}
    >
      <div className="rounded-2xl border border-[#E7ECF3] bg-white p-6 text-center shadow-[0_4px_24px_rgba(17,24,39,0.05)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(17,24,39,0.08)]">
        <div className="text-3xl font-extrabold tracking-tight text-[#FF6B00] md:text-4xl">{metric}</div>
        <div className="rq-card-body mt-2">{label}</div>
        <div className="mx-auto mt-4 h-1 w-8 rounded-full bg-[#163F35]/20" />
      </div>
    </div>
  );
}

/* ─── FINAL CTA ─── */

function SolutionsCtaSection() {
  const { navigate } = useRoute();
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden pb-14 md:pb-16">
      <div className="pointer-events-none absolute inset-0 bg-white" />
      <div className="dot-bg pointer-events-none absolute inset-0 opacity-[0.15]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_85%_70%,rgba(255,107,0,0.04),transparent_55%)]" />

      <div className="container-rq relative z-10">
        <div
          className={`overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white p-6 shadow-[0_8px_32px_rgba(17,24,39,0.05)] transition-all duration-700 sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-10 ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <div className="flex max-w-xl items-start gap-4">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#163F35]/20 bg-[#F0F7F4] text-[#163F35]">
              <Sparkles className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-[#0B1633] sm:text-2xl">
                Ready to transform with <span className="text-[#FF6B00]">AI?</span>
              </h3>
              <p className="rq-card-body mt-2">
                Schedule a strategy session and discover which solutions fit your enterprise roadmap.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <button
              onClick={() => navigate('/contact#consultation')}
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-5 text-[15px] font-medium text-white shadow-[0_6px_20px_rgba(255,107,0,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#E55D00]"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => navigate('/agents')}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-5 text-[15px] font-medium text-[#0B1633] shadow-[0_2px_12px_rgba(17,24,39,0.04)] transition-all hover:bg-[#FAFAFA]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#163F35]" />
              Explore AI Agents
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
