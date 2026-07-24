'use client';

import {
  ArrowRight,
  Building2,
  Activity,
  Factory,
  Banknote,
  Network,
} from 'lucide-react';
import { useRoute } from '@/lib/router';

const INNOVATION_INDUSTRIES = [
  {
    id: 'realestate',
    title: 'AI for Real Estate',
    icon: Building2,
    image: '/real-state.png',
    problems: [
      'Slow sales cycles',
      'Manual vendor management',
      'Poor operational visibility',
    ],
    solutions: [
      'Lead prediction',
      'Vendor intelligence',
      'Service automation',
      'Resident AI assistant',
    ],
    to: '/innovation-lab#realestate',
  },
  {
    id: 'healthcare',
    title: 'AI for Healthcare',
    icon: Activity,
    image: '/hospital.png',
    problems: ['Administrative burden', 'Compliance complexity'],
    solutions: ['Document intelligence', 'Workflow automation', 'Compliance monitoring'],
    to: '/innovation-lab#healthcare',
  },
  {
    id: 'manufacturing',
    title: 'AI for Manufacturing',
    icon: Factory,
    image: '/manufraturing.png',
    problems: ['Procurement delays', 'Vendor inefficiencies'],
    solutions: ['Predictive procurement', 'Supplier intelligence', 'Operational analytics'],
    to: '/innovation-lab#manufacturing',
  },
  {
    id: 'financial',
    title: 'AI for Financial Services',
    icon: Banknote,
    image: '/frelance.png',
    problems: ['Regulatory complexity', 'Operational risk'],
    solutions: ['Risk intelligence', 'Audit automation', 'Compliance workflows'],
    to: '/innovation-lab#financial',
  },
  {
    id: 'smart',
    title: 'AI for Smart Communities',
    icon: Network,
    image: '/ai-smartcommunity.png',
    problems: ['Resident complaints', 'Manual service management'],
    solutions: ['Resident copilot', 'Visitor intelligence', 'AI maintenance operations'],
    to: '/innovation-lab#smart',
  },
] as const;

function InnovationIndustryCard({
  title,
  icon: Icon,
  image,
  problems,
  solutions,
  to,
  onNavigate,
}: {
  title: string;
  icon: typeof Building2;
  image?: string;
  problems: readonly string[];
  solutions: readonly string[];
  to: string;
  onNavigate: (to: string) => void;
}) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border-2 border-gray-300 bg-white transition-all duration-300 hover:border-orange-500">
      <div className="relative h-[120px] shrink-0 overflow-hidden border-b border-gray-200 bg-slate-100">
        {image ? (
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
        <span className="absolute bottom-3 left-3 grid h-9 w-9 place-items-center rounded-md bg-white text-slate-800">
          <Icon className="h-5 w-5" strokeWidth={1.6} />
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 py-4 sm:px-5">
        <h3 className="text-base font-semibold leading-snug text-slate-800 sm:text-lg">{title}</h3>

        <div className="mt-3 space-y-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Problems</div>
            <ul className="mt-1.5 space-y-1.5">
              {problems.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-snug text-slate-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">AI Solutions</div>
            <ul className="mt-1.5 space-y-1.5">
              {solutions.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-snug text-slate-700">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-800" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-auto border-t border-gray-200 pt-3">
          <button
            type="button"
            onClick={() => onNavigate(to)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 transition-colors hover:text-orange-600"
          >
            Learn More
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function InnovationLabSection() {
  const { navigate } = useRoute();

  return (
    <section className="bg-white py-8 sm:py-12">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-7 lg:px-10">
        <div className="mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              AI Innovation Lab
            </span>
          </div>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-tight">
            Solving Real Business Problems with <span className="text-orange-500">AI</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[900px] text-lg leading-relaxed text-slate-500 sm:text-[22px] sm:leading-[1.65]">
            Instead of selling AI, show business outcomes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
          {INNOVATION_INDUSTRIES.map((industry) => (
            <InnovationIndustryCard key={industry.id} {...industry} onNavigate={navigate} />
          ))}
        </div>
      </div>
    </section>
  );
}
