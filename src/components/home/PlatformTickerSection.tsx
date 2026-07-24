'use client';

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

export function PlatformTickerSection() {
  const items = [...HERO_MARQUEE_PLATFORMS, ...HERO_MARQUEE_PLATFORMS];

  return (
    <section className="relative w-full border-y border-white/10 bg-[#0f2d26] py-3">
      <div className="hero-checks-bg pointer-events-none absolute inset-0 opacity-15" aria-hidden />
      <div className="relative overflow-hidden">
        <div className="hero-marquee-track flex w-max items-center gap-8 whitespace-nowrap sm:gap-10">
          {items.map((name, i) => (
            <span key={`${name}-${i}`} className="inline-flex items-center gap-8 sm:gap-10">
              {i > 0 && <span className="h-3.5 w-px shrink-0 bg-white/25" aria-hidden />}
              <span className="text-sm font-medium leading-none tracking-[-0.01em] text-white/85 sm:text-[15px]">
                {name}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
