'use client';

import { motion } from 'framer-motion';
import { ArrowDown, Mail, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

const badges = ['Flutter', 'QA Automation', 'Agile / PM', 'Next.js', 'AI Integration'];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
};

export default function Hero() {
  const t = useTranslations('Hero');

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="relative flex flex-col items-center justify-center text-center min-h-screen px-5 pt-20 pb-16 overflow-hidden"
      aria-label="Hero — Introduction"
    >
      {/* Background ambient orbs */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        aria-hidden="true"
      >
        {/* Main radial gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% -10%, oklch(68% 0.24 275 / 0.18) 0%, transparent 70%)',
          }}
        />
        {/* Ambient orb 1 */}
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: 480,
            height: 480,
            left: '10%',
            top: '15%',
            background: 'radial-gradient(circle, oklch(68% 0.24 275 / 0.12) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Ambient orb 2 */}
        <motion.div
          className="absolute rounded-full blur-3xl"
          style={{
            width: 360,
            height: 360,
            right: '8%',
            top: '30%',
            background: 'radial-gradient(circle, oklch(72% 0.20 310 / 0.10) 0%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundSize: '200px',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        className="max-w-3xl mx-auto"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Status pill */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <span
            className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{
              background: 'oklch(68% 0.24 275 / 0.12)',
              border: '1px solid oklch(68% 0.24 275 / 0.3)',
              color: 'var(--color-accent-light)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            {t('badge')}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-5"
          style={{ color: 'var(--color-text)' }}
        >
          Senior QA Automation{' '}
          <span
            style={{
              background: 'linear-gradient(135deg in oklch, var(--color-accent), var(--color-accent-2))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            &amp; Software Engineer
          </span>
          <br />
          <span className="text-3xl sm:text-4xl md:text-5xl font-bold" style={{ color: 'var(--color-text-muted)' }}>
            Project Lead
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {t.rich('bio', {
            strong: (chunks) => (
              <strong style={{ color: 'var(--color-text)' }}>{chunks}</strong>
            ),
          })}
        </motion.p>

        {/* Badges */}
        <motion.div
          variants={item}
          className="flex flex-wrap justify-center gap-2.5 mb-10"
          role="list"
          aria-label="Technology specialisations"
        >
          {badges.map((badge) => (
            <motion.span
              key={badge}
              role="listitem"
              className="text-xs sm:text-sm font-medium px-3.5 py-1.5 rounded-full"
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
              whileHover={{ scale: 1.05, borderColor: 'var(--color-accent)' }}
              transition={{ duration: 0.15 }}
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4"
        >
          <motion.button
            onClick={() => scrollTo('#featured-project')}
            className="btn-primary text-sm"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="View my work"
          >
            {t('cta_work')}
            <ChevronRight className="w-4 h-4" />
          </motion.button>

          <motion.button
            onClick={() => scrollTo('#contact')}
            className="btn-ghost text-sm"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Get in touch"
          >
            <Mail className="w-4 h-4" />
            {t('cta_contact')}
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        aria-hidden="true"
      >
        <span className="text-xs font-medium" style={{ color: 'var(--color-text-dim)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" style={{ color: 'var(--color-text-dim)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
