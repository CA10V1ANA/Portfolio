import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { House, Menu, Moon, Sun, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NAV_PATHS } from '@/lib/constants';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';
import { LanguageSelector } from '@/components/LanguageSelector';
import { BrandSignature } from '@/components/shared/BrandLogo';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation('common');

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      if (location.pathname === '/' && window.scrollY < 100) {
        setActiveSection('hero');
      }
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.2, 0.6] },
    );

    const observed = new Set<HTMLElement>();
    const syncSections = () => {
      for (const link of NAV_PATHS) {
        const el = document.getElementById(link.section);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      }
    };

    syncSections();
    const main = document.getElementById('main-content');
    const mutationObserver = main
      ? new MutationObserver(() => {
          syncSections();
        })
      : null;
    if (main && mutationObserver) {
      mutationObserver.observe(main, { childList: true, subtree: true });
    }

    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [isOpen]);

  useEffect(() => setIsOpen(false), [location.hash, location.pathname]);

  const isActive = (section: string) =>
    location.pathname === '/'
      ? activeSection === section
      : location.pathname.startsWith('/projetos') && section === 'projects';
  const linkClass = (section: string) =>
    cn(
      'rounded-sm px-2 py-2 text-sm transition-colors hover:text-foreground',
      isActive(section)
        ? 'text-foreground font-semibold after:ml-2 after:text-accent after:content-["•"]'
        : 'text-muted-foreground',
    );

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors',
        scrolled || isOpen
          ? 'border-border bg-background/95 backdrop-blur-md'
          : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-5 sm:px-8 lg:px-10">
        <Link
          to="/"
          className="inline-flex items-center py-1 transition-opacity hover:opacity-85"
          aria-label={t('a11y.homeLink')}
          onClick={() => setIsOpen(false)}
        >
          <BrandSignature />
        </Link>

        <nav className="hidden items-center gap-2 lg:flex" aria-label={t('a11y.mainNav')}>
          {NAV_PATHS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn('inline-flex items-center gap-1.5', linkClass(link.section))}
              aria-current={isActive(link.section) ? 'location' : undefined}
              aria-label={link.key === 'home' ? t('a11y.goHome') : undefined}
            >
              {link.key === 'home' && <House className="h-3.5 w-3.5" aria-hidden="true" />}
              {t(`nav.${link.key}`)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <LanguageSelector />
          <button
            type="button"
            onClick={(event) => {
              const bounds = event.currentTarget.getBoundingClientRect();
              toggleTheme({ x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 });
            }}
            aria-label={theme === 'dark' ? t('theme.light') : t('theme.dark')}
            className="theme-toggle flex h-11 w-11 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            aria-label={isOpen ? t('a11y.closeMenu') : t('a11y.openMenu')}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-md border border-border lg:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label={t('a11y.mobileNav')}
          className="border-t border-border bg-background px-6 pb-5 pt-3 lg:hidden"
        >
          {NAV_PATHS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={cn('flex min-h-11 items-center gap-2 py-3', linkClass(link.section))}
              aria-current={isActive(link.section) ? 'location' : undefined}
              aria-label={link.key === 'home' ? t('a11y.goHome') : undefined}
            >
              {link.key === 'home' && <House className="h-4 w-4" aria-hidden="true" />}
              {t(`nav.${link.key}`)}
            </Link>
          ))}
        </nav>
      )}
      <span
        className="scroll-progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </header>
  );
}
