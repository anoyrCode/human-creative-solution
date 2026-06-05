'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import MobileMenu from './MobileMenu';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'News', href: '/news' },
  { label: 'Jobs', href: '/jobs' },
  { label: 'Contact Us', href: '/contact' },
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-paper/95 backdrop-blur-sm border-b border-ink-200'
            : 'bg-transparent'
        }`}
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
              className="h-13 w-auto"
              style={{ width: 'auto', height: '52px' }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative font-sans text-sm font-medium text-ink-700 hover:text-ink-900 group transition-colors duration-200"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-brand-gold transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center px-5 py-2 rounded-full border border-brand-gold font-sans text-sm font-medium text-brand-gold-deep transition-all duration-200 hover:bg-brand-gold hover:text-ink-900"
            >
              Get in Touch
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 text-ink-700 hover:text-ink-900 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={navLinks}
      />
    </>
  );
}
