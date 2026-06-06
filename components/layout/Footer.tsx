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

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.305-1.654a11.962 11.962 0 005.71 1.45h.005c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.413z"/>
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
              <a
                href="https://wa.me/6287833219823"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="text-ink-300 hover:text-brand-gold transition-colors duration-200"
              >
                <WhatsAppIcon />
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
            © 2026 by Human Creative Solution. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
