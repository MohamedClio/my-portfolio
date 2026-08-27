'use client';

import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { education } from '@/lib/data';
import { useTranslations } from 'next-intl';

export default function Education() {
  const tEd = useTranslations('Education');
  return (
    <>
      {/* Education Section */}
      <section
        className="py-16 px-5 sm:px-8"
        aria-label="Education background"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mb-10"
          >
            <span className="section-label">{tEd('label')}</span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold mt-2"
              style={{ color: 'var(--color-text)' }}
            >
              {tEd('title')}
            </h2>
          </motion.div>

          {education.map((edu, i) => (
            <motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl p-7"
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
              }}
              aria-label={`${edu.degree} in ${edu.field}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: 'oklch(68% 0.24 275 / 0.1)',
                      border: '1px solid oklch(68% 0.24 275 / 0.2)',
                    }}
                    aria-hidden="true"
                  >
                    <GraduationCap className="w-6 h-6" style={{ color: 'var(--color-accent)' }} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base mb-0.5" style={{ color: 'var(--color-text)' }}>
                      {tEd(`items.${i}.degree`)}
                    </h3>
                    <p className="text-sm font-medium mb-0.5" style={{ color: 'var(--color-accent-light)' }}>
                      {tEd(`items.${i}.field`)}
                    </p>
                    <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                      {tEd(`items.${i}.institution`)}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xs font-mono px-2.5 py-1 h-fit rounded-full shrink-0"
                  style={{
                    background: 'var(--color-bg)',
                    border: '1px solid var(--color-border)',
                    color: 'var(--color-text-muted)',
                  }}
                >
                  {tEd(`items.${i}.period`)}
                </span>
              </div>

              {/* Highlights */}
              <div className="mt-5 pt-5" style={{ borderTop: '1px solid var(--color-border)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen
                    className="w-4 h-4"
                    style={{ color: 'var(--color-text-dim)' }}
                    aria-hidden="true"
                  />
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-text-dim)' }}>
                    Focus Areas
                  </span>
                </div>
                <ul className="space-y-1.5" aria-label="Education focus areas">
                  {edu.highlights.map((h, hi) => (
                    <li key={hi} className="flex gap-2.5 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                        style={{ background: 'var(--color-accent)' }}
                        aria-hidden="true"
                      />
                      {tEd(`items.${i}.highlights.${hi}`)}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
}
