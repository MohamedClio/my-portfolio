'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Menu, X, Download, Code } from 'lucide-react';
import { useTranslations } from 'next-intl';
import ThemeToggle from './ThemeToggle';
import LangToggle from './LangToggle';

const navKeys = [
  { key: 'nav_about', href: '#about' },
  { key: 'nav_skills', href: '#skills' },
  { key: 'nav_featured', href: '#featured-project' },
  { key: 'nav_projects', href: '#projects' },
  { key: 'nav_experience', href: '#experience' },
  { key: 'nav_contact', href: '#contact' },
] as const;

export default function Header() {
  const t = useTranslations('Header');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on('change', (y) => setScrolled(y > 20));
  }, [scrollY]);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    closeMenu();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'blur(0px)',
          backgroundColor: scrolled ? 'var(--color-bg-glass)' : 'transparent',
          borderBottom: scrolled ? '1px solid oklch(22% 0.03 265)' : '1px solid transparent',
          boxShadow: scrolled ? '0 1px 40px oklch(0% 0 0 / 0.4)' : 'none',
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2 group"
            aria-label="Home"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg in oklch, oklch(68% 0.24 275), oklch(72% 0.20 310))' }}
            >
              <Code className="w-4 h-4 text-white" />
            </div>
            <span
              className="font-bold text-sm tracking-tight"
              style={{ color: 'var(--color-text)' }}
            >
              Mohamed Clio
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-1" aria-label="Main Navigation">
            {navKeys.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="relative px-3 py-2 text-sm font-medium rounded-lg group transition-colors duration-200"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <span className="relative z-10 group-hover:text-[var(--color-text)] transition-colors duration-200">
                  {t(link.key)}
                </span>
                <span
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={{ background: 'var(--color-bg-card)' }}
                />
              </a>
            ))}
          </nav>

          {/* Right Section (Theme Toggle + Lang Toggle + CTA + Hamburger) */}
          <div className="flex items-center gap-3 md:gap-4">
            <LangToggle />
            <ThemeToggle />
            <a
              href="/resume.pdf"
              download
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border transition-all duration-200"
              style={{
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-accent)';
                (e.currentTarget as HTMLAnchorElement).style.background = 'oklch(68% 0.24 275 / 0.1)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--color-border)';
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
              }}
              aria-label="Download Resume"
            >
              <Download className="w-3.5 h-3.5" />
              {t('resume')}
            </a>

            <button
              className="md:hidden p-2 rounded-lg transition-colors duration-200"
              style={{ color: 'var(--color-text)' }}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="mobile-backdrop"
              className="fixed inset-0 z-40 md:hidden"
              style={{ background: 'var(--color-bg-glass)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            {/* Drawer */}
            <motion.nav
              id="mobile-menu"
              key="mobile-menu"
              className="fixed top-16 left-0 right-0 z-50 md:hidden p-4"
              style={{
                background: 'var(--color-bg-card)',
                borderBottom: '1px solid var(--color-border)',
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col space-y-1">
                {navKeys.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-2xl font-bold py-3 px-4 rounded-xl active:scale-95 transition-transform"
                    style={{ color: 'var(--color-text)' }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    {t(link.key)}
                  </motion.a>
                ))}
                <div className="mt-2 pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
                  <motion.a
                    href="/resume.pdf"
                    download
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold"
                    style={{
                      background: 'linear-gradient(135deg in oklch, var(--color-accent), var(--color-accent-2))',
                      color: '#fff',
                    }}
                    onClick={closeMenu}
                    aria-label="Download Resume"
                  >
                    <Download className="w-4 h-4" />
                    {t('resume')}
                  </motion.a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
