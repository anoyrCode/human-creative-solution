'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';

const ease = [0.22, 1, 0.36, 1] as const;

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect width="4" height="12" x="2" y="9"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885M20.52 3.449C18.24 1.245 15.24 0 12.045 0 5.463 0 .104 5.334.101 11.892c0 2.096.549 4.142 1.595 5.945L0 24l6.305-1.654a11.962 11.962 0 005.71 1.45h.005c6.585 0 11.946-5.336 11.949-11.896 0-3.176-1.24-6.165-3.495-8.413z"/>
    </svg>
  );
}

const navLinks = [
  { label: 'Practice', href: '/about' },
  { label: 'Disciplines', href: '/services' },
  { label: 'Journal', href: '/news' },
  { label: 'Careers', href: '/jobs' },
  { label: 'Contact', href: '/contact' },
];

const legalLinks = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/help' },
];

interface FooterProps {
  phone?: string;
  email?: string;
  address?: string;
}

export default function Footer({ phone = '+62 878-3321-9823', email = 'hacs.creative@gmail.com', address = '61254 Valencia Garden BB 05/20, Sidoarjo' }: FooterProps) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');

  const navLinks = [
    { label: tNav('about'), href: '/about' },
    { label: tNav('services'), href: '/services' },
    { label: tNav('news'), href: '/news' },
    { label: tNav('jobs'), href: '/jobs' },
    { label: tNav('contact'), href: '/contact' },
  ];

  const legalLinks = [
    { label: t('privacy'), href: '/privacy' },
    { label: t('terms'), href: '/help' },
  ];

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'var(--color-luxe-bg)' }}
    >
      {/* Top hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(203,164,71,0.25) 50%, transparent)' }}
      />

      {/* Subtle warm radial glow — breathing */}
      <motion.div
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(203,164,71,0.06) 0%, transparent 65%)',
          willChange: 'transform, opacity',
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />

      <div className="relative max-w-330 mx-auto px-6 md:px-10 lg:px-16">

        {/* ── Top — refined sign-off ── */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ duration: 1, ease }}
          className="pt-24 pb-20"
        >
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
            <div className="lg:col-span-8">
              <p
                className="font-display font-light italic leading-[1.05] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', color: 'var(--color-luxe-ink)' }}
              >
                {t('tagline_1')}
                <br />
                <span className="not-italic" style={{ color: 'var(--color-brand-gold)' }}>
                  {t('tagline_2')}
                </span>
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <Link
                href="/contact"
                className="font-mono text-[0.65rem] tracking-[0.3em] uppercase border px-6 py-3 transition-all duration-500 hover:bg-[rgba(203,164,71,0.06)]"
                style={{ borderColor: 'rgba(203,164,71,0.5)', color: 'var(--color-brand-gold)' }}
              >
                {t('cta')}
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Hairline divider */}
        <div className="w-full h-px" style={{ background: 'var(--color-luxe-hairline)' }} />

        {/* ── Middle — navigation + identity ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-16">

          {/* Brand block */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ duration: 0.9, ease }}
            className="md:col-span-4"
          >
            <Image
              src="/logo.png"
              alt="Human Creative Solution"
              width={128}
              height={56}
              sizes="128px"
              className="h-14 w-auto mb-6"
              style={{ width: 'auto', height: '56px', filter: 'brightness(0.95)' }}
            />
            <p
              className="font-display italic text-base leading-[1.6] mb-8 max-w-[34ch]"
              style={{ color: 'var(--color-luxe-muted)' }}
            >
              A private consultancy in Sidoarjo, attending quietly to the businesses we serve.
            </p>
            <div className="flex items-center gap-5">
              {[
                { href: 'https://id.linkedin.com/company/human-creative-solution', label: 'LinkedIn', Icon: LinkedInIcon },
                { href: 'https://www.instagram.com/humancreativesolution/', label: 'Instagram', Icon: InstagramIcon },
                { href: 'https://wa.me/6287833219823', label: 'WhatsApp', Icon: WhatsAppIcon },
              ].map(({ href, label, Icon }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.5, ease }}
                  className="transition-colors duration-500 hover:text-brand-gold"
                  style={{ color: 'rgba(203,164,71,0.6)' }}
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ delay: 0.1, duration: 0.9, ease }}
            className="md:col-span-3"
          >
            <p
              className="font-mono text-[0.6rem] tracking-[0.4em] uppercase mb-6"
              style={{ color: 'rgba(203,164,71,0.5)' }}
            >
              {t('nav_heading')}
            </p>
            <ul className="space-y-3">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.4, ease }}
                >
                  <Link
                    href={link.href}
                    className="font-sans text-sm transition-colors duration-500 hover:text-brand-gold"
                    style={{ color: 'var(--color-luxe-body)' }}
                  >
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
            transition={{ delay: 0.2, duration: 0.9, ease }}
            className="md:col-span-2"
          >
            <p
              className="font-mono text-[0.6rem] tracking-[0.4em] uppercase mb-6"
              style={{ color: 'rgba(203,164,71,0.5)' }}
            >
              {t('legal_heading')}
            </p>
            <ul className="space-y-3">
              {legalLinks.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.06, duration: 0.4, ease }}
                >
                  <Link
                    href={link.href}
                    className="font-sans text-sm transition-colors duration-500 hover:text-brand-gold"
                    style={{ color: 'var(--color-luxe-body)' }}
                  >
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
            transition={{ delay: 0.3, duration: 0.9, ease }}
            className="md:col-span-3"
          >
            <p
              className="font-mono text-[0.6rem] tracking-[0.4em] uppercase mb-6"
              style={{ color: 'rgba(203,164,71,0.5)' }}
            >
              {t('contact_heading')}
            </p>
            <ul className="space-y-4">
              {[
                { Icon: Phone, text: phone },
                { Icon: Mail, text: email },
                { Icon: MapPin, text: address },
              ].map(({ Icon, text }, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.4, ease }}
                  className="flex items-start gap-3"
                >
                  <Icon
                    size={13}
                    strokeWidth={1.2}
                    style={{ color: 'rgba(203,164,71,0.7)' }}
                    className="mt-0.5 shrink-0"
                  />
                  <span className="font-sans text-sm" style={{ color: 'var(--color-luxe-body)' }}>{text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Hairline */}
        <div className="w-full h-px" style={{ background: 'rgba(203,164,71,0.12)' }} />

        {/* ── Handwritten sign-off — print magazine feel ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-5%' }}
          transition={{ delay: 0.45, duration: 0.9, ease }}
          className="pt-10 pb-4 flex flex-col items-start sm:items-end gap-2"
        >
          <p
            className="font-display italic text-base sm:text-lg"
            style={{ color: 'var(--color-luxe-body)' }}
          >
            {t('signoff')}
          </p>
          {/* Hand-drawn flourish — single continuous SVG path */}
          <motion.svg
            viewBox="0 0 220 38"
            fill="none"
            className="w-44 sm:w-52 h-7 sm:h-8"
            style={{ color: 'var(--color-brand-gold)' }}
            aria-hidden
          >
            <motion.path
              d="M4,22 C18,14 32,28 48,20 C64,12 80,26 100,18 C118,11 138,24 158,17 C178,10 198,22 214,14 L210,18 M214,14 L208,11"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ delay: 0.6, duration: 2, ease: [0.65, 0, 0.35, 1] }}
            />
          </motion.svg>
        </motion.div>

        {/* ── Bottom — copyright ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.9, ease }}
          className="py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-3"
        >
          <p className="font-mono text-[0.6rem] tracking-[0.3em] uppercase" style={{ color: 'var(--color-luxe-quiet)' }}>
            © MMXXVI · Human Creative Solution · Sidoarjo
          </p>
          <p className="font-mono text-[0.6rem] tracking-[0.3em] uppercase" style={{ color: 'var(--color-luxe-quiet)' }}>
            {t('legal_name')}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
