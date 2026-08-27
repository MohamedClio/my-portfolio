'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Smartphone } from 'lucide-react';
import { useTranslations } from 'next-intl';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.12, ease: 'easeOut' as const },
  }),
};

export default function FeaturedProject() {
  const t = useTranslations('Featured');
  const tProject = useTranslations('Featured.project');
  const tags = tProject.raw('tags') as string[];

  return (
    <section
      id="featured-project"
      className="relative py-24 px-5 sm:px-8 overflow-hidden"
      aria-label="Featured project — GermanPod"
    >
      {/* Section ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 30% 50%, oklch(55% 0.22 270 / 0.10) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 50% at 80% 60%, oklch(60% 0.20 310 / 0.08) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="section-label">{t('label')}</span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold mt-2"
            style={{ color: 'var(--color-text)' }}
          >
            {t('title')}
          </h2>
        </motion.div>

        {/* Hero spotlight card */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-border-glow)',
            boxShadow: '0 0 60px oklch(55% 0.22 270 / 0.15), var(--shadow-card)',
          }}
        >
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left — Content */}
            <div className="p-8 sm:p-10 flex flex-col justify-center">
              {/* Status badge */}
              <motion.div
                custom={0}
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2 mb-5"
              >
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{
                    background: 'oklch(72% 0.18 155 / 0.15)',
                    border: '1px solid oklch(72% 0.18 155 / 0.3)',
                    color: 'oklch(72% 0.18 155)',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  {t('badges.live')}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{
                    background: 'oklch(68% 0.24 275 / 0.12)',
                    border: '1px solid oklch(68% 0.24 275 / 0.3)',
                    color: 'var(--color-accent-light)',
                  }}
                >
                  {t('badges.beta')}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h3
                custom={1}
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="text-3xl sm:text-4xl font-extrabold mb-3 tracking-tight"
                style={{ color: 'var(--color-text)' }}
              >
                {t('project.name_part1')}<span
                  style={{
                    background: 'linear-gradient(135deg in oklch, var(--color-accent), var(--color-accent-2))',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >{t('project.name_part2')}</span>
              </motion.h3>

              <motion.p
                custom={2}
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="text-sm sm:text-base mb-6 leading-relaxed"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {t('project.description')}
              </motion.p>

              {/* Features */}
              <motion.ul
                custom={3}
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-3.5 mb-8"
                aria-label="Key features"
              >
                {[0, 1, 2].map((idx) => (
                  <li key={idx} className="flex gap-3">
                    <CheckCircle2
                      className="w-5 h-5 mt-0.5 shrink-0"
                      style={{ color: 'var(--color-accent)' }}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold mb-0.5" style={{ color: 'var(--color-text)' }}>
                        {t(`project.features.${idx}.title`)}
                      </p>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                        {t(`project.features.${idx}.description`)}
                      </p>
                    </div>
                  </li>
                ))}
              </motion.ul>

              {/* Tech tags */}
              <motion.div
                custom={4}
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2 mb-7"
                role="list"
                aria-label="Technologies used"
              >
                {tags.map((tag) => (
                  <span
                    key={tag}
                    role="listitem"
                    className="text-xs font-mono font-medium px-2.5 py-1 rounded-md"
                    style={{
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>

              {/* CTA links */}
              <motion.div
                custom={5}
                variants={fadeIn}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                <a
                  href="https://play.google.com/store/apps/details?id=com.clio.germanpod&pcampaignid=web_share"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm"
                  aria-label="View GermanPod on Google Play Store"
                >
                  <Smartphone className="w-4 h-4" />
                  {t('project.cta')}
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </motion.div>
            </div>

            {/* Right — Phone Mockup */}
            <div
              className="relative flex items-center justify-center p-8 sm:p-12 min-h-[420px] lg:min-h-0"
              style={{
                background:
                  'linear-gradient(135deg in oklch, oklch(55% 0.22 270 / 0.08) 0%, oklch(60% 0.20 310 / 0.06) 100%)',
                borderLeft: '1px solid var(--color-border)',
              }}
            >
              {/* Ambient glow */}
              <div
                className="absolute rounded-full blur-3xl pointer-events-none"
                style={{
                  width: 300,
                  height: 300,
                  background: 'radial-gradient(circle, oklch(68% 0.24 275 / 0.25) 0%, transparent 70%)',
                }}
                aria-hidden="true"
              />

              {/* Phone frame */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="relative z-10"
                style={{ animation: 'float 6s ease-in-out infinite' }}
              >
                <div
                  className="relative rounded-[2.5rem] overflow-hidden shadow-2xl"
                  style={{
                    width: 220,
                    height: 450,
                    border: '8px solid oklch(20% 0.05 270)',
                    background: 'var(--color-bg)',
                  }}
                >
                  {/* Dynamic Island */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-b-2xl z-20" />

                  {/* YouTube App Demo */}
                  <iframe
                    className="absolute inset-0 w-full h-full object-cover z-10 pointer-events-auto"
                    src="https://www.youtube.com/embed/W7oSk0wDH1Q?autoplay=1&mute=1&loop=1&playlist=W7oSk0wDH1Q&controls=0&showinfo=0&rel=0&modestbranding=1"
                    title="GermanPod Demo"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
