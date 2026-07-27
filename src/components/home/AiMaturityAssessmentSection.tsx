'use client';

import { ArrowRight, Check, Clock3, FileText } from 'lucide-react';
import { useRoute } from '@/lib/router';
import { FadeUp } from './FadeUp';

const QUESTIONS = [
  'AI Strategy',
  'Data Readiness',
  'Process Automation',
  'Security',
  'Cloud Adoption',
  'Executive Alignment',
] as const;

const RESULTS = [
  'AI Maturity Score',
  'Cybersecurity Score',
  'Digital Transformation Score',
  'Personalized Recommendations',
] as const;

function AssessmentIllustration() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-white via-[#F8FBFF] to-[#FFF7F0] p-5 sm:p-6">
      <svg viewBox="0 0 480 360" className="h-auto w-full" aria-hidden>
        <rect x="40" y="36" width="400" height="260" rx="16" fill="#102A43" />
        <rect x="56" y="56" width="120" height="14" rx="4" fill="#4EA5FF" opacity="0.9" />
        <rect x="56" y="82" width="80" height="8" rx="3" fill="white" opacity="0.25" />

        <rect x="56" y="110" width="168" height="90" rx="10" fill="#143452" />
        <rect x="70" y="168" width="18" height="18" rx="3" fill="#FF7A00" />
        <rect x="96" y="152" width="18" height="34" rx="3" fill="#4EA5FF" />
        <rect x="122" y="140" width="18" height="46" rx="3" fill="#31D67B" />
        <rect x="148" y="158" width="18" height="28" rx="3" fill="#8B5CF6" />

        <rect x="240" y="110" width="180" height="90" rx="10" fill="#143452" />
        <circle cx="330" cy="155" r="34" fill="none" stroke="#4EA5FF" strokeWidth="8" opacity="0.35" />
        <circle
          cx="330"
          cy="155"
          r="34"
          fill="none"
          stroke="#FF7A00"
          strokeWidth="8"
          strokeDasharray="140 80"
          strokeLinecap="round"
        />
        <text x="330" y="160" textAnchor="middle" fill="white" fontSize="16" fontWeight="700">
          78
        </text>

        <rect x="56" y="218" width="364" height="54" rx="10" fill="#143452" />
        <rect x="72" y="234" width="140" height="8" rx="3" fill="white" opacity="0.25" />
        <rect x="72" y="250" width="220" height="8" rx="3" fill="#31D67B" opacity="0.7" />
        <rect x="320" y="232" width="80" height="24" rx="8" fill="#FF7A00" />
      </svg>
    </div>
  );
}

export function AiMaturityAssessmentSection() {
  const { navigate } = useRoute();

  return (
    <section
      className="home-section-pad border-b border-[#E5E7EB]"
      style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #F7FAFF 48%, #FFF9F4 100%)' }}
      aria-labelledby="ai-assessment-heading"
    >
      <div className="home-container">
        <FadeUp className="mx-auto max-w-[900px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#64748B]">
              Free Assessment
            </span>
          </div>

          <h2
            id="ai-assessment-heading"
            className="mt-5 text-4xl font-extrabold tracking-tight text-[#102A43] sm:text-5xl lg:leading-tight"
          >
            How AI Ready Is Your Organization?
          </h2>

          <p className="mx-auto mt-5 max-w-[820px] text-lg leading-relaxed text-[#64748B] sm:text-[22px] sm:leading-[1.65]">
            Evaluate your organization&apos;s AI maturity and receive personalized recommendations in just a few
            minutes.
          </p>
        </FadeUp>

        <div className="mt-12 grid items-start gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          <FadeUp>
            <AssessmentIllustration />
          </FadeUp>

          <FadeUp delay={100}>
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_2px_14px_rgba(16,42,67,0.04)] sm:p-6">
              <h3 className="text-lg font-bold tracking-tight text-[#102A43]">Question Preview</h3>
              <p className="mt-1.5 text-sm text-[#64748B]">Sample areas covered in the assessment.</p>

              <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {QUESTIONS.map((item) => (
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

              <div className="mt-5 flex flex-wrap gap-3 text-sm text-[#64748B]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5">
                  <FileText className="h-3.5 w-3.5 text-[#FF7A00]" />
                  10 Questions
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5">
                  <Clock3 className="h-3.5 w-3.5 text-[#4EA5FF]" />
                  3 Minutes
                </span>
              </div>

              <div className="mt-5 border-t border-[#E5E7EB] pt-5">
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">Results</div>
                <ul className="mt-3 space-y-2">
                  {RESULTS.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[#102A43]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF7A00]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate('/assessment')}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#FF7A00] px-5 text-[15px] font-semibold text-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#E56E00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40 motion-reduce:transform-none"
                >
                  Start Free Assessment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/assessment')}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[15px] font-semibold text-[#102A43] transition-all duration-300 hover:scale-[1.02] hover:border-[#FF7A00]/40 hover:bg-[#FFF7F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/30 motion-reduce:transform-none"
                >
                  View Sample Report
                </button>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
