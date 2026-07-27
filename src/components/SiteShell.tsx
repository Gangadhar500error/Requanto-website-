'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingAssistant } from '@/components/FloatingAssistant';
import { ScrollToTopButton } from '@/components/ScrollToTopButton';
import { stopNavLoading, useNavLoading } from '@/lib/router';

function HashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, '');
      if (!id) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      let tries = 0;
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (tries < 8) {
          tries += 1;
          setTimeout(tryScroll, 90);
        }
      };
      setTimeout(tryScroll, 120);
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);
    return () => window.removeEventListener('hashchange', scrollToHash);
  }, [pathname]);

  return null;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const loading = useNavLoading();

  useEffect(() => {
    stopNavLoading();
  }, [pathname]);

  return (
    <>
      {loading && (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-[120]">
          <div className="h-1 w-full bg-[#FF6B00]/20">
            <div className="nav-loader-bar h-full w-1/3 bg-[#FF6B00]" />
          </div>
        </div>
      )}
      <Header />
      <main>{children}</main>
      <HashScroller />
      <Footer />
      <ScrollToTopButton />
      <FloatingAssistant />
    </>
  );
}
