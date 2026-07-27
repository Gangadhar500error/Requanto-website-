'use client';

import type { ReactNode } from 'react';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Lock,
  Lightbulb,
  Shield,
  User,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { useInView } from '@/lib/hooks';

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
      <div
        className="pointer-events-none absolute h-[70%] w-[70%] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.12),transparent_70%)] blur-2xl"
        aria-hidden
      />
      <img
        src="/cta.png"
        alt="Requanto AI enterprise ecosystem with connected buildings and analytics"
        loading="lazy"
        className="cta-building-float relative z-10 h-auto w-full max-w-[380px] object-contain sm:max-w-[420px] lg:max-w-[480px] xl:max-w-[540px]"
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
  children: ReactNode;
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
      className={`group inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B00]/35 focus-visible:ring-offset-2 motion-reduce:transform-none sm:w-auto ${styles[variant]}`}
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

export function FinalCtaSection() {
  const { navigate } = useRoute();
  const { ref, inView } = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden bg-white pb-10 pt-3 sm:pt-4 lg:pb-12">
      <FinalCtaBackground />

      <div className="home-container relative z-10">
        <div className="overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-white p-6 shadow-[0_4px_20px_rgba(17,24,39,0.05)] sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[52%_48%] lg:gap-10">
            <div
              className={`flex flex-col justify-center transition-all duration-700 ${inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-100'}`}
            >
              <div className="flex items-center gap-3 opacity-50">
                <span className="h-px w-11 shrink-0 bg-[#FF7A00]" aria-hidden />
                <span className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
                  Get Started
                </span>
              </div>

              <h2 className="mt-4 text-start text-3xl font-extrabold tracking-tight text-[#262e36] md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                Your Industry Is Changing.
                <br />
                The Question Is:
                <br />
                Will Your Technology Lead the Change?
              </h2>

              <p className="mt-3 text-start text-[17px] font-semibold leading-[28px] text-[#64748B] md:text-[18px] md:leading-[30px]">
                Build AI-native operations with{' '}
                <span className="font-semibold text-[#262e36]">Requanto Technologies.</span>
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
