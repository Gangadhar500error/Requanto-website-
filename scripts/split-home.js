const fs = require('fs');
const path = require('path');

const src = fs.readFileSync('src/app/page.tsx', 'utf8');
const lines = src.split(/\r?\n/);

function findLine(re, from = 0) {
  for (let i = from; i < lines.length; i++) {
    if (re.test(lines[i])) return i;
  }
  throw new Error('Not found: ' + re);
}

function slice(startIdx, endIdxExclusive) {
  return lines.slice(startIdx, endIdxExclusive).join('\n');
}

const heroPills = findLine(/^const HERO_MODULE_PILLS/);
const tickerFn = findLine(/^function PlatformTickerSection/);
const whatConst = findLine(/^const WHAT_WE_DO_SERVICES/);
const innovConst = findLine(/^const INNOVATION_VALUE_BLOCKS/);
const marketConst = findLine(/^const MARKETPLACE_AGENTS/);
const finalBg = findLine(/^function FinalCtaBackground/);

let end = lines.length;
while (end > 0 && lines[end - 1].trim() === '') end--;

const outDir = 'src/components/home';
fs.mkdirSync(outDir, { recursive: true });

const hero = `'use client';

import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { useRoute } from '@/lib/router';

${slice(heroPills, tickerFn).replace(/^function HeroSection/, 'export function HeroSection')}
`;

const ticker = `'use client';

const HERO_MARQUEE_PLATFORMS = [
  'Requanto Audit AI',
  'Requanto Vendor AI',
  'Requanto Finance AI',
  'Requanto Fraud AI',
  'Requanto KYC AI',
  'mySFT AI',
  'Requanto Studio',
  'Requanto Shield',
  'Requanto Command',
  'Requanto Risk AI',
] as const;

${slice(tickerFn, whatConst - 2).replace(/^function PlatformTickerSection/, 'export function PlatformTickerSection')}
`;

const whatWeDo = `'use client';

import { useState } from 'react';
import { Boxes, Workflow, ShieldCheck, User, Layers3, Cloud, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

${slice(whatConst, innovConst - 2).replace(/^function WhatWeDoSection/, 'export function WhatWeDoSection')}
`;

const innovation = `'use client';

import {
  ArrowRight,
  Sparkles,
  Target,
  BarChart3,
  ShieldCheck,
  Building2,
  Activity,
  Factory,
  Banknote,
  Network,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { useInView } from '@/lib/hooks';

${slice(innovConst, marketConst - 2).replace(/^function InnovationLabSection/, 'export function InnovationLabSection')}
`;

const agents = `'use client';

import { useState } from 'react';
import {
  ArrowRight,
  Layers3,
  Sparkles,
  ShieldCheck,
  Users,
  ChevronRight,
  User,
  Brain,
  ShoppingCart,
  Headphones,
  TrendingUp,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { useInView } from '@/lib/hooks';

${slice(marketConst, finalBg - 2).replace(/^function AgentsSection/, 'export function AgentsSection')}
`;

const finalCta = `'use client';

import type { ReactNode } from 'react';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  Lock,
  Lightbulb,
  Shield,
  User,
} from 'lucide-react';
import { useRoute } from '@/lib/router';
import { useInView } from '@/lib/hooks';

${slice(finalBg, end)
  .replace(/^function FinalCtaSection/, 'export function FinalCtaSection')
  .replace('children: React.ReactNode;', 'children: ReactNode;')}
`;

const index = `export { HeroSection } from './HeroSection';
export { PlatformTickerSection } from './PlatformTickerSection';
export { WhatWeDoSection } from './WhatWeDoSection';
export { InnovationLabSection } from './InnovationLabSection';
export { AgentsSection } from './AgentsSection';
export { FinalCtaSection } from './FinalCtaSection';
`;

const page = `'use client';

import {
  HeroSection,
  PlatformTickerSection,
  WhatWeDoSection,
  InnovationLabSection,
  AgentsSection,
  FinalCtaSection,
} from '@/components/home';

export default function HomePage() {
  return (
    <div className="bg-white text-[#0B1633]">
      <HeroSection />
      <PlatformTickerSection />
      <WhatWeDoSection />
      <InnovationLabSection />
      <AgentsSection />
      <FinalCtaSection />
    </div>
  );
}
`;

fs.writeFileSync(path.join(outDir, 'HeroSection.tsx'), hero.trimEnd() + '\n');
fs.writeFileSync(path.join(outDir, 'PlatformTickerSection.tsx'), ticker.trimEnd() + '\n');
fs.writeFileSync(path.join(outDir, 'WhatWeDoSection.tsx'), whatWeDo.trimEnd() + '\n');
fs.writeFileSync(path.join(outDir, 'InnovationLabSection.tsx'), innovation.trimEnd() + '\n');
fs.writeFileSync(path.join(outDir, 'AgentsSection.tsx'), agents.trimEnd() + '\n');
fs.writeFileSync(path.join(outDir, 'FinalCtaSection.tsx'), finalCta.trimEnd() + '\n');
fs.writeFileSync(path.join(outDir, 'index.ts'), index);
fs.writeFileSync('src/app/page.tsx', page);

console.log('Split complete');
console.log({ heroPills, tickerFn, whatConst, innovConst, marketConst, finalBg, end });
