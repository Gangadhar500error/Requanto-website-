'use client';

import { useState } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/lib/hooks';
import { CASE_STUDIES } from '@/data/content';
import { ArrowRight, FileText, Video, BookOpen, Newspaper, Play, Download, TrendingUp, Sparkles } from 'lucide-react';
import { useRoute } from '@/lib/router';

const TABS = [
  { id: 'blog', label: 'Blogs & Guides', icon: BookOpen },
  { id: 'cases', label: 'Case Studies', icon: FileText },
  { id: 'whitepapers', label: 'Whitepapers', icon: Newspaper },
  { id: 'reports', label: 'Industry Reports', icon: TrendingUp },
  { id: 'videos', label: 'Videos', icon: Video },
  { id: 'webinars', label: 'Webinars', icon: Play },
  { id: 'research', label: 'Research', icon: Sparkles },
];

const RESOURCES = [
  { type: 'Blog', category: 'AI Strategy', title: 'The AI-Native Enterprise Playbook', excerpt: 'How leading organizations rewire operations around AI — not bolt it on.', read: '8 min', icon: BookOpen },
  { type: 'Guide', category: 'Automation', title: 'Low-Code Workflow Automation for Enterprises', excerpt: 'A practical guide to orchestrating processes without engineering debt.', read: '12 min', icon: BookOpen },
  { type: 'Whitepaper', category: 'Cybersecurity', title: 'The Virtual CISO Reference Architecture', excerpt: 'Building a modern, board-ready security operating model.', read: '20 min', icon: Newspaper },
  { type: 'Report', category: 'Finance', title: 'AI in Financial Services: 2026 Outlook', excerpt: 'Trends in risk, AML, KYC and audit automation across banking.', read: '15 min', icon: TrendingUp },
  { type: 'Video', category: 'Platform', title: 'Inside the Requanto Platform Ecosystem', excerpt: 'A walkthrough of the connected AI platform architecture.', read: '6 min', icon: Play },
  { type: 'Webinar', category: 'AI Readiness', title: 'From Pilot to Production AI', excerpt: 'On-demand webinar on scaling AI with governance.', read: '45 min', icon: Video },
];

