import Image from 'next/image';
import { ArrowUpRight, Phone } from 'lucide-react';

const careerStats = [
  { value: '5,000+', label: 'Career transactions' },
  { value: '$3.5B+', label: 'Career sales volume' },
  { value: '20+', label: 'Years in real estate' },
];

export function AchievementBanner() {
  return (
    <section aria-labelledby="parveen-heading" className="bg-[#f8f4ed] text-[#221a17]">
      <div className="mx-auto max-w-7xl px-5 pt-7 sm:px-8 sm:pt-10 lg:px-12 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.07fr_1fr] lg:gap-14">
          <div className="max-w-[38rem] py-4 sm:py-8">
            <p className="mb-5 flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.19em] text-[#7c2233] sm:text-xs">
              <span aria-hidden="true" className="h-px w-7 shrink-0 bg-current" />
              Broker of Record · RE/MAX Optimum Realty
            </p>
            <h1 id="parveen-heading" className="font-serif text-[clamp(3.15rem,10.8vw,5.65rem)] leading-[0.96] tracking-[-0.055em]">
              Parveen <span className="text-[#7c2233]">Arora</span>
            </h1>
            <p className="mt-6 font-serif text-2xl leading-tight sm:text-3xl">#1 Realtor in Brampton<sup className="ml-0.5 text-sm text-[#7c2233]">*</sup></p>
            <p className="mt-3 max-w-md text-sm leading-7 text-[#63544e] sm:text-base">
              Residential, commercial, and pre-construction real estate across the GTA.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-9">
              <a href="#evaluation" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#7c2233] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#5f1827] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7c2233]">
                Get a home evaluation <ArrowUpRight aria-hidden="true" size={17} />
              </a>
              <a href="tel:+14169108923" className="inline-flex min-h-12 items-center gap-2 text-sm font-bold text-[#33251e] hover:text-[#7c2233]">
                <Phone aria-hidden="true" size={16} /> 416-910-8923
              </a>
            </div>
          </div>

          <div className="relative isolate mx-auto w-full max-w-[35rem] overflow-hidden bg-[#dfd1c3] lg:max-w-none">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_30%,#f5ede1_0%,#e9dace_49%,#cbb6a6_100%)]" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-3 -z-10 border border-white/65 sm:inset-5" />
            <div className="relative mx-auto aspect-square w-[91%]">
              <Image
                src="/parveen-hero.webp"
                alt="Parveen Arora"
                fill
                sizes="(max-width: 640px) 86vw, (max-width: 1023px) 510px, 42vw"
                className="object-contain object-bottom pt-3 sm:pt-5"
                preload
              />
            </div>
          </div>
        </div>

        <dl className="mt-7 grid grid-cols-3 divide-x divide-[#d5c6b7] border-y border-[#d5c6b7] sm:mt-10">
          {careerStats.map(({ value, label }) => (
            <div key={label} className="flex min-w-0 flex-col px-2 py-4 first:pl-0 last:pr-0 sm:px-5 sm:py-6">
              <dt className="order-2 mt-1 text-[0.625rem] font-bold leading-snug text-[#63544e] sm:text-xs">{label}</dt>
              <dd className="font-serif text-[clamp(1.3rem,5.5vw,2.65rem)] leading-none text-[#7c2233]">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-x-6 gap-y-1 py-4 text-[0.65rem] leading-5 text-[#63544e] sm:text-xs">
          <p>*2005–2026 totals include residential and commercial sales, buyers, and leases.</p>
          <p>**Top 100 Canada Teams, residential commissions in Brampton, January–April 2018.</p>
        </div>
      </div>
    </section>
  );
}
