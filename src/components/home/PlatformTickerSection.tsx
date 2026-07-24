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
    <section className="relative w-full border-y border-white/10 bg-[#0f2d26] py-4 sm:py-5">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(15,45,38,0.95)_0%,transparent_12%,transparent_88%,rgba(15,45,38,0.95)_100%)]" aria-hidden />

      <div className="relative overflow-hidden">
        <div className="hero-marquee-track flex w-max items-center gap-10 whitespace-nowrap sm:gap-12">
          {items.map((name, i) => (
            <span key={`${name}-${i}`} className="inline-flex items-center gap-10 sm:gap-12">
              {i > 0 && (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF7A00]/70" aria-hidden />
              )}
              <span className="text-base font-semibold tracking-[-0.01em] text-white/90 sm:text-lg">
                {name}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
