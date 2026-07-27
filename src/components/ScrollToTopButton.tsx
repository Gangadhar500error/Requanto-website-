'use client';

import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="btn-primary fixed bottom-24 right-5 z-[85] h-11 w-11 px-0 shadow-[0_10px_24px_rgba(0,0,0,0.2)]"
      aria-label="Scroll to top"
    >
      <ChevronUp className="h-5 w-5" aria-hidden />
    </button>
  );
}
