'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { useReveal } from '@/lib/hooks';
import { VALUES, LEADERSHIP } from '@/data/content';
import { Target, Eye, Globe2, Heart, Lightbulb, Cpu, Network, CheckCircle2, ArrowRight, Play, Sparkles } from 'lucide-react';
import { useRoute } from '@/lib/router';

const WHY = [
  { icon: Network, title: 'One connected ecosystem', desc: 'Platforms, automation, security and advisory — sharing one AI backbone.' },
  { icon: Cpu, title: 'AI-native by design', desc: 'Every solution is built with intelligence at the core, never bolted on.' },
  { icon: Target, title: 'Outcome-driven engagements', desc: 'We measure success in cycle time, risk reduction and revenue.' },
  { icon: Globe2, title: 'Global delivery', desc: 'Follow-the-sun delivery with senior leadership embedded locally.' },
];

export default function AboutPage() {
  const { navigate } = useRoute();
  return (
    <>
      <AboutHero />

      <section className="section border-b border-[#E5E7EB]">
        <div className="container-rq grid gap-6 md:grid-cols-2">
          <MissionVision
            icon={Target}
            tag="Mission"
            text="Empowering enterprises with intelligent software, AI automation, and cybersecurity expertise."
          />
          <MissionVision
            icon={Eye}
            tag="Vision"
            text="To build the next generation of AI-native enterprise platforms that transform how organizations operate, secure, and scale."
          />
        </div>
      </section>

      <section className="section border-b border-[#E5E7EB] bg-section">
        <div className="container-rq">
          <SectionHeading
            align="left"
            eyebrow="Why Requanto"
            title={<>A strategic partner, <span className="gradient-text">powered by AI.</span></>}
            description="Never a software development shop — always a transformation partner."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w, i) => {
              const { ref, visible } = useReveal();
              const Icon = w.icon;
              return (
                <div key={w.title} ref={ref} className={`reveal reveal-delay-${i + 1} ${visible ? 'is-visible' : ''}`}>
                  <div className="h-full rounded-2xl border border-[#DCEAE3] bg-white p-6 shadow-[0_2px_12px_rgba(17,24,39,0.06)]">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#163F35] text-[#FF6B00]">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#0B1633]">{w.title}</h3>
                    <p className="mt-2 text-sm text-[#52627D]">{w.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section border-b border-[#E5E7EB]">
        <div className="container-rq">
          <SectionHeading
            align="left"
            eyebrow="Our Values"
            title={<>Principles that <span className="gradient-text">guide every engagement.</span></>}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => {
              const { ref, visible } = useReveal();
              const Icon = v.icon;
              return (
                <div key={v.title} ref={ref} className={`reveal reveal-delay-${i + 1} ${visible ? 'is-visible' : ''}`}>
                  <div className="h-full rounded-2xl border border-[#F1E1D4] bg-white p-6 shadow-[0_2px_12px_rgba(17,24,39,0.06)]">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-[#163F35]/20 bg-[#EEF6F2] text-[#163F35]">
                      <Icon size={20} />
                    </span>
                    <h3 className="mt-4 text-base font-bold text-[#0B1633]">{v.title}</h3>
                    <p className="mt-2 text-sm text-[#52627D]">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section border-b border-[#E5E7EB] bg-section">
        <div className="container-rq">
          <SectionHeading
            align="left"
            eyebrow="Leadership"
            title={<>Senior leadership <span className="gradient-text">in every engagement.</span></>}
            description="A leadership bench with enterprise, security and AI engineering depth."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP.map((p, i) => {
              const { ref, visible } = useReveal();
              const initials = p.name.split(' ').map((n) => n[0]).join('');
              return (
                <div key={p.name} ref={ref} className={`reveal reveal-delay-${(i % 3) + 1} ${visible ? 'is-visible' : ''}`}>
                  <div className="flex items-start gap-4 rounded-2xl border border-[#DCEAE3] bg-white p-5 shadow-[0_2px_12px_rgba(17,24,39,0.06)]">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-[#163F35] text-lg font-bold text-[#FF6B00]">
                      {initials}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0B1633]">{p.name}</h3>
                      <div className="text-sm font-medium text-[#163F35]">{p.role}</div>
                      <div className="mt-1 text-xs text-[#64748B]">{p.focus}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section border-b border-[#E5E7EB]">
        <div className="container-rq">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Heart, title: 'Culture', desc: 'Senior practitioners, ownership and curiosity — built for transformation.' },
              { icon: Lightbulb, title: 'Innovation', desc: 'A lab translating industry problems into production AI.' },
              { icon: Globe2, title: 'Global Delivery', desc: 'Follow-the-sun, locally embedded leadership model.' },
              { icon: Network, title: 'Connected Platforms', desc: 'Ten platforms sharing one intelligence layer.' },
            ].map((c, i) => {
              const { ref, visible } = useReveal();
              const Icon = c.icon;
              return (
                <div key={c.title} ref={ref} className={`reveal reveal-delay-${i + 1} ${visible ? 'is-visible' : ''}`}>
                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_2px_12px_rgba(17,24,39,0.05)]">
                    <Icon size={20} className="text-[#163F35]" />
                    <h3 className="mt-3 text-base font-bold text-[#0B1633]">{c.title}</h3>
                    <p className="mt-1 text-sm text-[#52627D]">{c.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="legal">
        <div className="container-rq">
          <div className="relative overflow-hidden rounded-3xl bg-ink-950 px-6 py-12 text-white sm:px-12 sm:py-16">
            <div className="absolute inset-0 dot-bg opacity-[0.07]" />
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative max-w-2xl text-left">
              <h2 className="text-display-lg text-balance">
                Become an <span className="gradient-text-accent">AI-native enterprise.</span>
              </h2>
              <p className="mt-4 text-ink-300">Partner with Requanto — platforms, automation, security and advisory under one roof.</p>
              <div className="mt-7 flex flex-wrap justify-start gap-3">
                <button onClick={() => navigate('/contact#consultation')} className="btn-accent">
                  Get started <ArrowRight size={15} />
                </button>
                <button onClick={() => navigate('/assessment')} className="btn-outline border-white/20 bg-white/5 text-white hover:bg-white/10">
                  Assess your AI readiness
                </button>
              </div>
              <div id="privacy" className="mt-10 grid gap-2 border-t border-white/10 pt-6 text-left text-xs text-ink-400 sm:grid-cols-3 scroll-mt-24">
                <div id="terms" className="scroll-mt-24">
                  <div className="font-semibold text-ink-200">Legal</div>
                  <p className="mt-1">Requanto Technologies operates globally with industry-standard data and engagement terms.</p>
                </div>
                <div>
                  <div className="font-semibold text-ink-200">Privacy</div>
                  <p className="mt-1">Enterprise-grade privacy and responsible AI principles across every engagement.</p>
                </div>
                <div>
                  <div className="font-semibold text-ink-200">Terms</div>
                  <p className="mt-1">Transparent engagement, governance and service-level terms.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutHero() {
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
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-white/85">About Requanto</span>
          </div>
          <h1 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
            An Enterprise AI <span className="text-[#FF6B00]">Transformation Company.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Requanto helps organizations modernize operations through AI-powered platforms, workflow automation,
            cybersecurity, executive advisory and intelligent business solutions.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <button
              onClick={() => navigate('/contact#consultation')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#FF6B00] px-5 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(255,107,0,0.28)] transition-all hover:bg-[#E55D00] sm:px-6 sm:text-base"
            >
              <Play className="h-4 w-4 shrink-0 fill-white" />
              Schedule Strategy Session
            </button>
            <button
              onClick={() => navigate('/assessment')}
              className="inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 text-[15px] font-medium text-white transition-all hover:bg-white/20 sm:px-6 sm:text-base"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-white" />
              Assess AI Readiness
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function MissionVision({ icon: Icon, tag, text }: { icon: any; tag: string; text: string }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
      <div className="h-full rounded-2xl border border-[#DCEAE3] bg-white p-8 shadow-[0_2px_12px_rgba(17,24,39,0.06)]">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#163F35] text-[#FF6B00]">
            <Icon size={22} />
          </span>
          <span className="rounded-full bg-[#EEF6F2] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#163F35]">{tag}</span>
        </div>
        <p className="mt-5 text-xl font-semibold leading-relaxed text-[#0B1633] text-balance">{text}</p>
      </div>
    </div>
  );
}

void CheckCircle2;
