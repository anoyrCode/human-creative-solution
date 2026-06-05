'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

const companyLinks = [
  { label: 'Home', href: '/' },
  { label: 'About us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Career', href: '/jobs' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Help', href: '/help' },
];

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-paper">
      <div className="max-w-330 mx-auto px-6 md:px-10 lg:px-16">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16 md:py-20">

          {/* Brand block */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.7, ease }}
            className="lg:col-span-1"
          >
            <Image
              src="/logo.png"
              alt="Human Creative Solution"
              width={128}
              height={64}
              sizes="128px"
              className="h-16 w-auto mb-3"
              style={{ width: 'auto', height: '64px' }}
            />
            <p className="font-mono text-[0.7rem] tracking-[0.15em] text-ink-500 uppercase mb-8">
              Smart HAC&apos;S for Smarter Business
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://id.linkedin.com/company/human-creative-solution"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-ink-300 hover:text-brand-gold transition-colors duration-200"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://www.instagram.com/humancreativesolution/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-ink-300 hover:text-brand-gold transition-colors duration-200"
              >
                <InstagramIcon />
              </a>
              <a href="#" aria-label="Facebook" className="text-ink-300 hover:text-brand-gold transition-colors duration-200">
                <FacebookIcon />
              </a>
            </div>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ delay: 0.1, duration: 0.7, ease }}
          >
            <p className="font-mono text-[0.7rem] tracking-[0.15em] text-ink-500 uppercase mb-6">
              Company
            </p>
            <ul className="space-y-3">
              {companyLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.4, ease }}
                >
                  <Link href={link.href} className="font-sans text-sm text-ink-300 hover:text-paper transition-colors duration-200">
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ delay: 0.2, duration: 0.7, ease }}
          >
            <p className="font-mono text-[0.7rem] tracking-[0.15em] text-ink-500 uppercase mb-6">
              Legal
            </p>
            <ul className="space-y-3">
              {legalLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.4, ease }}
                >
                  <Link href={link.href} className="font-sans text-sm text-ink-300 hover:text-paper transition-colors duration-200">
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ delay: 0.3, duration: 0.7, ease }}
          >
            <p className="font-mono text-[0.7rem] tracking-[0.15em] text-ink-500 uppercase mb-6">
              Contact
            </p>
            <ul className="space-y-4">
              {[
                { Icon: Phone, text: '+62 878-3321-9823' },
                { Icon: Mail, text: 'support@humancreativesolution.id' },
                { Icon: MapPin, text: '61254 Valencia Garden BB 05/20, Sidoarjo' },
              ].map(({ Icon, text }, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 + i * 0.07, duration: 0.4, ease }}
                  className="flex items-start gap-3"
                >
                  <Icon size={14} strokeWidth={1.5} className="text-brand-gold mt-0.5 shrink-0" />
                  <span className="font-sans text-sm text-ink-300">{text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Copyright bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6, ease }}
          className="border-t border-ink-700 py-6"
        >
          <p className="font-mono text-[0.7rem] text-ink-500">
            © 2023 by Human Creative Solution. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
