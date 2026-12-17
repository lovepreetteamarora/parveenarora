'use client';

import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Reviews', href: '#google-reviews' },
  { name: 'Featured regions', href: '#neighborhoods' },
  { name: 'Media', href: '#media' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[60] border-b border-[#e4dacf] bg-[#fbf8f2] text-[#221a17]" onKeyDown={(event) => {
      if (isMobileMenuOpen && event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        document.getElementById('homepage-menu-toggle')?.focus();
      }
    }}>
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link href="/" aria-label="Parveen Arora home" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
          <Image src="/blacklogo.png" alt="" width={172} height={64} className="h-auto w-32 object-contain sm:w-40" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map(({ name, href }) => (
            <a key={href} href={href} className="py-2 text-sm font-bold transition-colors hover:text-[#7c2233]">{name}</a>
          ))}
        </nav>
        <a href="#evaluation" className="hidden min-h-11 items-center gap-2 border border-[#7c2233] px-4 py-2 text-sm font-bold text-[#7c2233] transition-colors hover:bg-[#7c2233] hover:text-white lg:inline-flex">
          Home evaluation <ArrowUpRight aria-hidden="true" size={16} />
        </a>
        <button
          type="button"
          id="homepage-menu-toggle"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="homepage-mobile-navigation"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="inline-flex size-11 items-center justify-center border border-[#d5c6b7] text-[#7c2233] lg:hidden"
        >
          {isMobileMenuOpen ? <X aria-hidden="true" size={23} /> : <Menu aria-hidden="true" size={23} />}
        </button>
      </div>
      <nav
        id="homepage-mobile-navigation"
        aria-label="Mobile navigation"
        hidden={!isMobileMenuOpen}
        className="absolute inset-x-0 top-full border-y border-[#e4dacf] bg-[#fbf8f2] px-5 pb-5 shadow-lg sm:px-8 lg:hidden"
      >
        {navLinks.map(({ name, href }) => (
          <a key={href} href={href} onClick={() => setIsMobileMenuOpen(false)} className="block border-b border-[#e4dacf] py-3 text-sm font-bold hover:text-[#7c2233]">{name}</a>
        ))}
        <a href="#evaluation" onClick={() => setIsMobileMenuOpen(false)} className="mt-4 inline-flex min-h-11 items-center gap-2 bg-[#7c2233] px-4 py-2 text-sm font-bold text-white">
          Home evaluation <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </nav>
    </header>
  );
}
