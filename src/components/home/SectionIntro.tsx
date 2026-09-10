'use client';

import type { ReactNode } from 'react';
import { FadeUp } from './FadeUp';

export function SectionIntro({
  label,
  headingId,
  title,
  description,
  tone = 'light',
}: {
  label: string;
  headingId: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: 'light' | 'dark';
}) {
  const isDark = tone === 'dark';

  return (
    <div className="mx-auto mt-8 text-start sm:mt-10">
      <FadeUp>
        <div className={`flex items-center gap-3 pl-0 ${isDark ? 'opacity-70' : 'opacity-50'}`}>
          <span className="h-px w-11 shrink-0 bg-[#FF7A00]" aria-hidden />
          <span
            className={`text-[14px] font-semibold uppercase tracking-[0.2em] ${
              isDark ? 'text-white/80' : 'text-[#64748B]'
            }`}
          >
            {label}
          </span>
        </div>
      </FadeUp>

      <FadeUp delay={80}>
        <h2
          id={headingId}
          className={`text-start text-4xl font-extrabold tracking-tight lg:text-4xl lg:leading-tight ${
            isDark ? 'text-white' : 'text-[#262e36]'
          }`}
        >
          {title}
        </h2>
      </FadeUp>

      {description ? (
        <FadeUp delay={160}>
          <p
            className={`mx-auto mt-1 text-start text-[20px] font-semibold leading-[30px] ${
              isDark ? 'text-[#C9D6E4]' : 'text-[#64748B]'
            }`}
          >
            {description}
          </p>
        </FadeUp>
      ) : null}
    </div>
  );
}

export const sectionShellClass = 'pb-10 pt-3 sm:pt-4 lg:pb-12';
