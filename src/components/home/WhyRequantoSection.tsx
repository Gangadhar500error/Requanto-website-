'use client';

import {
  Boxes,
  Brain,
  ShieldCheck,
  Workflow,
  Briefcase,
  Sparkles,
  Check,
} from 'lucide-react';
import { FadeUp } from './FadeUp';

const CAPABILITIES = [
  {
    title: 'Enterprise SaaS',
    description: 'AI-native platforms built for scalable operations.',
    icon: Boxes,
  },
  {
    title: 'Artificial Intelligence',
    description: 'Agents and intelligence that drive real outcomes.',
    icon: Brain,
  },
  {
    title: 'Cybersecurity',
    description: 'GRC, risk, and security programs for enterprises.',
    icon: ShieldCheck,
  },
  {
    title: 'Workflow Automation',
    description: 'Low-code orchestration across business processes.',
    icon: Workflow,
  },
  {
    title: 'Executive Consulting',
    description: 'vCISO and vCTO guidance for strategy and delivery.',
    icon: Briefcase,
  },
  {
    title: 'Digital Transformation',
    description: 'Modernization that aligns technology with growth.',
    icon: Sparkles,
  },
] as const;

const TRUST_POINTS = [
  'One Strategic Partner',
  'Enterprise Ready',
  'Secure by Design',
  'Faster Digital Transformation',
] as const;

function EnterpriseIllustration() {
  return (
    <div className="why-illustration-float relative mx-auto w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_8px_30px_rgba(16,42,67,0.06)]">
      <svg viewBox="0 0 520 520" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="why-navy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#102A43" />
            <stop offset="100%" stopColor="#1A3D5C" />
          </linearGradient>
          <linearGradient id="why-orange" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FF7A00" />
            <stop offset="100%" stopColor="#FF9A40" />
          </linearGradient>
          <linearGradient id="why-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4EA5FF" />
            <stop offset="100%" stopColor="#2B7FD4" />
          </linearGradient>
          <linearGradient id="why-green" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#31D67B" />
            <stop offset="100%" stopColor="#1FA85C" />
          </linearGradient>
          <filter id="why-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#102A43" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* Soft ambient */}
        <circle cx="260" cy="250" r="170" fill="#F8FAFC" />
        <circle cx="260" cy="250" r="120" fill="#FFF7F0" opacity="0.45" />

        {/* Central AI platform */}
        <g filter="url(#why-soft)">
          <rect x="190" y="200" width="140" height="110" rx="16" fill="url(#why-navy)" />
          <rect x="206" y="218" width="56" height="8" rx="3" fill="#4EA5FF" opacity="0.9" />
          <rect x="206" y="236" width="40" height="6" rx="2" fill="white" opacity="0.25" />
          <rect x="206" y="250" width="70" height="6" rx="2" fill="white" opacity="0.18" />
          <circle cx="300" cy="248" r="22" fill="none" stroke="#FF7A00" strokeWidth="5" opacity="0.35" />
          <circle
            cx="300"
            cy="248"
            r="22"
            fill="none"
            stroke="#FF7A00"
            strokeWidth="5"
            strokeDasharray="90 50"
            strokeLinecap="round"
          />
        </g>

        {/* Cloud */}
        <g filter="url(#why-soft)">
          <ellipse cx="130" cy="150" rx="54" ry="24" fill="#EEF5FF" />
          <ellipse cx="130" cy="148" rx="40" ry="16" fill="url(#why-blue)" opacity="0.35" />
          <circle cx="130" cy="148" r="9" fill="#4EA5FF" />
        </g>

        {/* Security shield */}
        <g filter="url(#why-soft)">
          <path
            d="M390 130 L430 144 L430 188 C430 214 410 230 390 240 C370 230 350 214 350 188 L350 144 Z"
            fill="url(#why-green)"
          />
          <path d="M378 186 L388 196 L408 170" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* Connected systems nodes */}
        <g>
          <circle cx="120" cy="280" r="18" fill="white" stroke="#E5E7EB" strokeWidth="2" />
          <circle cx="120" cy="280" r="7" fill="#FF7A00" />
          <circle cx="400" cy="290" r="18" fill="white" stroke="#E5E7EB" strokeWidth="2" />
          <circle cx="400" cy="290" r="7" fill="#4EA5FF" />
          <circle cx="260" cy="360" r="18" fill="white" stroke="#E5E7EB" strokeWidth="2" />
          <circle cx="260" cy="360" r="7" fill="#31D67B" />

          <path d="M138 275 C170 250 190 240 200 230" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M320 240 C350 250 370 265 382 280" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M260 310 C260 330 260 340 260 342" fill="none" stroke="#D1D5DB" strokeWidth="1.5" strokeDasharray="4 4" />
        </g>

        {/* Data / ops bars */}
        <g filter="url(#why-soft)">
          <rect x="175" y="400" width="170" height="54" rx="12" fill="white" stroke="#E5E7EB" />
          <rect x="192" y="422" width="14" height="18" rx="2" fill="#4EA5FF" opacity="0.75" />
          <rect x="214" y="414" width="14" height="26" rx="2" fill="#FF7A00" opacity="0.85" />
          <rect x="236" y="418" width="14" height="22" rx="2" fill="#31D67B" opacity="0.8" />
          <rect x="258" y="408" width="14" height="32" rx="2" fill="#102A43" opacity="0.85" />
          <rect x="280" y="416" width="14" height="24" rx="2" fill="#8B5CF6" opacity="0.75" />
          <rect x="310" y="418" width="20" height="6" rx="2" fill="#E5E7EB" />
          <rect x="310" y="430" width="14" height="6" rx="2" fill="#E5E7EB" />
        </g>
      </svg>
    </div>
  );
}

