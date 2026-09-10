'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Sparkles,
  X,
  Send,
  CalendarClock,
  ShieldCheck,
  Brain,
  Boxes,
  MessageSquare,
  ArrowRight,
} from 'lucide-react';
import { useRoute } from '../lib/router';

const HELP_ITEMS = [
  'Find AI Solutions',
  'Schedule a vCISO Consultation',
  'Explore Enterprise Platforms',
  'Evaluate Cybersecurity Posture',
  'Recommend Technology Strategy',
] as const;

const SUGGESTED_QUESTIONS = [
  { label: 'What platform fits my business?', to: '/products' },
  { label: 'Show AI solutions.', to: '/solutions' },
  { label: 'I need a vCTO.', to: '/services#vcto' },
  { label: 'What is my AI maturity?', to: '/assessment' },
  { label: 'Book a consultation.', to: '/contact#consultation' },
] as const;

export function FloatingAssistant() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        id="raq-fab"
        type="button"
        onClick={() => setOpen(true)}
        className="group fixed bottom-5 right-5 z-[90] flex items-center gap-2 rounded-lg border border-white/20 bg-[#102A43]/90 px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(16,42,67,0.28)] backdrop-blur-md transition-all duration-300 hover:bg-[#143452] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0092FF]/50 motion-reduce:transform-none"
        aria-label="Need Help? Open Requanto AI Assistant"
      >
        <span className="relative grid h-6 w-6 place-items-center">
          <span className="absolute inset-0 rounded-full bg-[#0092FF]/30 animate-ping" />
          <Sparkles size={18} className="relative text-[#0092FF]" />
        </span>
        <span className="hidden sm:inline">Need Help?</span>
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[110] flex items-end justify-end p-4 sm:p-6">
            <motion.div
              className="absolute inset-0 bg-[#0B1633]/35 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              className="relative w-full max-w-md"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <AssistantPanel onClose={() => setOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function AssistantPanel({ onClose }: { onClose: () => void }) {
  const { navigate } = useRoute();
  const [input, setInput] = useState('');

  const go = (to: string) => {
    onClose();
    navigate(to);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/30 bg-white/90 shadow-[0_20px_50px_rgba(16,42,67,0.22)] backdrop-blur-xl">
      <div className="relative bg-[#102A43]/95 px-5 py-4 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
              <Sparkles size={18} className="text-[#0092FF]" />
            </span>
            <div>
              <div className="text-sm font-semibold">Requanto AI Assistant</div>
              <div className="flex items-center gap-1.5 text-[11px] text-white/65">
                <span className="h-1.5 w-1.5 rounded-full bg-[#31D67B]" />
                Online · Enterprise guide
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0092FF]/50"
            aria-label="Close assistant"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="max-h-[60vh] overflow-y-auto p-4">
        <div className="flex gap-2">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#EBF5FF] text-[#0092FF]">
            <Sparkles size={14} />
          </span>
          <div className="rounded-2xl rounded-tl-sm border border-[#E5E7EB] bg-[#F9F9F9] px-3.5 py-2.5 text-sm text-[#102A43]">
            <p className="font-medium">Hello 👋</p>
            <p className="mt-1.5 text-[#64748B]">I can help you:</p>
            <ul className="mt-2 space-y-1.5">
              {HELP_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[#102A43]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0092FF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B]">
            Suggested Questions
          </div>
          <div className="grid gap-2">
            {SUGGESTED_QUESTIONS.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => go(q.to)}
                className="group flex items-center justify-between gap-3 rounded-lg border border-[#E5E7EB] bg-white/80 px-3.5 py-2.5 text-left text-sm font-medium text-[#102A43] transition-all duration-300 hover:border-[#0092FF]/45 hover:bg-[#F0F8FF] hover:text-[#0092FF]"
              >
                <span className="flex items-center gap-2.5">
                  {q.label.includes('platform') && <Boxes size={15} className="text-[#0092FF]" />}
                  {q.label.includes('AI solutions') && <Sparkles size={15} className="text-[#0092FF]" />}
                  {q.label.includes('vCTO') && <Brain size={15} className="text-[#0092FF]" />}
                  {q.label.includes('maturity') && <ShieldCheck size={15} className="text-[#0092FF]" />}
                  {q.label.includes('consultation') && <CalendarClock size={15} className="text-[#0092FF]" />}
                  {!q.label.includes('platform') &&
                    !q.label.includes('AI solutions') &&
                    !q.label.includes('vCTO') &&
                    !q.label.includes('maturity') &&
                    !q.label.includes('consultation') && (
                      <MessageSquare size={15} className="text-[#0092FF]" />
                    )}
                  {q.label}
                </span>
                <ArrowRight className="btn-arrow text-[#64748B] group-hover:text-[#0092FF]" size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-[#E5E7EB] p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim()) go('/contact#expert');
          }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about AI platforms…"
            className="flex-1 rounded-lg border border-[#E5E7EB] bg-white/80 px-4 py-2.5 text-sm text-[#102A43] placeholder:text-[#94A3B8] focus:border-[#0092FF] focus:outline-none focus:ring-2 focus:ring-[#0092FF]/20"
          />
          <button
            type="submit"
            className="grid h-10 w-10 place-items-center rounded-lg bg-[#0092FF] text-white transition-colors duration-300 hover:bg-[#0081E2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0092FF]/40"
            aria-label="Send"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
