'use client';

import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { projects } from '@/lib/data';
import { useTranslations } from 'next-intl';

export default function ProjectsGrid() {
  const t = useTranslations('Projects');
  const tItems = useTranslations('Projects.items');

  return (
    <section
      id="projects"
      className="py-24 px-5 sm:px-8"
      aria-label="Other projects"
    >
      <div className="max-w-6xl mx-auto">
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
          <p className="text-base max-w-xl" style={{ color: 'var(--color-text-muted)' }}>
            {t('description')}
          </p>
        </motion.div>

        {/* Cards grid */}
        <div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Project list"
        >
          {projects.map((project, i) => {
            const localizedProject = {
              ...project,
              title: t(`items.${i}.title`),
              tagline: t(`items.${i}.tagline`),
              description: t(`items.${i}.description`),
              problem: t(`items.${i}.problem`),
              solution: t(`items.${i}.solution`),
              tags: tItems.raw(`${i}.tags`) as string[],
            };
            return (
              <div key={project.id} role="listitem">
                <ProjectCard project={localizedProject} index={i} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
