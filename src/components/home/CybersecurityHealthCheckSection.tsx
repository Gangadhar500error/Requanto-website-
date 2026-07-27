'use client';

import { ArrowRight, Check, FileText, ShieldAlert } from 'lucide-react';
import { useRoute } from '@/lib/router';
import { FadeUp } from './FadeUp';

const CHECKLIST = [
  'MFA',
  'Asset Inventory',
  'Incident Response',
  'Vendor Security',
  'Compliance Readiness',
] as const;

const REPORT_ITEMS = ['PDF Report', 'Security Score', 'Recommendations', 'Priority Risks'] as const;

function SecurityIllustration() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-white via-[#F4FBF7] to-[#EEF4FF] p-5 sm:p-6">
      <svg viewBox="0 0 480 360" className="h-auto w-full" aria-hidden>
        <rect x="48" y="40" width="384" height="250" rx="16" fill="#102A43" />
        <path
          d="M240 88 L278 102 L278 148 C278 178 258 198 240 208 C222 198 202 178 202 148 L202 102 Z"
          fill="#31D67B"
          opacity="0.9"
        />
        <path d="M228 148 L238 158 L256 134" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />

        <rect x="70" y="230" width="100" height="40" rx="8" fill="#143452" />
        <rect x="84" y="244" width="50" height="6" rx="2" fill="#4EA5FF" />
        <rect x="84" y="256" width="70" height="6" rx="2" fill="white" opacity="0.25" />

        <rect x="190" y="230" width="100" height="40" rx="8" fill="#143452" />
        <rect x="204" y="244" width="40" height="6" rx="2" fill="#FF7A00" />
        <rect x="204" y="256" width="65" height="6" rx="2" fill="white" opacity="0.25" />

        <rect x="310" y="230" width="100" height="40" rx="8" fill="#143452" />
        <rect x="324" y="244" width="45" height="6" rx="2" fill="#31D67B" />
        <rect x="324" y="256" width="60" height="6" rx="2" fill="white" opacity="0.25" />

        <circle cx="360" cy="120" r="28" fill="none" stroke="#4EA5FF" strokeWidth="6" opacity="0.3" />
        <circle
          cx="360"
          cy="120"
          r="28"
          fill="none"
          stroke="#FF7A00"
          strokeWidth="6"
          strokeDasharray="110 70"
          strokeLinecap="round"
        />
        <text x="360" y="125" textAnchor="middle" fill="white" fontSize="13" fontWeight="700">
          82
        </text>
      </svg>
    </div>
  );
}

export function CybersecurityHealthCheckSection() {
  const { navigate } = useRoute();

  return (
    <section className="home-section-pad border-b border-[#E5E7EB] bg-white" aria-labelledby="cyber-check-heading">
      <div className="home-container">
        <FadeUp className="mx-auto max-w-[900px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Free Security Check
            </span>
          </div>

          <h2
            id="cyber-check-heading"
            className="mt-5 text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:leading-tight"
          >
            Know Your Cybersecurity Posture
          </h2>

          <p className="mx-auto mt-5 max-w-[820px] text-lg leading-relaxed text-[#64748B] sm:text-[22px] sm:leading-[1.65]">
            Identify gaps before attackers do.
          </p>
        </FadeUp>

        <div className="mt-12 grid items-start gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          <FadeUp>
            <SecurityIllustration />
          </FadeUp>

          <div className="flex flex-col gap-4">
            <FadeUp delay={80}>
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-[#FF7A00]" />
                  <h3 className="text-lg font-bold tracking-tight text-[#102A43]">Checklist</h3>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {CHECKLIST.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-[#F9F9F9] px-3 py-2.5 text-sm font-medium text-[#102A43]"
                    >
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-[#FFF7F0] text-[#FF7A00]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>

            <FadeUp delay={160}>
              <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9F9F9] p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-[#4EA5FF]" />
                  <h3 className="text-lg font-bold tracking-tight text-[#102A43]">Result Card</h3>
                </div>
                <ul className="mt-4 grid grid-cols-2 gap-2.5">
                  {REPORT_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-2.5 text-sm font-medium text-[#102A43]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => navigate('/cyber-check')}
                  className="group mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#FF7A00] px-5 text-[15px] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#E56E00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40 motion-reduce:transform-none sm:w-auto"
                >
                  Run Security Assessment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
