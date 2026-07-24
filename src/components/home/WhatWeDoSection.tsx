'use client';

import { useState } from 'react';
import { Boxes, Workflow, ShieldCheck, User, Layers3, Cloud, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/lib/hooks';
import { FadeUp } from './FadeUp';

const WHAT_WE_DO_SERVICES = [
  {
    id: 'ai-enterprise-saas',
    title: 'AI Enterprise SaaS Platforms',
    category: 'Solutions',
    icon: Boxes,
    bullets: [
      'AI Real Estate Platforms',
      'Enterprise Workflow Platforms',
      'Community Operations',
      'Vendor Intelligence',
      'Procurement Automation',
      'Operational Analytics',
    ],
  },
  {
    id: 'ai-low-code',
    title: 'AI Low-Code / No-Code Platform',
    category: 'Capabilities',
    icon: Workflow,
    bullets: [
      'Drag-and-drop workflows',
      'Dynamic forms',
      'Business rules engine',
      'AI workflow automation',
      'Approval management',
      'Process orchestration',
    ],
  },
  {
    id: 'cybersecurity-grc',
    title: 'Cybersecurity & GRC',
    category: 'Services',
    icon: ShieldCheck,
    bullets: [
      'Cybersecurity Assessments',
      'Governance Risk & Compliance',
      'Security Program Development',
      'Security Architecture Reviews',
      'Third-Party Risk Management',
      'Compliance Readiness',
    ],
  },
  {
    id: 'virtual-ciso',
    title: 'Virtual CISO (vCISO)',
    category: 'Services',
    icon: User,
    bullets: [
      'Security strategy',
      'Security roadmap',
      'Board reporting',
      'Compliance programs',
      'Vendor security reviews',
      'Incident readiness',
    ],
  },
  {
    id: 'virtual-cto',
    title: 'Virtual CTO (vCTO)',
    category: 'Services',
    icon: Layers3,
    bullets: [
      'Technology strategy',
      'Product architecture',
      'Cloud transformation',
      'AI adoption roadmap',
      'Engineering governance',
      'Enterprise modernization',
    ],
  },
  {
    id: 'managed-it',
    title: 'Managed IT & Technology Consulting',
    category: 'Services',
    icon: Cloud,
    bullets: [
      'IT strategy',
      'Cloud consulting',
      'Process automation',
      'Technology assessments',
      'Application modernization',
      'Digital transformation',
    ],
  },
] as const;

export function WhatWeDoSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduced = usePrefersReducedMotion();

  const columns = [
    [WHAT_WE_DO_SERVICES[0], WHAT_WE_DO_SERVICES[3]],
    [WHAT_WE_DO_SERVICES[1], WHAT_WE_DO_SERVICES[4]],
    [WHAT_WE_DO_SERVICES[2], WHAT_WE_DO_SERVICES[5]],
  ] as const;

  return (
    <section className="home-section-pad bg-[#f9f9f9]" aria-labelledby="what-we-do-heading">
      <div className="home-container">
        <FadeUp className="mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
              What We Do
            </span>
          </div>

          <h2
            id="what-we-do-heading"
            className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-5xl lg:leading-tight"
          >
            One Partner. Multiple <span className="text-orange-500">AI Solutions</span>.
          </h2>

          <p className="mx-auto mt-5 max-w-[900px] text-lg leading-relaxed text-slate-500 lg:text-[22px] sm:leading-[1.65]">
            We help businesses solve real operational challenges by combining enterprise software, artificial
            intelligence, cybersecurity, and strategic consulting.
          </p>
        </FadeUp>

        <div className="mt-14 grid w-full min-w-0 grid-cols-1 gap-8 lg:grid-cols-3">
          {columns.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-8">
              {column.map((service, rowIndex) => {
                const Icon = service.icon;
                const isOpen = openId === service.id;
                const panelId = `${service.id}-panel`;

                return (
                  <FadeUp key={service.id} delay={(columnIndex + rowIndex) * 80}>
                    <div
                      className={`group relative rounded-lg bg-gradient-to-r from-[#FF7A00] via-[#4EA5FF] to-[#31D67B] p-px transition-shadow duration-300 ${
                        isOpen
                          ? 'shadow-[0_8px_28px_rgba(78,165,255,0.16)]'
                          : 'hover:shadow-[0_6px_22px_rgba(78,165,255,0.14)]'
                      }`}
                    >
                      <div className="overflow-hidden rounded-[7px] bg-[#f9f9f9]">
                        <button
                          type="button"
                          onClick={() => setOpenId(isOpen ? null : service.id)}
                          className="relative flex min-h-[118px] w-full items-center gap-4 px-6 py-6 pr-12 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00]/40 focus-visible:ring-inset"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                        >
                          <span
                            className={`grid h-12 w-12 shrink-0 place-items-center rounded-md transition-all duration-300 motion-reduce:transform-none ${
                              isOpen
                                ? 'bg-orange-50 text-orange-500'
                                : 'bg-gray-100 text-slate-800 group-hover:rotate-[3deg] group-hover:bg-orange-50 group-hover:text-orange-500'
                            }`}
                          >
                            <Icon className="h-7 w-7" strokeWidth={1.5} />
                          </span>

                          <span className="min-w-0 flex-1 text-lg font-semibold leading-snug tracking-tight text-slate-800 sm:text-xl">
                            {service.title}
                          </span>

                          <span
                            className={`absolute right-5 top-5 grid h-7 w-7 place-items-center text-slate-400 transition-all duration-300 ${
                              isOpen ? 'rotate-45 text-orange-500' : 'group-hover:text-orange-500'
                            }`}
                            aria-hidden
                          >
                            <Plus className="h-6 w-6" strokeWidth={1.75} />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              key={`${service.id}-panel`}
                              initial={reduced ? false : { height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={reduced ? undefined : { height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: 'easeInOut' }}
                              className="overflow-hidden"
                              role="region"
                              aria-label={service.title}
                            >
                              <div className="border-t border-gray-200 px-6 pb-6 pt-6">
                                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                                  {service.category}
                                </div>
                                <ul className="mt-4 space-y-2.5">
                                  {service.bullets.map((bullet) => (
                                    <li
                                      key={bullet}
                                      className="flex items-start gap-2.5 text-base leading-snug text-slate-700 sm:text-lg"
                                    >
                                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500" />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </FadeUp>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
