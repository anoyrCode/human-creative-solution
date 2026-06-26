'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import LocaleSwitcher from '@/components/ui/LocaleSwitcher';

const NUMERALS = ['I', 'II', 'III', 'IV', 'V'];
const ease = [0.22, 1, 0.36, 1] as const;

interface Props {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
  ctaLabel: string;
}

export default function MobileMenu({ open, onClose, links, ctaLabel }: Props) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 backdrop-blur-sm"
            style={{ background: 'rgba(10,9,8,0.75)' }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease }}
            className="fixed top-0 right-0 bottom-0 z-50 w-[min(320px,85vw)] flex flex-col"
            style={{
              background: 'linear-gradient(165deg, #0f0e0c 0%, #18170f 100%)',
              borderLeft: '1px solid rgba(203,164,71,0.2)',
            }}
          >
            {/* Top pinstripe accent */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.35) 60%, transparent)' }}
            />

            {/* Header */}
            <div className="flex items-center justify-between px-7 py-5" style={{ borderBottom: '1px solid rgba(203,164,71,0.12)' }}>
              <Image
                src="/logo.png"
                alt="Human Creative Solution"
                width={72}
                height={36}
                sizes="72px"
                className="h-9 w-auto"
                style={{ filter: 'brightness(0.95)' }}
              />
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center transition-colors duration-300 hover:text-brand-gold"
                style={{ color: 'rgba(203,164,71,0.5)' }}
                aria-label="Close menu"
              >
                <X size={16} strokeWidth={1.2} />
              </button>
            </div>

            {/* Eyebrow */}
            <div className="px-7 pt-8 pb-4">
              <span className="font-mono text-[0.55rem] tracking-[0.4em] uppercase" style={{ color: 'rgba(203,164,71,0.4)' }}>
                — navigation
              </span>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col px-7 flex-1 overflow-y-auto">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 12, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{ delay: i * 0.06 + 0.1, duration: 0.45, ease }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center gap-4 py-4 transition-colors duration-500"
                    style={{ borderBottom: '1px solid rgba(203,164,71,0.1)' }}
                  >
                    <span
                      className="font-display italic font-light text-sm w-5 shrink-0 transition-colors duration-500"
                      style={{ color: 'rgba(203,164,71,0.35)', lineHeight: 1 }}
                    >
                      {NUMERALS[i]}
                    </span>
                    <span
                      className="font-display font-light text-[1.05rem] tracking-[-0.01em] flex-1 transition-colors duration-500 group-hover:text-brand-gold"
                      style={{ color: 'var(--color-luxe-ink)' }}
                    >
                      {link.label}
                    </span>
                    <ArrowRight
                      size={13}
                      strokeWidth={1.2}
                      className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 shrink-0"
                      style={{ color: 'var(--color-brand-gold)' }}
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Bottom: locale + CTA */}
            <div className="px-7 pb-8 pt-6 space-y-4" style={{ borderTop: '1px solid rgba(203,164,71,0.12)' }}>
              <div className="flex items-center gap-3">
                <span className="w-6 h-px" style={{ background: 'rgba(203,164,71,0.3)' }} />
                <LocaleSwitcher />
              </div>
              <Link
                href="/contact"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full font-mono text-[0.6rem] tracking-[0.3em] uppercase py-3.5 border transition-all duration-500 hover:bg-[rgba(203,164,71,0.08)]"
                style={{
                  borderColor: 'rgba(203,164,71,0.45)',
                  color: 'var(--color-brand-gold)',
                }}
              >
                {ctaLabel}
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