export function WhyRequantoSection() {
  return (
    <section className="home-section-pad border-b border-[#E5E7EB] bg-white" aria-labelledby="why-requanto-heading">
      <div className="home-container">
        <FadeUp className="mx-auto max-w-[900px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Why Requanto
            </span>
          </div>

          <h2
            id="why-requanto-heading"
            className="mt-5 text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:leading-tight"
          >
            One <span className="text-[#FF7A00]">Strategic Partner</span>.
            <br />
            Everything Enterprise Needs.
          </h2>

          <p className="mx-auto mt-5 max-w-[820px] text-lg leading-relaxed text-[#64748B] sm:text-[22px] sm:leading-[1.65]">
            We combine enterprise software, artificial intelligence, cybersecurity, workflow automation, and
            executive consulting into one strategic partnership that helps organizations modernize, automate, and
            scale.
          </p>
        </FadeUp>

        <div className="mt-12 grid items-center gap-8 lg:mt-14 lg:grid-cols-2 lg:gap-10 xl:gap-12">
          {/* LEFT — capability grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CAPABILITIES.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeUp key={item.title} delay={i * 80}>
                  <article className="group flex h-full min-h-[148px] flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-[#FF7A00] hover:bg-[#FFFBF7] hover:shadow-[0_10px_28px_rgba(16,42,67,0.08)] motion-reduce:transform-none">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#F1F5F9] text-[#102A43] transition-all duration-300 group-hover:rotate-[5deg] group-hover:bg-[#FFF7F0] group-hover:text-[#FF7A00] motion-reduce:transform-none">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-4 text-base font-semibold tracking-tight text-[#102A43] sm:text-[17px]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">{item.description}</p>
                  </article>
                </FadeUp>
              );
            })}
          </div>

          {/* RIGHT — illustration */}
          <FadeUp delay={120}>
            <EnterpriseIllustration />
          </FadeUp>
        </div>

        {/* Bottom trust highlights */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {TRUST_POINTS.map((label, i) => (
            <FadeUp key={label} delay={i * 100}>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#E5E7EB] bg-white px-4 py-3.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#FFF7F0] text-[#FF7A00]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                </span>
                <span className="text-sm font-semibold text-[#102A43]">{label}</span>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
