'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Play, ChevronRight } from 'lucide-react';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);
import type { Project } from '@/lib/types';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();

    const handleBackdropClick = (e: MouseEvent) => {
      const rect = dialog.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        onClose();
      }
    };

    dialog.addEventListener('click', handleBackdropClick);
    return () => dialog.removeEventListener('click', handleBackdropClick);
  }, [onClose]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <>
      <motion.div
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        style={{ background: 'oklch(0% 0 0 / 0.75)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <dialog
        ref={dialogRef}
        className="fixed z-[101] m-auto rounded-2xl max-w-lg w-full p-0 outline-none"
        style={{
          background: 'var(--color-bg-card)',
          border: '1px solid var(--color-border-glow)',
          boxShadow: '0 24px 80px oklch(0% 0 0 / 0.6)',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        aria-modal="true"
        aria-label={`${project.title} project details`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {/* Header */}
          <div
            className="flex items-start justify-between p-6 pb-4"
            style={{ borderBottom: '1px solid var(--color-border)' }}
          >
            <div className="flex items-center gap-3">
              <span className="text-3xl" aria-hidden="true">{project.icon}</span>
              <div>
                <h3 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                  {project.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  {project.tagline}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg transition-colors duration-150 shrink-0"
              style={{ color: 'var(--color-text-muted)' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-bg-glass)';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-muted)';
              }}
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video / Screenshot */}
          <div
            className="mx-6 mt-5 rounded-xl overflow-hidden flex items-center justify-center"
            style={{
              height: 200,
              background: 'var(--color-bg)',
              border: '1px solid var(--color-border)',
            }}
          >
            {project.videoSrc ? (
              <video
                src={project.videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                aria-label={`${project.title} demo video`}
              />
            ) : project.imageSrc ? (
              <img
                src={project.imageSrc}
                alt={`${project.title} screenshot`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-2" style={{ color: 'var(--color-text-dim)' }}>
                <Play className="w-8 h-8" />
                <p className="text-xs">Demo coming soon</p>
              </div>
            )}
          </div>

          {/* Body */}
          <div className="p-6 space-y-5">
            {/* Problem */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--color-accent)' }}>
                The Problem
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {project.problem}
              </p>
            </div>

            {/* Solution */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--color-accent)' }}>
                The Solution
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {project.solution}
              </p>
            </div>

            {/* Tech tags */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider mb-2.5" style={{ color: 'var(--color-text-dim)' }}>
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2" role="list" aria-label="Technology stack">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    role="listitem"
                    className="text-xs font-mono px-2.5 py-1 rounded-md"
                    style={{
                      background: 'var(--color-bg)',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl && project.liveUrl !== '#' && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2 px-4"
                  aria-label={`Visit ${project.title} live demo`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo
                </a>
              )}
              {project.githubUrl && project.githubUrl !== '#' && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs py-2 px-4"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </dialog>
    </>
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <motion.article
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
        whileHover={{ y: -6 }}
        className="rounded-2xl p-6 flex flex-col h-full group cursor-pointer"
        style={{
          background: 'var(--color-bg-card)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-card)',
          transition: 'border-color 0.25s, box-shadow 0.25s',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = 'oklch(68% 0.24 275 / 0.4)';
          (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-card-hover)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--color-border)';
          (e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-card)';
        }}
        aria-label={`${project.title} — ${project.tagline}`}
      >
        {/* Icon + title row */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
            style={{
              background: 'oklch(68% 0.24 275 / 0.1)',
              border: '1px solid oklch(68% 0.24 275 / 0.2)',
            }}
            aria-hidden="true"
          >
            {project.icon}
          </div>
          <div>
            <h3 className="font-bold text-base" style={{ color: 'var(--color-text)' }}>
              {project.title}
            </h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
              {project.tagline}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--color-text-muted)' }}>
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5" role="list" aria-label="Technologies">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              role="listitem"
              className="text-xs px-2 py-0.5 rounded-md"
              style={{
                background: 'var(--color-bg)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-dim)',
              }}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span
              className="text-xs px-2 py-0.5 rounded-md"
              style={{ color: 'var(--color-text-dim)' }}
            >
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* CTA */}
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
          style={{
            background: 'oklch(68% 0.24 275 / 0.08)',
            border: '1px solid oklch(68% 0.24 275 / 0.2)',
            color: 'var(--color-accent-light)',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'oklch(68% 0.24 275 / 0.15)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = 'oklch(68% 0.24 275 / 0.08)';
          }}
          aria-label={`View details for ${project.title}`}
          id={`view-details-${project.id}`}
        >
          View Details &amp; Demo
          <ChevronRight className="w-4 h-4" />
        </button>
      </motion.article>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <ProjectModal key="modal" project={project} onClose={() => setModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
