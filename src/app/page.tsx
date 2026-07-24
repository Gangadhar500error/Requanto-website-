'use client';

import {
  HeroSection,
  PlatformTickerSection,
  TrustSection,
  WhatWeDoSection,
  InnovationLabSection,
  AgentsSection,
  FinalCtaSection,
} from '@/components/home';

export default function HomePage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#0B1633]">
      <HeroSection />
      <PlatformTickerSection />
      <TrustSection />
      <WhatWeDoSection />
      <InnovationLabSection />
      <AgentsSection />
      <FinalCtaSection />
    </div>
  );
}
