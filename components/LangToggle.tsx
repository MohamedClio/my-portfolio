'use client';

import { usePathname, useRouter } from '@/i18n/routing';
import { useLocale } from 'next-intl';

export default function LangToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'de' : 'en';
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <button
      onClick={toggleLocale}
      className="flex items-center justify-center w-9 h-9 rounded-full bg-white/5 dark:bg-white/10 border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/20 transition-colors font-mono text-xs font-bold"
      aria-label="Toggle language"
      style={{ color: 'var(--color-text)' }}
    >
      {locale.toUpperCase()}
    </button>
  );
}
