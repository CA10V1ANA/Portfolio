import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, GitBranch } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  BRANCHES,
  TECHNOLOGIES,
  type PortfolioTechnology,
  type StackBranch,
} from '@/data/technologies';
import { PROJECT_I18N_MAP } from '@/data/projects';
import { getProjectsForTechnology } from '@/data/projectTechRelations';
import { PROJECT_PATH } from '@/lib/constants';
import { usePortfolioState } from '@/hooks/usePortfolioState';
import { cn } from '@/lib/utils';

const technologyIndex = (technology: PortfolioTechnology) =>
  TECHNOLOGIES.findIndex((item) => item.id === technology.id);

export function Skills() {
  const {
    selectedTechId,
    setSelectedTechId,
    setProjectFilterTechId,
    setCarouselIndex,
    setCarouselScrollLeft,
    setReturnOrigin,
  } = usePortfolioState();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [manualUntil, setManualUntil] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const reducedMotion = useReducedMotion();
  const { t } = useTranslation('stack');
  const { t: tc } = useTranslation('common');
  const { t: tp } = useTranslation('projects');

  const activeIndex = useMemo(() => {
    const found = TECHNOLOGIES.findIndex((item) => item.id === selectedTechId);
    return found >= 0 ? found : 0;
  }, [selectedTechId]);

  const active = TECHNOLOGIES[activeIndex];
  const activeBranch = BRANCHES.find((item) => item.id === active.branch)!;
  const activeBranchIndex = BRANCHES.findIndex((item) => item.id === active.branch);
  const branchItems = useMemo(
    () => TECHNOLOGIES.filter((item) => item.branch === active.branch),
    [active.branch],
  );
  const branchIndex = branchItems.findIndex((item) => item.id === active.id);
  const previous = branchItems[(branchIndex - 1 + branchItems.length) % branchItems.length];
  const next = branchItems[(branchIndex + 1) % branchItems.length];
  const relatedProjects = useMemo(() => getProjectsForTechnology(active.id), [active.id]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || reducedMotion || hovered || focused || hidden) return;
    const delay = Math.max(8000, manualUntil - Date.now());
    const timer = window.setTimeout(() => {
      const nextTech = TECHNOLOGIES[technologyIndex(next)];
      if (nextTech) setSelectedTechId(nextTech.id);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    focused,
    hidden,
    hovered,
    inView,
    manualUntil,
    next,
    reducedMotion,
    setSelectedTechId,
  ]);

  function select(index: number) {
    const target = TECHNOLOGIES[index];
    if (!target) return;
    setSelectedTechId(target.id);
    setManualUntil(Date.now() + 12000);
  }

  function selectBranch(branchId: StackBranch) {
    const first = TECHNOLOGIES.findIndex((technology) => technology.branch === branchId);
    if (first >= 0) select(first);
  }

  function handleViewInCarousel() {
    setProjectFilterTechId(active.id);
    setCarouselIndex(0);
    setCarouselScrollLeft(0);
    const target = document.getElementById('projects');
    if (target) {
      let top = 0;
      let node: HTMLElement | null = target;
      while (node) {
        top += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 80;
      window.scrollTo({
        top: Math.max(0, top - offset),
        behavior: reducedMotion ? 'instant' : 'smooth',
      });
    }
  }

  const orbitNodes = [previous, active, next];
  const paused = Boolean(reducedMotion || hidden || hovered || focused);
  const branchStart = 125 + activeBranchIndex * 250;
  const branchLabel = t(`branches.${active.branch}`);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="border-y border-border bg-card/50"
      aria-labelledby="stack-title"
      data-scroll-section
    >
      <div className="section-container">
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2 id="stack-title" className="page-title">
            {t('title')}
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            {t('introduction')}
          </p>
        </div>

        <div
          className={cn('stack-board', paused && 'is-paused')}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null))
              setFocused(false);
          }}
        >
          <div className="stack-main" aria-label={t('mainBranch')}>
            <span className="stack-main-mark">
              <GitBranch size={16} aria-hidden="true" /> main
            </span>
            <strong>{t('mainTitle')}</strong>
            <span className="stack-merge" aria-hidden="true">
              merge
            </span>
          </div>

          <svg
            className="stack-branches"
            viewBox="0 0 1000 150"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M500 0 C500 55 125 30 125 145" />
            <path d="M500 0 C500 70 375 55 375 145" />
            <path d="M500 0 C500 70 625 55 625 145" />
            <path d="M500 0 C500 55 875 30 875 145" />
          </svg>

          <div className="stack-branches-list" role="group" aria-label={t('branchSelector')}>
            {BRANCHES.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === active.branch;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectBranch(item.id)}
                  aria-pressed={isActive}
                  className={cn('stack-branch', isActive && 'is-active')}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{t(`branches.${item.id}`)}</span>
                  <code>{item.gitLabel}</code>
                </button>
              );
            })}
          </div>

          <svg
            className="stack-orbit-bridge"
            viewBox="0 0 1000 72"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={`M ${branchStart} 0 C ${branchStart} 42 500 20 500 72`} />
          </svg>

          <div className="stack-detail">
            <div
              className="stack-orbit"
              role="group"
              aria-label={`${t('technologySelector')}: ${branchLabel}`}
            >
              <svg
                className="stack-orbit-cable"
                viewBox="0 0 1000 220"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M 145 104 C 280 104 350 104 500 104 C 650 104 720 104 855 104" />
              </svg>
              {orbitNodes.map((technology, position) => {
                const Icon = technology.icon;
                const isActive = position === 1;
                return (
                  <button
                    key={`orbit-slot-${position}`}
                    type="button"
                    className={cn('stack-node', isActive && 'is-head')}
                    onClick={() => select(technologyIndex(technology))}
                    aria-label={tc('a11y.selectTech', { name: technology.name })}
                    aria-pressed={isActive}
                  >
                    {isActive && <span className="head-label">● {t('head')}</span>}
                    <span
                      key={technology.id}
                      className={cn('stack-node-icon', isActive && 'stack-node-enter')}
                    >
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="stack-node-name">{technology.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="stack-active-copy" aria-live="polite">
              <p className="eyebrow">{activeBranch.gitLabel} → main</p>
              <h3>{active.name}</h3>
              <p>{branchLabel}</p>
              <p className="stack-context">{t(`tech.${active.id}`)}</p>
            </div>

            <div
              className="stack-tech-list"
              role="group"
              aria-label={`${t('technologySelector')}: ${branchLabel}`}
            >
              {branchItems.map((technology) => (
                <button
                  type="button"
                  key={technology.id}
                  onClick={() => select(technologyIndex(technology))}
                  aria-pressed={technology.id === active.id}
                  className="tech-chip"
                >
                  {technology.name}
                </button>
              ))}
            </div>

            <div className="stack-projects-panel" aria-live="polite">
              <div className="stack-projects-header">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h4 className="font-display text-base font-semibold text-foreground sm:text-lg">
                    {t('relatedProjects.title', { tech: active.name })}
                  </h4>
                  {relatedProjects.length > 0 && (
                    <span className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-xs text-muted-foreground">
                      {relatedProjects.length}
                    </span>
                  )}
                </div>

                {relatedProjects.length > 0 && (
                  <button
                    type="button"
                    onClick={handleViewInCarousel}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-accent/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-accent transition-colors hover:border-accent hover:bg-primary hover:text-primary-foreground"
                  >
                    {t('relatedProjects.viewInCarousel')}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {relatedProjects.length > 0 ? (
                <ul key={active.id} className="stack-projects-grid">
                  {relatedProjects.map((project) => {
                    const i18nKey = PROJECT_I18N_MAP[project.id] ?? project.id;
                    return (
                      <li key={project.id} className="stack-project-item">
                        <div className="min-w-0">
                          <p className="font-mono text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                            {tp(`${i18nKey}.shortType`)}
                          </p>
                          <p className="mt-1 font-display text-base font-semibold text-foreground">
                            {project.title}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                            {tp(`${i18nKey}.subtitle`)}
                          </p>
                        </div>
                        <Link
                          to={PROJECT_PATH(project)}
                          onClick={() => setReturnOrigin('skills')}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-foreground"
                        >
                          {tc('actions.viewCase')}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p key={active.id} className="stack-projects-empty">
                  {t('relatedProjects.empty', { tech: active.name })}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
