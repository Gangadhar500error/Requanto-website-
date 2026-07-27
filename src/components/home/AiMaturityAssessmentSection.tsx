'use client';

import { ArrowRight, Check, Clock3, FileText } from 'lucide-react';
import { useRoute } from '@/lib/router';
import { FadeUp } from './FadeUp';
import { SectionIntro, sectionShellClass } from './SectionIntro';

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

function AssessmentVisual() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-[0_4px_20px_rgba(16,42,67,0.06)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F8FAFC] sm:aspect-[5/4]">
        <img
          src="/requantocomand.png"
          alt="AI command center illustrating maturity analytics and insights"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain object-center p-3 sm:p-4"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102A43]/80 via-[#102A43]/35 to-transparent" />

        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">
              Maturity Preview
            </p>
            <p className="mt-1 text-lg font-bold text-white sm:text-xl">Enterprise AI Readiness</p>
          </div>
          <div className="rounded-xl border border-white/25 bg-white px-4 py-3 text-center shadow-[0_8px_20px_rgba(0,0,0,0.16)]">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#64748B]">Score</div>
            <div className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#102A43]">78</div>
            <div className="text-[12px] font-medium text-[#FF7A00]">Growing</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AiMaturityAssessmentSection() {
  const { navigate } = useRoute();

  return (
    <section
      className={`${sectionShellClass} border-b border-[#E5E7EB] bg-[#f9f9f9]`}
      aria-labelledby="ai-assessment-heading"
    >
      <div className="home-container">
        <SectionIntro
          label="Free Assessment"
          headingId="ai-assessment-heading"
          title="How AI Ready Is Your Organization?"
          description="Evaluate your organization's AI maturity and receive personalized recommendations in just a few minutes."
        />

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <FadeUp>
            <AssessmentVisual />
          </FadeUp>

          <FadeUp delay={100}>
            <div className="flex h-full flex-col rounded-xl bg-gradient-to-r from-[#FF7A00] via-[#4EA5FF] to-[#31D67B] p-px">
              <div className="flex h-full flex-col rounded-[11px] bg-white p-5 sm:p-6">
                <h3 className="text-lg font-bold tracking-tight text-[#262e36]">What You&apos;ll Assess</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                  Core areas covered in the free assessment.
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {QUESTIONS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-lg border border-[#E5E7EB] bg-[#F9F9F9] px-3 py-2.5 text-sm font-medium text-[#262e36]"
                    >
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#FFF7F0] text-[#FF7A00]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-3 text-sm text-[#64748B]">
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-medium">
                    <FileText className="h-4 w-4 text-[#FF7A00]" />
                    10 Questions
                  </span>
                  <span className="h-4 w-px bg-[#E5E7EB]" aria-hidden />
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-medium">
                    <Clock3 className="h-4 w-4 text-[#4EA5FF]" />
                    3 Minutes
                  </span>
                </div>

                <div className="mt-5 border-t border-[#E5E7EB] pt-5">
                  <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#64748B]">
                    You Receive
                  </div>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {RESULTS.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[#262e36]">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-col gap-2.5 pt-6 sm:flex-row">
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
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[15px] font-semibold text-[#262e36] transition-all duration-300 hover:border-[#FF7A00]/40 hover:bg-[#FFF7F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/30"
                  >
                    View Sample Report
                  </button>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
