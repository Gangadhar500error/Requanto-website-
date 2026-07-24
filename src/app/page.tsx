'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Play,
  Layers3,
  Workflow,
  ShieldCheck,
  Building2,
  Factory,
  Activity,
  Banknote,
  Network,
  Sparkles,
  BarChart3,
  Users,
  ChevronRight,
  Cloud,
  User,
  Boxes,
  Target,
  Brain,
  ShoppingCart,
  Headphones,
  TrendingUp,
  Calendar,
  Lock,
  Lightbulb,
  Shield,
  Plus,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useRoute } from '@/lib/router';
import { useInView } from '@/lib/hooks';

export default function HomePage() {
  return (
    <div className="bg-white text-[#0B1633]">
      <HeroSection />
      <PlatformTickerSection />
      <WhatWeDoSection />
      <InnovationLabSection />
      <AgentsSection />
      <FinalCtaSection />
    </div>
  );
}

/* ─── HERO ─── */

const HERO_MARQUEE_PLATFORMS = [
  'Requanto Audit AI',
  'Requanto Vendor AI',
  'Requanto Finance AI',
  'Requanto Fraud AI',
  'Requanto KYC AI',
  'mySFT AI',
  'Requanto Studio',
  'Requanto Shield',
  'Requanto Command',
  'Requanto Risk AI',
] as const;

const HERO_MODULE_PILLS = [
  // { label: 'AI CRM', border: '#4EA5FF' },
  { label: 'AI for Real Estate', border: '#31D67B' },
  { label: 'AI for Healthcare', border: '#FF7A00' },
  { label: 'AI for Manufacturing', border: '#8B5CF6' },
  { label: 'AI for Financial Services', border: '#F5C542' },
  { label: 'AI for Smart Communities', border: '#4EA5FF' },
] as const;

