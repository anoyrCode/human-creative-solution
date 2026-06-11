'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface Props {
  open: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

export default function MobileMenu({ open, onClose, links }: Props) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 backdrop-blur-sm"
            style={{ background: 'rgba(10,9,8,0.7)' }}
            onClick={onClose}
          />
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-[min(380px,90vw)] flex flex-col shadow-2xl"
            style={{ background: 'var(--color-luxe-bg)', borderLeft: '1px solid var(--color-luxe-hairline)' }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5"
              style={{ borderBottom: '1px solid var(--color-luxe-hairline)' }}
            >
              <Image
                src="/logo.png"
                alt="Human Creative Solution"
                width={80}
                height={40}
                sizes="80px"
                className="h-10 w-auto"
                style={{ width: 'auto', height: '40px', filter: 'brightness(0.95)' }}
              />
              <button
                onClick={onClose}
                className="p-2 transition-colors"
                style={{ color: 'var(--color-brand-gold)' }}
                aria-label="Close menu"
              >
                <X size={20} strokeWidth={1.2} />
              </button>
            </div>

            {/* Nav links — elegant serif, gold hover */}
            <nav className="flex flex-col px-6 py-10 gap-0 flex-1 overflow-y-auto">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 16, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  transition={{
                    delay: i * 0.05 + 0.1,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="block font-display font-light text-[1.75rem] py-4 transition-colors duration-500 hover:text-brand-gold"
                    style={{
                      color: 'var(--color-luxe-ink)',
                      borderBottom: '1px solid var(--color-luxe-hairline)',
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* CTA */}
            <div className="px-6 pb-10 pt-2">
              <Link
                href="/contact"
                onClick={onClose}
                className="block w-full text-center font-mono text-[0.65rem] tracking-[0.3em] uppercase py-4 border transition-all duration-500 hover:bg-[rgba(203,164,71,0.08)]"
                style={{
                  borderColor: 'rgba(203,164,71,0.5)',
                  color: 'var(--color-brand-gold)',
                }}
              >
                Request an Introduction
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
