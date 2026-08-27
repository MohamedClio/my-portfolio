'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Rocket, Clock, CheckCircle2, Briefcase } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { experience } from '@/lib/data';

export default function ExperienceTimeline() {
  const t = useTranslations('Experience');
  const tItems = useTranslations('Experience.items');

  const agileStats = [
    { icon: <Rocket className="w-5 h-5" />, value: t('agile_achievement.stat1_value'), label: t('agile_achievement.stat1_label'), suffix: '' },
    { icon: <Clock className="w-5 h-5" />, value: t('agile_achievement.stat2_value'), label: t('agile_achievement.stat2_label'), suffix: t('agile_achievement.stat2_suffix') },
    { icon: <TrendingUp className="w-5 h-5" />, value: t('agile_achievement.stat3_value'), label: t('agile_achievement.stat3_label'), suffix: t('agile_achievement.stat3_suffix') },
    { icon: <CheckCircle2 className="w-5 h-5" />, value: t('agile_achievement.stat4_value'), label: t('agile_achievement.stat4_label'), suffix: t('agile_achievement.stat4_suffix') },
  ];

  return (
    <section
      id="experience"
      className="py-24 px-5 sm:px-8"
      aria-label="Work experience"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-14"
        >
          <span className="section-label">{t('label')}</span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold mt-2 mb-3"
            style={{ color: 'var(--color-text)' }}
          >
            {t('title')}
          </h2>
          <p className="text-base" style={{ color: 'var(--color-text-muted)' }}>
            {t('description')}
          </p>
        </motion.div>

        {/* Agile Callout Box */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="rounded-2xl p-7 mb-14 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg in oklch, oklch(68% 0.24 275 / 0.12) 0%, oklch(72% 0.20 310 / 0.08) 100%)',
            border: '1px solid var(--color-border-glow)',
          }}
        >
          {/* Background glow */}
          <div
            className="absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl pointer-events-none"
            style={{ background: 'radial-gradient(circle, oklch(68% 0.24 275 / 0.15) 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <Briefcase
                className="w-4 h-4"
                style={{ color: 'var(--color-accent)' }}
                aria-hidden="true"
              />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--color-accent)' }}>
                {t('agile_achievement.label')}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold mb-2" style={{ color: 'var(--color-text)' }}>
              {t('agile_achievement.title')}
            </h3>
            <p className="text-sm leading-relaxed mb-6 max-w-xl" style={{ color: 'var(--color-text-muted)' }}>
              {t('agile_achievement.description')}
            </p>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" role="list" aria-label="Achievement statistics">
              {agileStats.map((stat) => (
                <div
                  key={stat.label}
                  role="listitem"
                  className="rounded-xl p-3 text-center"
                  style={{
                    background: 'var(--color-bg-glass)',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div className="flex justify-center mb-1.5" style={{ color: 'var(--color-accent)' }} aria-hidden="true">
                    {stat.icon}
                  </div>
                  <p className="text-2xl font-extrabold" style={{ color: 'var(--color-text)' }}>
                    {stat.value}
                    <span className="text-base font-bold" style={{ color: 'var(--color-accent)' }}>
                      {stat.suffix}
                    </span>
                  </p>
                  <p className="text-[11px] mt-0.5" style={{ color: 'var(--color-text-dim)' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-[15px] sm:left-[23px] top-[10px] bottom-[10px] w-px"
            style={{
              background: 'linear-gradient(to bottom, var(--color-accent) 0%, var(--color-border) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-10">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative pl-12 sm:pl-16 group"
              >
                {/* Node */}
                <div
                  className="absolute left-0 top-1.5 flex items-center justify-center w-[30px] sm:w-[46px] h-[30px] sm:h-[46px] rounded-full transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: 'var(--color-bg)',
                    border: '2px solid var(--color-accent)',
                  }}
                  aria-hidden="true"
                >
                  <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full" style={{ background: 'var(--color-accent)' }} />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2 sm:mb-1 gap-1 sm:gap-4">
                  <h3 className="text-xl sm:text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
                    {t(`items.${i}.role`)}
                  </h3>
                  <span
                    className="text-xs sm:text-sm font-mono whitespace-nowrap shrink-0 px-2 py-0.5 rounded-full"
                    style={{
                      background: 'oklch(68% 0.24 275 / 0.1)',
                      color: 'var(--color-accent)',
                    }}
                  >
                    {t(`items.${i}.period`)}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-4 text-sm font-medium" style={{ color: 'var(--color-text-dim)' }}>
                  <span style={{ color: 'var(--color-accent-light)' }}>{t(`items.${i}.company`)}</span>
                  <span className="w-1 h-1 rounded-full" style={{ background: 'var(--color-border)' }} aria-hidden="true" />
                  <span>{t(`items.${i}.location`)}</span>
                </div>

                <ul className="space-y-3 mb-5" aria-label="Responsibilities and achievements">
                  {exp.bullets.map((_, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start gap-3">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: 'var(--color-accent)' }}
                        aria-hidden="true"
                      />
                      <span className="text-[15px] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                        {t(`items.${i}.bullets.${bulletIdx}`)}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2" aria-label="Technologies used">
                  {(tItems.raw(`${i}.tags`) as string[]).map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-1 rounded-md"
                      style={{
                        background: 'var(--color-bg)',
                        border: '1px solid var(--color-border)',
                        color: 'var(--color-text-dim)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
