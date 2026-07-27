'use client';

import type { ReactNode } from 'react';
import { FadeUp } from './FadeUp';

export function SectionIntro({
  label,
  headingId,
  title,
  description,
}: {
  label: string;
  headingId: string;
  title: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="mx-auto mt-8 text-start sm:mt-10">
      <FadeUp>
        <div className="flex items-center gap-3 pl-0 opacity-50">
          <span className="h-px w-11 shrink-0 bg-[#FF7A00]" aria-hidden />
          <span className="text-[20px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
            {label}
          </span>
        </div>
      </FadeUp>

      <FadeUp delay={80}>
        <h2
          id={headingId}
          className="text-start text-4xl font-extrabold tracking-tight text-[#262e36] sm:text-5xl lg:leading-tight"
        >
          {title}
        </h2>
      </FadeUp>

      {description ? (
        <FadeUp delay={160}>
          <p className="mx-auto mt-3 text-start text-[25px] font-semibold leading-[38px] text-[#64748B]">
            {description}
          </p>
        </FadeUp>
      ) : null}
    </div>
  );
}

export const sectionShellClass = 'pb-10 pt-3 sm:pt-4 lg:pb-12';