export default function ResourcesPage() {
  const [tab, setTab] = useState('blog');
  const { navigate } = useRoute();
  return (
    <>
      <ResourcesHero />

      <section className="section border-b border-[#E5E7EB]">
        <div className="container-rq">
          <div className="flex flex-wrap justify-start gap-2" id="blog">
            {TABS.map((t) => (
              <button
                key={t.id}
                id={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all scroll-mt-24 ${
                  tab === t.id
                    ? 'bg-[#163F35] text-white shadow-[0_2px_10px_rgba(22,63,53,0.18)]'
                    : 'border border-[#E5E7EB] bg-white text-[#52627D]'
                }`}
              >
                <t.icon size={14} /> {t.label}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCES.map((r, i) => (
              <ResourceCard key={r.title} resource={r} index={i} onAction={() => navigate('/contact#expert')} />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-b border-[#E5E7EB] bg-section" id="cases">
        <div className="container-rq">
          <SectionHeading
            align="left"
            eyebrow="Case Studies"
            title={<>Outcomes across <span className="gradient-text">six industries.</span></>}
            description="Real transformation results from real Requanto engagements."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CASE_STUDIES.map((c, i) => (
              <CaseStudyCard key={c.title} cs={c} index={i} onAction={() => navigate('/contact#consultation')} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ResourcesHero() {
  const { navigate } = useRoute();
  const { ref, visible } = useReveal();
  return (
    <section className="relative overflow-hidden bg-[#1C3F30]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_50%_at_15%_15%,#ffffff14,#0000_60%)]" />
      <div className="container-rq relative z-10 pt-8 pb-12 md:pt-10 md:pb-14 lg:pt-12">
        <div
          ref={ref}
          className={`mx-auto max-w-3xl text-center transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B00]" />
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/85">Resources</span>
          </div>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            Insights, Playbooks and <span className="text-[#FF6B00]">Field Research.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Blogs, guides, whitepapers, industry reports, videos, webinars, case studies and research grounded
            in real enterprise transformation.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <button
              onClick={() => navigate('/contact#expert')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FF6B00] px-5 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(255,107,0,0.28)] transition-all hover:bg-[#E55D00] sm:px-6 sm:text-base"
            >
              <Play className="h-4 w-4 shrink-0 fill-white" />
              Talk to an Expert
            </button>
            <button
              onClick={() => navigate('/resources#cases')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-[15px] font-medium text-white transition-all hover:bg-white/20 sm:px-6 sm:text-base"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-white" />
              Explore Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ResourceCard({ resource, index, onAction }: { resource: typeof RESOURCES[number]; index: number; onAction: () => void }) {
  const { ref, visible } = useReveal();
  const Icon = resource.icon;
  const borderCls = index % 2 === 0 ? 'border-[#DCEAE3]' : 'border-[#F1E1D4]';
  return (
    <div ref={ref} className={`reveal reveal-delay-${(index % 3) + 1} ${visible ? 'is-visible' : ''}`}>
      <button
        onClick={onAction}
        className={`flex h-full w-full flex-col items-start rounded-2xl border bg-white p-5 text-left shadow-[0_2px_12px_rgba(17,24,39,0.06)] ${borderCls}`}
      >
        <div className="flex w-full items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#163F35]/20 bg-[#EEF6F2] text-[#163F35]">
            <Icon size={20} />
          </span>
          <span className="rounded-full bg-[#EEF6F2] px-2.5 py-1 text-[10px] font-semibold text-[#163F35]">{resource.type}</span>
        </div>
        <div className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-[#163F35]">{resource.category}</div>
        <h3 className="mt-1 text-base font-bold leading-snug text-[#0B1633]">{resource.title}</h3>
        <p className="mt-2 text-sm text-[#52627D]">{resource.excerpt}</p>
        <div className="mt-5 flex w-full items-center justify-between">
          <span className="text-xs text-[#64748B]">{resource.read} read</span>
          <span className="flex items-center gap-1 text-xs font-semibold text-[#163F35]">
            {resource.type === 'Video' || resource.type === 'Webinar' ? <Play size={12} /> : <Download size={12} />}
            {resource.type === 'Video' || resource.type === 'Webinar' ? 'Watch' : 'Read'}
          </span>
        </div>
      </button>
    </div>
  );
}

function CaseStudyCard({ cs, index, onAction }: { cs: typeof CASE_STUDIES[number]; index: number; onAction: () => void }) {
  const { ref, visible } = useReveal();
  const Icon = cs.icon;
  const borderCls = index % 2 === 0 ? 'border-[#DCEAE3]' : 'border-[#F1E1D4]';
  return (
    <div ref={ref} className={`reveal reveal-delay-${(index % 3) + 1} ${visible ? 'is-visible' : ''}`}>
      <button
        onClick={onAction}
        className={`flex h-full w-full flex-col items-start rounded-2xl border bg-white p-5 text-left shadow-[0_2px_12px_rgba(17,24,39,0.06)] ${borderCls}`}
      >
        <div className="flex w-full items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#163F35] text-[#FF6B00]">
            <Icon size={20} />
          </span>
          <span className="rounded-full bg-[#EEF6F2] px-2.5 py-1 text-[10px] font-semibold text-[#163F35]">{cs.industry}</span>
        </div>
        <h3 className="mt-4 text-base font-bold leading-snug text-[#0B1633]">{cs.title}</h3>
        <p className="mt-2 text-sm text-[#52627D]">{cs.outcome}</p>
        <div className="mt-4 grid w-full grid-cols-3 gap-2 border-t border-[#E7ECF3] pt-4">
          {cs.metrics.map((m) => (
            <div key={m.label} className="text-left">
              <div className="text-base font-bold gradient-text">{m.value}</div>
              <div className="mt-0.5 text-[10px] text-[#64748B]">{m.label}</div>
            </div>
          ))}
        </div>
        <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-[#163F35]">
          Read case study <ArrowRight size={14} />
        </span>
      </button>
    </div>
  );
}
