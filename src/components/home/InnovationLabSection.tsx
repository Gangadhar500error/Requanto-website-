'use client';

import {
  ArrowRight,
  Sparkles,
  Target,
  BarChart3,
  ShieldCheck,
  Building2,
  Activity,
  Factory,
  Banknote,
  Network,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { useInView } from '@/lib/hooks';

const INNOVATION_VALUE_BLOCKS = [
  {
    icon: Target,
    title: 'Real Business Problems',
    text: 'We solve operational challenges first.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Solutions',
    text: 'Practical enterprise automation.',
  },
  {
    icon: BarChart3,
    title: 'Measurable Outcomes',
    text: 'Delivering ROI through AI.',
  },
  {
    icon: ShieldCheck,
    title: 'Enterprise Ready',
    text: 'Secure, scalable and compliant.',
  },
] as const;

const INNOVATION_INDUSTRIES = [
  {
    id: 'realestate',
    title: 'AI for Real Estate',
    icon: Building2,
    image: '/real-state.png',
    banner: 'from-[#163F35] via-[#1a4a3e] to-[#214635]',
    problems: ['Slow sales cycles', 'Manual vendor management'],
    solutions: ['Lead prediction', 'Vendor intelligence', 'Service automation'],
    to: '/innovation-lab#realestate',
  },
  {
    id: 'healthcare',
    title: 'AI for Healthcare',
    icon: Activity,
    image: '/hospital.png',
    banner: 'from-[#0f2d3d] via-[#163F35] to-[#1a4a3e]',
    problems: ['Administrative burden', 'Compliance complexity'],
    solutions: ['Document intelligence', 'Workflow automation', 'Compliance monitoring'],
    to: '/innovation-lab#healthcare',
  },
  {
    id: 'manufacturing',
    title: 'AI for Manufacturing',
    icon: Factory,
    image: '/manufraturing.png',
    banner: 'from-[#1a3a32] via-[#163F35] to-[#0d2420]',
    problems: ['Procurement delays', 'Vendor inefficiencies'],
    solutions: ['Predictive procurement', 'Supplier intelligence', 'Operational analytics'],
    to: '/innovation-lab#manufacturing',
  },
  {
    id: 'financial',
    title: 'AI for Financial Services',
    icon: Banknote,
    image: '/frelance.png',
    banner: 'from-[#111827] via-[#163F35] to-[#214635]',
    problems: ['Regulatory complexity', 'Operational risk'],
    solutions: ['Risk intelligence', 'Audit automation', 'Compliance workflows'],
    to: '/innovation-lab#financial',
  },
  {
    id: 'smart',
    title: 'AI for Smart Communities',
    icon: Network,
    image: '/ai-smartcommunity.png',
    banner: 'from-[#163528] via-[#163F35] to-[#1f6b52]',
    problems: ['Resident complaints', 'Manual service management'],
    solutions: ['Resident Copilot', 'Visitor intelligence', 'Maintenance automation'],
    to: '/innovation-lab#smart',
  },
] as const;

const INNOVATION_CARD_ACCENTS = [
  { problems: 'text-[#163F35]', problemDot: 'bg-[#163F35]', cta: 'text-[#163F35] hover:text-[#1E5A4A]' },
  { problems: 'text-[#1A6B8A]', problemDot: 'bg-[#1A6B8A]', cta: 'text-[#1A6B8A] hover:text-[#155A73]' },
  { problems: 'text-[#FF6B00]', problemDot: 'bg-[#FF6B00]', cta: 'text-[#FF6B00] hover:text-[#E55D00]' },
  { problems: 'text-[#5B4BB7]', problemDot: 'bg-[#5B4BB7]', cta: 'text-[#5B4BB7] hover:text-[#4A3D9A]' },
  { problems: 'text-[#2D7A5E]', problemDot: 'bg-[#2D7A5E]', cta: 'text-[#2D7A5E] hover:text-[#236349]' },
] as const;

function InnovationLabBackground() {
  const particles = [
    { left: '6%', top: '14%', delay: '0s' },
    { left: '94%', top: '18%', delay: '1.5s' },
    { left: '12%', top: '78%', delay: '2.8s' },
    { left: '88%', top: '72%', delay: '0.6s' },
  ];

  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-white" />
      <div className="dot-bg pointer-events-none absolute inset-0 opacity-[0.35]" />
      <div className="hero-mesh pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(22,63,53,0.04),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_35%_at_90%_90%,rgba(255,107,0,0.04),transparent_60%)]" />
      {particles.map((p, i) => (
        <span
          key={i}
          className={`what-we-do-particle pointer-events-none absolute h-1 w-1 rounded-full ${i % 2 === 0 ? 'bg-[#163F35]/40' : 'bg-[#FF6B00]/35'}`}
          style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          aria-hidden
        />
      ))}
      <svg className="pointer-events-none absolute left-0 top-16 h-40 w-56 opacity-35" viewBox="0 0 200 120" fill="none" aria-hidden>
        <path d="M0 90 C50 50 90 30 140 45 C170 55 190 70 200 85" stroke="#163F35" strokeWidth="1.5" strokeOpacity="0.25" />
      </svg>
      <svg className="pointer-events-none absolute right-0 top-20 h-40 w-56 opacity-35" viewBox="0 0 200 120" fill="none" aria-hidden>
        <path d="M200 90 C150 50 110 30 60 45 C30 55 10 70 0 85" stroke="#FF6B00" strokeWidth="1.5" strokeOpacity="0.25" />
      </svg>
    </>
  );
}

