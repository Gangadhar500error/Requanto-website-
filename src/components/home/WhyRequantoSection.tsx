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
import { SectionIntro, sectionShellClass } from './SectionIntro';

const CAPABILITIES = [
  {
    title: 'Enterprise SaaS',
    description: 'AI-native platforms for scalable business operations.',
    icon: Boxes,
    accent: '#FF7A00',
  },
  {
    title: 'Artificial Intelligence',
    description: 'Practical AI agents that improve decisions and speed.',
    icon: Brain,
    accent: '#4EA5FF',
  },
  {
    title: 'Cybersecurity',
    description: 'GRC, risk, and security programs for enterprises.',
    icon: ShieldCheck,
    accent: '#31D67B',
  },
  {
    title: 'Workflow Automation',
    description: 'Low-code orchestration across teams and processes.',
    icon: Workflow,
    accent: '#8B5CF6',
  },
  {
    title: 'Executive Consulting',
    description: 'vCISO and vCTO guidance for strategy and delivery.',
    icon: Briefcase,
    accent: '#FF7A00',
  },
  {
    title: 'Digital Transformation',
    description: 'Modernization that aligns technology with growth.',
    icon: Sparkles,
    accent: '#4EA5FF',
  },
] as const;

const TRUST_POINTS = [
  'One Strategic Partner',
  'Enterprise Ready',
  'Secure by Design',
  'Faster Digital Transformation',
] as const;

function EnterpriseVisual() {
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[560px] flex-col justify-center">
      <div className=" relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F9F9F9] shadow-[0_8px_28px_rgba(16,42,67,0.06)]">
        <img
          src="/cta.png"
          alt="Requanto enterprise AI platform connecting operations, security, and analytics"
          loading="lazy"
          className="relative z-10 h-auto w-full object-contain"
        />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        {[
          { src: '/mysft.png', label: 'SaaS' },
          { src: '/requanto_sheild.png', label: 'Security' },
          { src: '/rquanto.png', label: 'Automation' },
        ].map((item) => (
          <div
            key={item.label}
            className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white"
          >
            <div className="relative h-16 sm:h-20">
              <img src={item.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="border-t border-[#E5E7EB] px-2 py-1.5 text-center text-[11px] font-semibold text-[#64748B]">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WhyRequantoSection() {
  return (
    <section
      className={`${sectionShellClass} border-b border-[#E5E7EB] bg-[#f9f9f9]`}
      aria-labelledby="why-requanto-heading"
    >
      <div className="home-container">
        <SectionIntro
          label="Why Requanto"
          headingId="why-requanto-heading"
          title={
            <> One Strategic Partner. Everything Enterprise Needs.
            </>
          }
          description="We combine enterprise software, artificial intelligence, cybersecurity, workflow automation, and executive consulting into one strategic partnership that helps organizations modernize, automate, and scale."
        />

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {/* LEFT — capability cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CAPABILITIES.map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeUp key={item.title} delay={i * 70}>
                  <article className="group h-full rounded-lg bg-gradient-to-r from-[#FF7A00] via-[#4EA5FF] to-[#31D67B] p-px transition-shadow duration-300 hover:shadow-[0_6px_22px_rgba(78,165,255,0.14)]">
                    <div className="flex h-full flex-col rounded-[7px] bg-white p-4 sm:p-5">
                      <div className="flex items-center gap-3">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-gray-100 transition-all duration-300 group-hover:rotate-[3deg] group-hover:bg-orange-50 motion-reduce:transform-none">
                          <Icon className="h-5 w-5" strokeWidth={1.6} style={{ color: item.accent }} />
                        </span>
                        <h3 className="min-w-0 text-base font-semibold tracking-tight text-[#262e36] sm:text-lg">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#64748B] sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </FadeUp>
              );
            })}
          </div>

          {/* RIGHT — related enterprise image */}
          <FadeUp delay={100}>
            <EnterpriseVisual />
          </FadeUp>
        </div>

        {/* Bottom trust highlights */}
        <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_POINTS.map((label, i) => (
            <FadeUp key={label} delay={i * 80}>
              <div className="flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-white px-4 py-3.5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#FFF7F0] text-[#FF7A00]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />
                </span>
                <span className="text-sm font-semibold text-[#262e36]">{label}</span>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
