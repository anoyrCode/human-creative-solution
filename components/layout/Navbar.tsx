'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';
import MobileMenu from './MobileMenu';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';

export default function Navbar() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: t('about'), href: '/about' },
    { label: t('services'), href: '/services' },
    { label: t('news'), href: '/news' },
    { label: t('jobs'), href: '/jobs' },
  ];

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
        <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16 flex items-center justify-between h-18 relative">
          {/* Logo */}
          <Link href="/" aria-label="Human Creative Solution — Beranda" className="block relative z-10">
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

          {/* Nav — absolut tepat tengah */}
          <nav className="hidden lg:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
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

          {/* Kanan: Locale + CTA + Mobile toggle */}
          <div className="flex items-center gap-4 relative z-10">
            <LocaleSwitcher />
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center font-mono text-[0.65rem] tracking-[0.3em] uppercase px-5 py-2.5 border transition-all duration-500 hover:bg-[rgba(203,164,71,0.08)]"
              style={{
                borderColor: 'rgba(203,164,71,0.5)',
                color: 'var(--color-brand-gold)',
              }}
            >
              {t('cta')}
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 transition-colors"
              style={{ color: 'var(--color-brand-gold)' }}
              aria-label="Buka menu"
            >
              <Menu size={22} strokeWidth={1.2} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={navLinks} ctaLabel={t('cta')} />
    </>
  );
}
