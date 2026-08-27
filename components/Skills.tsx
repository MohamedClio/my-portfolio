'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

const skillCategories = [
  {
    label: 'Mobile',
    skills: ['Flutter', 'Dart', 'React Native', 'iOS', 'Android'],
    color: 'oklch(68% 0.24 275)',
  },
  {
    label: 'Web & Backend',
    skills: ['Next.js', 'React', 'TypeScript', 'Node.js', 'REST APIs'],
    color: 'oklch(72% 0.20 310)',
  },
  {
    label: 'QA & Testing',
    skills: ['Selenium', 'Appium', 'Playwright', 'Cypress', 'TestNG', 'REST Assured'],
    color: 'oklch(72% 0.18 155)',
  },
  {
    label: 'DevOps & Cloud',
    skills: ['GitHub Actions', 'Jenkins', 'Docker', 'Firebase', 'CI/CD'],
    color: 'oklch(80% 0.18 80)',
  },
  {
    label: 'AI & Integrations',
    skills: ['LLM APIs', 'OpenAI', 'RevenueCat', 'Prompt Engineering'],
    color: 'oklch(75% 0.22 35)',
  },
  {
    label: 'Management',
    skills: ['Agile / Scrum', 'Sprint Planning', 'Clockify', 'Jira', 'Team Leadership'],
    color: 'oklch(70% 0.15 230)',
  },
];

export default function Skills() {
  const t = useTranslations('Skills');
  return (
    <section
      id="skills"
      className="py-24 px-5 sm:px-8"
      aria-label="Skills and technology"
    >
      <div className="max-w-6xl mx-auto">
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
          <p className="text-base max-w-xl" style={{ color: 'var(--color-text-muted)' }}>
            {t('description')}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="rounded-2xl p-5"
              style={{
                background: 'var(--color-bg-card)',
                border: '1px solid var(--color-border)',
                transition: 'border-color 0.25s, box-shadow 0.25s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${cat.color.replace(')', ' / 0.35)')}`;
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px ${cat.color.replace(')', ' / 0.12)')}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--color-border)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: cat.color }}
                  aria-hidden="true"
                />
                <h3 className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                  {cat.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2" role="list" aria-label={`${cat.label} skills`}>
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    role="listitem"
                    className="text-xs px-2.5 py-1 rounded-lg font-medium"
                    style={{
                      background: `${cat.color.replace(')', ' / 0.08)')}`,
                      border: `1px solid ${cat.color.replace(')', ' / 0.2)')}`,
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
