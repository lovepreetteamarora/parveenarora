import { Award, Building2, KeyRound, MapPin } from 'lucide-react';
import { HeroVideoDialog } from '@/components/ui/hero-video-dialog';

const highlights = [
  { icon: Award, text: 'RE/MAX Luminary of Distinction (2024)' },
  { icon: Building2, text: '#1 RE/MAX Team in Canada (2018)**' },
  { icon: KeyRound, text: 'Platinum VIP access to top builders' },
  { icon: MapPin, text: 'Licensed in Ontario and New Brunswick' },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-parveen-heading" className="scroll-mt-24 bg-white py-14 text-[#221a17] sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-20 lg:px-12">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.19em] text-[#7c2233]">About Parveen</p>
          <h2 id="about-parveen-heading" className="max-w-lg font-serif text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">Helping buyers and sellers across the GTA</h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#63544e] sm:text-base sm:leading-8">
            Parveen Arora is the Broker of Record at RE/MAX Optimum Realty. He brings more than 20 years of experience to residential resale, commercial real estate, and pre-construction projects from builders including Mattamy, Daniels, and Tridel.
          </p>
          <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-2.5 border-t border-[#e4dacf] py-3 text-sm leading-6">
                <Icon aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#7c2233]" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <figure className="mx-auto w-full max-w-[28rem] border border-[#e4dacf] bg-[#f8f4ed] p-3 sm:p-4">
          <HeroVideoDialog
            videoSrc="/videos/podcast.mp4"
            thumbnailSrc="/parveen-hero.webp"
            thumbnailAlt="Parveen Arora — watch the Riverview South Oakville interview"
            thumbnailClassName="aspect-[5/4] rounded-none border-0 bg-[#e9dbcb] object-contain object-bottom pt-2 shadow-none"
            isVertical
            animationStyle="from-center"
            className="w-full"
          />
          <figcaption className="px-1 pb-1 pt-4 text-sm font-bold text-[#51433b]">Interview · Riverview South Oakville</figcaption>
        </figure>
      </div>
    </section>
  );
}