function InnovationValueBar() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
      {INNOVATION_VALUE_BLOCKS.map((block, i) => {
        const Icon = block.icon;
        return (
          <div key={block.title} className="relative flex items-start gap-4 px-5 py-7 sm:px-6 md:py-8">
            {i > 0 && (
              <span
                className="absolute left-0 top-1/2 hidden h-14 w-px -translate-y-1/2 bg-[#E7ECF3] sm:block"
                aria-hidden
              />
            )}
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#E7ECF3] bg-[#FAFBFC] text-[#163F35] shadow-sm">
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
            </div>
            <div>
              <div className="rq-card-title">{block.title}</div>
              <p className="rq-card-body mt-1.5">{block.text}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function InnovationIndustryCard({
  title,
  icon: _icon,
  image,
  banner,
  problems,
  solutions,
  to,
  onNavigate,
  delay,
  inView,
  accent,
}: {
  title: string;
  icon: typeof Building2;
  image?: string;
  banner: string;
  problems: readonly string[];
  solutions: readonly string[];
  to: string;
  onNavigate: (to: string) => void;
  delay: number;
  inView: boolean;
  accent: (typeof INNOVATION_CARD_ACCENTS)[number];
}) {
  return (
    <article
      className={`group flex h-[400px] flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_2px_14px_rgba(17,24,39,0.05)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_10px_24px_rgba(17,24,39,0.08)] sm:h-[420px] ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
      style={{ transitionDelay: inView ? `${delay}ms` : '0ms' }}
    >
      <div
        className={`relative h-[118px] shrink-0 overflow-hidden rounded-t-2xl border-b border-[#E7ECF3] bg-gradient-to-br ${banner}`}
      >
        {image ? (
          <img
            src={image}
            alt=""
            className="innovation-card-zoom absolute inset-0 h-full w-full rounded-t-2xl object-cover"
          />
        ) : (
          <div className="innovation-card-zoom absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:32px_32px]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/60 via-[#111827]/15 to-transparent" />
      </div>

      <div className="flex min-h-0 flex-1 flex-col px-4 pb-3 pt-4 sm:px-5 sm:pb-4 sm:pt-4">
        <h3 className="rq-card-title shrink-0">{title}</h3>

        <div className="mt-2.5 min-h-0 flex-1 space-y-2.5 overflow-hidden sm:mt-3 sm:space-y-3">
          <div>
            <span className={`rq-card-label ${accent.problems}`}>Problems</span>
            <ul className="mt-1 space-y-1">
              {problems.map((item) => (
                <li key={item} className="rq-card-body flex items-start gap-2 text-[#0B1633]">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.problemDot}`} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="rq-card-label text-[#163F35]">AI Solutions</span>
            <ul className="mt-1 space-y-1">
              {solutions.map((item) => (
                <li key={item} className="rq-card-body flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#163F35]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-2 shrink-0 border-t border-[#E7ECF3] pt-2.5">
          <button
            type="button"
            onClick={() => onNavigate(to)}
            className={`inline-flex w-full items-center gap-2 text-[15px] font-medium transition-colors sm:text-base ${accent.cta}`}
          >
            Learn More
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function InnovationLabSection() {
  const { navigate } = useRoute();
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden home-section-pad bg-white">
      <InnovationLabBackground />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-7 lg:px-10">
        <div
          className={`mx-auto max-w-[850px] text-center transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 shadow-sm">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
            <span className="rq-section-badge">
              AI INNOVATION LAB
            </span>
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1633] md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            Solving Real Business Problems with <span className="text-[#FF6B00]">AI</span>
          </h2>
          {/* <p className="mt-4 text-base leading-relaxed text-[#52627D] md:text-[17px] md:leading-[1.7]">
            Instead of selling AI, we solve measurable business problems with intelligent enterprise solutions
            built for real-world operations.
          </p> */}
        </div>

        <div
          className={`section-block-gap transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
          style={{ transitionDelay: inView ? '80ms' : '0ms' }}
        >
          <InnovationValueBar />
        </div>

        <div className="section-block-gap grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {INNOVATION_INDUSTRIES.map((industry, i) => (
            <InnovationIndustryCard
              key={industry.id}
              {...industry}
              accent={INNOVATION_CARD_ACCENTS[i]}
              onNavigate={navigate}
              delay={160 + i * 90}
              inView={inView}
            />
          ))}
        </div>

        <div
          className={`section-block-gap-sm transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
          style={{ transitionDelay: inView ? '520ms' : '0ms' }}
        >
          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_2px_14px_rgba(17,24,39,0.05)] sm:p-5 lg:flex-row lg:items-center">
            <div className="flex max-w-lg items-start gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-[#163F35]/20 bg-[#F0F7F4] text-[#163F35]">
                <Sparkles className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="rq-card-title">
                  Every Industry.
                  <br />
                  Every Business Challenge.
                </h3>
                <p className="rq-card-body mt-2">
                  One AI foundation delivering measurable business outcomes across every industry.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('/solutions')}
              className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-5 text-[15px] font-medium text-white shadow-[0_6px_20px_rgba(255,107,0,0.24)] transition-all hover:-translate-y-0.5 hover:bg-[#E55D00] sm:text-base"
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
