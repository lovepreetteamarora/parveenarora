import { Mail, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';

const footerLinks = [
  { name: 'About Parveen', href: '#about' },
  { name: 'Google reviews', href: '#google-reviews' },
  { name: 'Featured regions', href: '#neighborhoods' },
  { name: 'Media', href: '#media' },
  { name: 'Home evaluation', href: '#evaluation' },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#e4dacf] bg-[#f8f4ed] py-10 text-[#51433b] sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:gap-16">
          <div>
            <Image src="/blacklogo.png" alt="RE/MAX Optimum Realty" width={172} height={64} className="mb-4 h-auto w-36" />
            <p className="max-w-xs text-sm leading-7">Parveen Arora, Broker of Record. Independently owned and operated brokerage.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="mb-3 text-sm font-bold text-[#221a17]">Explore</h2>
            <ul className="grid gap-2 text-sm leading-6">
              {footerLinks.map(({ name, href }) => (
                <li key={href}><a href={href} className="hover:text-[#7c2233] hover:underline">{name}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-3 text-sm font-bold text-[#221a17]">Contact</h2>
            <ul className="grid gap-3 text-sm leading-6">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#7c2233]" />
                <span>268 Derry Rd W, Unit 101<br />Mississauga, ON L5W 0H6</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone aria-hidden="true" className="size-4 shrink-0 text-[#7c2233]" />
                <a href="tel:+14169108923" className="hover:text-[#7c2233] hover:underline">416-910-8923</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail aria-hidden="true" className="size-4 shrink-0 text-[#7c2233]" />
                <a href="mailto:parveen@teamarora.com" className="hover:text-[#7c2233] hover:underline">parveen@teamarora.com</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-[#e4dacf] pt-5 text-xs leading-5">&copy; {new Date().getFullYear()} Team Arora Realty.</p>
      </div>
    </footer>
  );
}
