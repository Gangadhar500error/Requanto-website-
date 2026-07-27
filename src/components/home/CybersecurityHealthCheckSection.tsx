'use client';

import {
  ArrowRight,
  Check,
  Clock3,
  FileText,
  Fingerprint,
  Network,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { FadeUp } from './FadeUp';
import { SectionIntro, sectionShellClass } from './SectionIntro';

const CHECKLIST = [
  { label: 'MFA Coverage', icon: Fingerprint, accent: '#FF7A00' },
  { label: 'Asset Inventory', icon: Network, accent: '#4EA5FF' },
  { label: 'Incident Response', icon: ShieldAlert, accent: '#31D67B' },
  { label: 'Vendor Security', icon: Users, accent: '#8B5CF6' },
  { label: 'Compliance Readiness', icon: FileText, accent: '#4EA5FF' },
  { label: 'Access Controls', icon: ShieldCheck, accent: '#FF7A00' },
] as const;

const RESULTS = [
  { value: 'PDF', label: 'Security Report' },
  { value: '82+', label: 'Security Score' },
  { value: 'Top', label: 'Priority Risks' },
  { value: 'Clear', label: 'Next Actions' },
] as const;

export function CybersecurityHealthCheckSection() {
  const { navigate } = useRoute();

  return (
    <section
      className={`${sectionShellClass} border-b border-white/10 bg-[#052c58]`}
      aria-labelledby="cyber-check-heading"
    >
      <div className="home-container">
        <SectionIntro
          label="Free Security Check"
          headingId="cyber-check-heading"
          title="Know Your Cybersecurity Posture"
          description="Identify gaps before attackers do with a fast, practical security health check."
          tone="dark"
        />

        <FadeUp>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#C9D6E4]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <FileText className="h-4 w-4 text-[#FF7A00]" />
              Instant Report
            </span>
            <span className="h-3.5 w-px bg-white/20" aria-hidden />
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock3 className="h-4 w-4 text-[#4EA5FF]" />
              5 Minutes
            </span>
            <span className="h-3.5 w-px bg-white/20" aria-hidden />
            <span className="inline-flex items-center gap-1.5 font-medium">
              <ShieldCheck className="h-4 w-4 text-[#31D67B]" />
              Sample Score 82
            </span>
          </div>
        </FadeUp>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CHECKLIST.map((item, i) => {
            const Icon = item.icon;
            return (
              <FadeUp key={item.label} delay={i * 50}>
                <div className="group flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.05] px-4 py-4 transition-colors duration-300 hover:border-[#FF7A00]/50 hover:bg-white/[0.09]">
                  <span
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/10"
                    style={{ color: item.accent }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0 flex-1 text-[15px] font-semibold text-white">{item.label}</span>
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#31D67B]/15 text-[#31D67B]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                </div>
              </FadeUp>
            );
          })}
        </div>

        <FadeUp delay={280}>
          <div className="mt-8 border-t border-white/12 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55">You Receive</p>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {RESULTS.map((item) => (
                  <div key={item.label}>
                    <div className="text-2xl font-extrabold tracking-tight text-white sm:text-[28px]">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-[#C9D6E4]">{item.label}</div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => navigate('/cyber-check')}
                className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FF7A00] px-5 text-[15px] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#E56E00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40 motion-reduce:transform-none"
              >
                Run Security Assessment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