function HeroSection() {
  const { navigate } = useRoute();

  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-[#0F2743]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 12% 8%, rgba(39,196,164,0.25), transparent 58%), radial-gradient(ellipse 80% 70% at 50% 50%, #143452 0%, #0F2743 52%, #0D2138 100%)',
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 42%, rgba(8,18,32,0.55) 100%)',
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[80vh] w-full max-w-[1320px] items-center px-5 py-10 sm:px-8 lg:px-10 lg:py-12">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[minmax(0,1.5fr)_auto_minmax(0,1fr)] lg:gap-0 xl:gap-x-2">
          {/* LEFT — same content, restyled */}
          <div className="relative min-w-0 lg:pr-10 xl:pr-14">
            

            <h1 className="mt-8 text-3xl font-extrabold leading-snug tracking-tight text-white sm:text-5xl sm:leading-snug lg:text-6xl lg:leading-tight">
              <span>Building </span>
              <span className="text-white">AI-Native</span>
              <span> Enterprises.</span>
            </h1>

            <div className="mt-6 h-px w-44 bg-gradient-to-r from-[#FF7A00] via-[#4EA5FF] to-[#31D67B]" aria-hidden />

            <p className="mt-6 max-w-[650px] text-lg leading-relaxed text-[#C9D6E4] sm:text-xl lg:text-2xl lg:leading-[1.55]">
              Requanto Technologies helps organizations modernize operations through AI-powered SaaS
              platforms, low-code workflow automation, cybersecurity consulting, and managed technology
              services.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                onClick={() => navigate('/contact#consultation')}
                className="inline-flex h-[56px] shrink-0 items-center justify-center gap-2.5 rounded-full border-2 border-[#FF7A00] bg-transparent px-7 text-[15px] font-semibold text-[#FF7A00] transition-all hover:bg-[#FF7A00] hover:text-white sm:px-8 sm:text-base"
              >
                <Play className="h-4 w-4 shrink-0 fill-current" />
                Schedule Strategy Session
              </button>
              <button
                onClick={() => navigate('/solutions')}
                className="inline-flex h-[56px] shrink-0 items-center justify-center gap-2 rounded-full border-2 border-white/25 bg-transparent px-7 text-[15px] font-semibold text-white transition-all hover:border-white/50 hover:bg-white/[0.06] sm:px-8 sm:text-base"
              >
                <Sparkles className="h-4 w-4 shrink-0 text-[#FF7A00]" />
                Explore AI Solutions
              </button>
            </div>
          </div>

          {/* VERTICAL DOTTED DIVIDER */}
          <div className="relative hidden h-full min-h-[420px] w-px self-stretch lg:block" aria-hidden>
            <div className="absolute inset-y-8 left-0 w-px border-l border-dashed border-white/20" />
          </div>

          {/* RIGHT — feature pills */}
          <div className="relative min-w-0 lg:pl-10 xl:pl-14">
            <div className="mb-7">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]">
              Enterprise AI Solutions
              </h2>
              <p className="mt-1.5 text-base font-medium text-[#C9D6E4] sm:text-lg">
              Designed for Every Industry
              </p>
              <div className="mt-3 flex gap-1.5" aria-hidden>
                <span className="h-[3px] w-8 rounded-full bg-[#4EA5FF]" />
                <span className="h-[3px] w-8 rounded-full bg-[#31D67B]" />
                <span className="h-[3px] w-8 rounded-full bg-[#FF7A00]" />
                <span className="h-[3px] w-8 rounded-full bg-[#8B5CF6]" />
                <span className="h-[3px] w-8 rounded-full bg-[#F5C542]" />
              </div>
            </div>

            <div className="flex flex-col items-start gap-2.5">
              {HERO_MODULE_PILLS.map((pill) => (
                <button
                  key={pill.label}
                  type="button"
                  onClick={() => navigate('/products')}
                  className="group inline-flex w-fit items-center gap-3 rounded-full border bg-[#102A43]/85 px-5 py-3 text-left transition-colors hover:bg-[#143452]"
                  style={{ borderColor: pill.border }}
                >
                  <span className="whitespace-nowrap text-[15px] font-semibold tracking-wide text-white sm:text-base">
                    {pill.label}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    style={{ color: pill.border }}
                    strokeWidth={2}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlatformTickerSection() {
  const items = [...HERO_MARQUEE_PLATFORMS, ...HERO_MARQUEE_PLATFORMS];

  return (
    <section className="relative w-full border-y border-white/10 bg-[#0f2d26] py-3">
      <div className="hero-checks-bg pointer-events-none absolute inset-0 opacity-15" aria-hidden />
      <div className="relative overflow-hidden">
        <div className="hero-marquee-track flex w-max items-center gap-8 whitespace-nowrap sm:gap-10">
          {items.map((name, i) => (
            <span key={`${name}-${i}`} className="inline-flex items-center gap-8 sm:gap-10">
              {i > 0 && <span className="h-3.5 w-px shrink-0 bg-white/25" aria-hidden />}
              <span className="text-sm font-medium leading-none tracking-[-0.01em] text-white/85 sm:text-[15px]">
                {name}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── WHAT WE DO ─── */

const WHAT_WE_DO_SERVICES = [
  {
    id: 'ai-enterprise-saas',
    title: 'AI Enterprise SaaS Platforms',
    category: 'Solutions',
    icon: Boxes,
    bullets: [
      'AI Real Estate Platforms',
      'Enterprise Workflow Platforms',
      'Community Operations',
      'Vendor Intelligence',
      'Procurement Automation',
      'Operational Analytics',
    ],
  },
  {
    id: 'ai-low-code',
    title: 'AI Low-Code / No-Code Platform',
    category: 'Capabilities',
    icon: Workflow,
    bullets: [
      'Drag-and-drop workflows',
      'Dynamic forms',
      'Business rules engine',
      'AI workflow automation',
      'Approval management',
      'Process orchestration',
    ],
  },
  {
    id: 'cybersecurity-grc',
    title: 'Cybersecurity & GRC',
    category: 'Services',
    icon: ShieldCheck,
    bullets: [
      'Cybersecurity Assessments',
      'Governance Risk & Compliance',
      'Security Program Development',
      'Security Architecture Reviews',
      'Third-Party Risk Management',
      'Compliance Readiness',
    ],
  },
  {
    id: 'virtual-ciso',
    title: 'Virtual CISO (vCISO)',
    category: 'Services',
    icon: User,
    bullets: [
      'Security strategy',
      'Security roadmap',
      'Board reporting',
      'Compliance programs',
      'Vendor security reviews',
      'Incident readiness',
    ],
  },
  {
    id: 'virtual-cto',
    title: 'Virtual CTO (vCTO)',
    category: 'Services',
    icon: Layers3,
    bullets: [
      'Technology strategy',
      'Product architecture',
      'Cloud transformation',
      'AI adoption roadmap',
      'Engineering governance',
      'Enterprise modernization',
    ],
  },
  {
    id: 'managed-it',
    title: 'Managed IT & Technology Consulting',
    category: 'Services',
    icon: Cloud,
    bullets: [
      'IT strategy',
      'Cloud consulting',
      'Process automation',
      'Technology assessments',
      'Application modernization',
      'Digital transformation',
    ],
  },
] as const;

function WhatWeDoSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const columns = [
    [WHAT_WE_DO_SERVICES[0], WHAT_WE_DO_SERVICES[3]],
    [WHAT_WE_DO_SERVICES[1], WHAT_WE_DO_SERVICES[4]],
    [WHAT_WE_DO_SERVICES[2], WHAT_WE_DO_SERVICES[5]],
  ] as const;

  return (
    <section className="bg-white py-8 sm:py-12 ">
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto  text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              What We Do
            </span>
          </div>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-tight">
            One Partner. Multiple <span className="text-orange-500">AI Solutions</span>.
          </h2>

          <p className="mx-auto mt-5 max-w-[900px] text-lg leading-relaxed text-slate-500 sm:text-[22px] sm:leading-[1.65]">
            We help businesses solve real operational challenges by combining enterprise software, artificial
            intelligence, cybersecurity, and strategic consulting.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-8">
              {column.map((service) => {
                const Icon = service.icon;
                const isOpen = openId === service.id;

                return (
                  <div
                    key={service.id}
                    className={`group relative rounded-lg border-2 bg-white transition-all duration-300 ${
                      isOpen
                        ? 'border-orange-500'
                        : 'border-gray-300 hover:border-orange-500'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : service.id)}
                      className="relative flex min-h-[110px] w-full items-center gap-4 px-6 py-6 pr-12 text-left"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-md transition-colors duration-300 ${
                          isOpen
                            ? 'bg-orange-50 text-orange-500'
                            : 'bg-gray-100 text-slate-800 group-hover:bg-orange-50 group-hover:text-orange-500'
                        }`}
                      >
                        <Icon className="h-6 w-6" strokeWidth={1.5} />
                      </span>

                      <span className="min-w-0 flex-1 text-lg font-semibold leading-snug text-slate-800 sm:text-xl">
                        {service.title}
                      </span>

                      <span
                        className={`absolute right-5 top-5 grid h-7 w-7 place-items-center text-slate-400 transition-all duration-300 ${
                          isOpen ? 'rotate-45 text-orange-500' : 'group-hover:text-orange-500'
                        }`}
                      >
                        <Plus className="h-6 w-6" strokeWidth={1.75} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key={`${service.id}-panel`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="mt-0 border-t border-gray-200 px-6 pb-6 pt-6">
                            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                              {service.category}
                            </div>
                            <ul className="mt-4 space-y-2.5">
                              {service.bullets.map((bullet) => (
                                <li
                                  key={bullet}
                                  className="flex items-start gap-2.5 text-base leading-snug text-slate-700 sm:text-lg"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── INNOVATION LAB ─── */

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

function InnovationLabSection() {
  const { navigate } = useRoute();
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden home-section-pad bg-white">
      <InnovationLabBackground />

      <div className="container-rq relative z-10">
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

/* ─── AI SOLUTIONS MARKETPLACE ─── */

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

function AgentsSection() {
  const { navigate } = useRoute();
  const { ref, inView } = useInView();
  const [activeAgent, setActiveAgent] = useState(0);

  return (
    <section ref={ref} className="relative overflow-hidden border-b border-[#E5E7EB] home-section-pad bg-white">
      <MarketplaceBackground />

      <div className="container-rq relative z-10">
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

/* ─── FINAL CTA ─── */

function FinalCtaBackground() {
  const particles = [
    { left: '6%', top: '12%', delay: '0s' },
    { left: '88%', top: '18%', delay: '2.4s' },
    { left: '12%', top: '78%', delay: '1.1s' },
    { left: '94%', top: '72%', delay: '3.8s' },
    { left: '48%', top: '8%', delay: '1.8s' },
  ];

  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-white" />
      <div className="dot-bg pointer-events-none absolute inset-0 opacity-[0.18]" />
      <div className="hero-mesh pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_30%,rgba(22,63,53,0.04),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_85%_70%,rgba(255,107,0,0.05),transparent_55%)]" />
      {particles.map((p, i) => (
        <span
          key={i}
          className="cta-particle-drift pointer-events-none absolute h-1 w-1 rounded-full bg-[#FF6B00]/45"
          style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          aria-hidden
        />
      ))}
      <svg className="pointer-events-none absolute left-[5%] top-[15%] h-40 w-56 opacity-25" viewBox="0 0 220 140" fill="none" aria-hidden>
        <path d="M0 100 C60 40 140 30 220 70" stroke="#FF6B00" strokeWidth="1" strokeOpacity="0.4" />
        <path d="M0 115 C80 65 150 55 220 90" stroke="#FF6B00" strokeWidth="0.7" strokeOpacity="0.25" strokeDasharray="4 6" />
      </svg>
      <svg className="pointer-events-none absolute bottom-[10%] right-[4%] h-40 w-56 opacity-25" viewBox="0 0 220 140" fill="none" aria-hidden>
        <path d="M220 100 C160 40 80 30 0 70" stroke="#FF6B00" strokeWidth="1" strokeOpacity="0.4" />
        <path d="M220 115 C140 65 70 55 0 90" stroke="#FF6B00" strokeWidth="0.7" strokeOpacity="0.25" strokeDasharray="4 6" />
      </svg>
    </>
  );
}

function FinalCtaIllustration() {
  return (
    <div className="relative flex h-full min-h-[280px] w-full items-center justify-center sm:min-h-[320px] lg:min-h-[380px]">
      <img
        src="/cta.png"
        alt="Requanto AI enterprise ecosystem with connected buildings and analytics"
        className="cta-building-float h-auto w-full max-w-[380px] object-contain sm:max-w-[420px] lg:max-w-[480px] xl:max-w-[540px]"
      />
    </div>
  );
}

function FinalCtaButton({
  variant,
  icon: Icon,
  children,
  onClick,
}: {
  variant: 'primary' | 'secondary' | 'outline';
  icon: typeof Calendar;
  children: React.ReactNode;
  onClick: () => void;
}) {
  const styles = {
    primary:
      'border-[#163F35] bg-[#163F35] text-white shadow-[0_8px_24px_rgba(22,63,53,0.22)] hover:shadow-[0_16px_40px_rgba(22,63,53,0.32)] hover:bg-[#1E5A4A]',
    secondary:
      'border-[#E5E7EB] bg-white text-[#111827] shadow-[0_2px_12px_rgba(17,24,39,0.04)] hover:shadow-[0_12px_28px_rgba(17,24,39,0.08)] hover:bg-[#FAFAFA]',
    outline:
      'border-[#E5E7EB] bg-white text-[#111827] shadow-[0_2px_12px_rgba(17,24,39,0.04)] hover:shadow-[0_12px_28px_rgba(17,24,39,0.08)] hover:bg-[#FAFAFA]',
  } as const;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-1 sm:w-auto ${styles[variant]}`}
    >
      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
      <span>{children}</span>
      <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

const FINAL_CTA_TRUST = [
  { label: 'Enterprise Ready', icon: Shield },
  { label: 'Secure & Compliant', icon: Lock },
  { label: 'Proven Outcomes', icon: BarChart3 },
] as const;

function FinalCtaSection() {
  const { navigate } = useRoute();
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden pb-14 md:pb-16 bg-white">
      <FinalCtaBackground />

      <div className="container-rq relative z-10">
        <div className="overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-[0_4px_20px_rgba(17,24,39,0.05)] sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[52%_48%] lg:gap-10">
            <div
              className={`flex flex-col justify-center transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-100'}`}
            >
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 shadow-sm">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
                <span className="rq-section-badge">Final CTA</span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1633] md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                Your Industry Is Changing.
                <br />
                The Question Is:
                <br />
                <span className="text-[#FF6B00]">Will Your Technology Lead the Change?</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#52627D] md:text-[17px] md:leading-[1.7]">
                Build AI-native operations with{' '}
                <span className="font-semibold text-[#111827]">Requanto Technologies.</span>
              </p>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <FinalCtaButton variant="primary" icon={Calendar} onClick={() => navigate('/contact#consultation')}>
                  Book a Consultation
                </FinalCtaButton>
                <FinalCtaButton variant="secondary" icon={User} onClick={() => navigate('/contact')}>
                  Talk to an Expert
                </FinalCtaButton>
                <FinalCtaButton variant="outline" icon={Lightbulb} onClick={() => navigate('/solutions')}>
                  Explore AI Solutions
                </FinalCtaButton>
              </div>

              <div
                className={`mt-8 flex flex-col gap-4 border-t border-[#E5E7EB] pt-6 transition-all duration-700 sm:flex-row sm:items-center sm:gap-0 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-70'}`}
                style={{ transitionDelay: inView ? '300ms' : '0ms' }}
              >
                {FINAL_CTA_TRUST.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex flex-1 items-center sm:justify-start lg:justify-center">
                      {i > 0 && (
                        <div className="mx-4 hidden h-6 w-px shrink-0 bg-[#E5E7EB] sm:block" aria-hidden />
                      )}
                      <div className="flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#6B7280]" strokeWidth={1.75} />
                        <span className="text-xs font-medium text-[#6B7280] sm:text-[13px]">{item.label}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className={`flex h-full w-full items-center justify-center transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-100'}`}
              style={{ transitionDelay: inView ? '150ms' : '0ms' }}
            >
              <FinalCtaIllustration />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
