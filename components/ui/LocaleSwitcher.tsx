'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useTransition } from 'react';

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  function switchLocale(next: 'id' | 'en') {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div className="flex items-center gap-1" aria-label="Ganti bahasa">
      <button
        onClick={() => switchLocale('id')}
        disabled={isPending}
        className="font-mono text-[0.6rem] tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
        style={{
          color: locale === 'id' ? 'var(--color-brand-gold)' : 'rgba(203,164,71,0.4)',
          fontWeight: locale === 'id' ? 600 : 400,
        }}
        aria-pressed={locale === 'id'}
      >
        ID
      </button>
      <span className="font-mono text-[0.5rem]" style={{ color: 'rgba(203,164,71,0.25)' }}>
        /
      </span>
      <button
        onClick={() => switchLocale('en')}
        disabled={isPending}
        className="font-mono text-[0.6rem] tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
        style={{
          color: locale === 'en' ? 'var(--color-brand-gold)' : 'rgba(203,164,71,0.4)',
          fontWeight: locale === 'en' ? 600 : 400,
        }}
        aria-pressed={locale === 'en'}
      >
        EN
      </button>
    </div>
  );
}
