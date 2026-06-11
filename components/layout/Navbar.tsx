'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import MobileMenu from './MobileMenu';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Practice', href: '/about' },
  { label: 'Disciplines', href: '/services' },
  { label: 'Journal', href: '/news' },
  { label: 'Careers', href: '/jobs' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(10,9,8,0.85)' : 'transparent',
          borderBottom: scrolled
            ? '1px solid var(--color-luxe-hairline)'
            : '1px solid transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
        }}
      >
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 flex items-center justify-between h-18">
          {/* Logo */}
          <Link href="/" aria-label="Human Creative Solution — Home" className="block">
            <Image
              src="/logo.png"
              alt="Human Creative Solution"
              width={104}
              height={52}
              priority
              sizes="104px"
              className="h-11 md:h-13 w-auto"
              style={{ filter: 'brightness(0.95)' }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative font-mono text-[0.65rem] tracking-[0.3em] uppercase transition-colors duration-500 group"
                style={{ color: 'var(--color-luxe-body)' }}
              >
                {link.label}
                <span
                  className="absolute -bottom-2 left-0 w-0 h-px transition-all duration-500 group-hover:w-full"
                  style={{ background: 'var(--color-brand-gold)' }}
                />
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center font-mono text-[0.65rem] tracking-[0.3em] uppercase px-5 py-2.5 border transition-all duration-500 hover:bg-[rgba(203,164,71,0.08)]"
              style={{
                borderColor: 'rgba(203,164,71,0.5)',
                color: 'var(--color-brand-gold)',
              }}
            >
              Request an Introduction
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 transition-colors"
              style={{ color: 'var(--color-brand-gold)' }}
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={1.2} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={navLinks} />
    </>
  );
}
