'use client';

import { motion } from 'framer-motion';
import { Mail, ArrowUp, Code } from 'lucide-react';

import { useTranslations } from 'next-intl';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const socials = [
  { icon: <GithubIcon className="w-4 h-4" />, href: 'https://github.com/MohamedClio', label: 'GitHub' },
  { icon: <LinkedinIcon className="w-4 h-4" />, href: 'https://www.linkedin.com/in/mohamed-clio/', label: 'LinkedIn' },
  { icon: <Mail className="w-4 h-4" />, href: 'mailto:herrmclio@gmail.com', label: 'Email' },
];

export default function Footer() {
  const t = useTranslations('Footer');
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="py-8 px-5 sm:px-8"
      style={{ borderTop: '1px solid var(--color-border)' }}
      aria-label="Site footer"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Logo + copyright */}
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg in oklch, var(--color-accent), var(--color-accent-2))' }}
            aria-hidden="true"
          >
            <Code className="w-3.5 h-3.5 text-white" />
          </div>
          <p className="text-sm" style={{ color: 'var(--color-text-dim)' }}>
            {t('copyright')}
          </p>
        </div>

        {/* Socials */}
        <nav className="flex items-center gap-2" aria-label="Social links">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-accent)';
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-accent)';
                (e.currentTarget as HTMLAnchorElement).style.background = 'oklch(68% 0.24 275 / 0.1)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-border)';
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)';
                (e.currentTarget as HTMLAnchorElement).style.background = 'var(--color-bg-card)';
              }}
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </nav>

        {/* Back to top */}
        <motion.button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg transition-colors duration-200"
          style={{
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Back to top"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          Back to top
        </motion.button>
      </div>
    </footer>
  );
}
