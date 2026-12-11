import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CATALOG_PROJECTS, PROJECT_I18N_MAP } from '@/data/projects';
import { getProjectsForTechnology, getTechnologyById } from '@/data/projectTechRelations';
import { PROJECT_PATH } from '@/lib/constants';
import { usePortfolioState } from '@/hooks/usePortfolioState';
import { ProjectCoverLink } from '@/components/shared/ProjectCoverLink';

export function Projects() {
  const { t } = useTranslation('pages');
  const { t: tp } = useTranslation('projects');
  const { t: tc } = useTranslation('common');
  const reducedMotion = useReducedMotion();

  const {
    projectFilterTechId,
    setProjectFilterTechId,
    carouselIndex,
    setCarouselIndex,
    carouselScrollLeft,
    setCarouselScrollLeft,
    setReturnOrigin,
  } = usePortfolioState();

  const shellRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const previousFilterRef = useRef<string | null | undefined>(undefined);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const activeFilterTech = useMemo(
    () => (projectFilterTechId ? getTechnologyById(projectFilterTechId) : undefined),
    [projectFilterTechId],
  );

  const visibleProjects = useMemo(() => {
    if (!projectFilterTechId) return CATALOG_PROJECTS;
    const filtered = getProjectsForTechnology(projectFilterTechId);
    return filtered.length > 0 ? filtered : CATALOG_PROJECTS;
  }, [projectFilterTechId]);

  const syncCarouselMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentLeft = track.scrollLeft;
    setCanPrev(currentLeft > 8);
    setCanNext(maxScroll - currentLeft > 8);

    const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-carousel-card]'));
    if (cards.length <= 1 || maxScroll <= 4) {
      setCarouselIndex(0);
      setScrollProgress(1);
      setCarouselScrollLeft(currentLeft);
      return;
    }

    const ratio = Math.min(1, Math.max(0, currentLeft / maxScroll));
    setScrollProgress(ratio);

    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - currentLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    if (maxScroll - currentLeft <= 8) {
      closestIndex = cards.length - 1;
    }

    setCarouselIndex(closestIndex);
    setCarouselScrollLeft(currentLeft);
  }, [setCarouselIndex, setCarouselScrollLeft]);

  // Restore scroll position on mount or reset cleanly when active filter changes.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const isInitialMount = previousFilterRef.current === undefined;
    const filterChanged =
      previousFilterRef.current !== undefined && previousFilterRef.current !== projectFilterTechId;
    previousFilterRef.current = projectFilterTechId;

    if (filterChanged) {
      track.scrollTo({ left: 0, behavior: 'instant' });
      setCarouselIndex(0);
      setCarouselScrollLeft(0);
    } else if (isInitialMount && carouselScrollLeft > 0) {
      track.scrollTo({ left: carouselScrollLeft, behavior: 'instant' });
    }

    const raf = requestAnimationFrame(syncCarouselMetrics);
    return () => cancelAnimationFrame(raf);
  }, [
    carouselScrollLeft,
    projectFilterTechId,
    setCarouselIndex,
    setCarouselScrollLeft,
    syncCarouselMetrics,
  ]);

  useEffect(() => {
    window.addEventListener('resize', syncCarouselMetrics);
    return () => window.removeEventListener('resize', syncCarouselMetrics);
  }, [syncCarouselMetrics]);

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const track = trackRef.current;
      if (!track) return;
      const firstCard = track.querySelector<HTMLElement>('[data-carousel-card]');
      const styles = getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 24;
      const step = (firstCard?.getBoundingClientRect().width ?? 360) + gap;
      track.scrollBy({
        left: direction * step,
        behavior: reducedMotion ? 'instant' : 'smooth',
      });
    },
    [reducedMotion],
  );

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollByCard(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollByCard(-1);
      }
    };
    shell.addEventListener('keydown', onKeyDown);
    return () => shell.removeEventListener('keydown', onKeyDown);
  }, [scrollByCard]);

  const handleSaveBeforeCase = () => {
    setReturnOrigin('projects');
    if (trackRef.current) {
      setCarouselScrollLeft(trackRef.current.scrollLeft);
    }
  };

  const handleClearFilter = () => {
    setProjectFilterTechId(null);
    setCarouselIndex(0);
    setCarouselScrollLeft(0);
  };

  const safeIndex = Math.min(carouselIndex, Math.max(0, visibleProjects.length - 1));
  const indicatorPercent =
    visibleProjects.length <= 1
      ? 100
      : Math.max(
          (1 / visibleProjects.length) * 100,
          Math.min(
            100,
            (1 / visibleProjects.length + scrollProgress * (1 - 1 / visibleProjects.length)) * 100,
          ),
        );

  return (
    <section
      id="projects"
      className="section-container projects-section"
      aria-labelledby="projects-title"
      data-scroll-section
    >
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">{t('projectsSection.eyebrow')}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <h2 id="projects-title" className="projects-heading">
              {t('projectsSection.titlePrefix')} <span>{t('projectsSection.titleHighlight')}</span>
            </h2>
            {activeFilterTech && (
              <div className="projects-filter-pill" role="status">
                <span>{t('projectsSection.filteredBy', { tech: activeFilterTech.name })}</span>
                <button type="button" onClick={handleClearFilter} className="projects-filter-clear">
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  {t('projectsSection.clearFilter')}
                </button>
              </div>
            )}
          </div>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t('projectsSection.description')}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label={tc('actions.previousProject')}
            className="projects-nav-btn"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label={tc('actions.nextProject')}
            className="projects-nav-btn"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={shellRef}
        className="projects-carousel-shell"
        role="region"
        aria-roledescription="carousel"
        aria-label={t('projectsSection.carouselLabel')}
      >
        <div
          ref={trackRef}
          className="projects-carousel-track no-scrollbar"
          onScroll={syncCarouselMetrics}
        >
          {visibleProjects.map((project) => {
            const key = PROJECT_I18N_MAP[project.id] ?? project.id;

            return (
              <article className="project-carousel-card" key={project.id} data-carousel-card>
                <div className="project-carousel-media">
                  <ProjectCoverLink
                    project={project}
                    label={`${tc('actions.viewCase')}: ${project.title}`}
                    onNavigate={handleSaveBeforeCase}
                  />
                </div>
                <div className="project-carousel-copy">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
                    {tp(`${key}.shortType`)}
                  </p>
                  <div className="mt-5 pt-1">
                    <Link
                      className="project-carousel-cta"
                      to={PROJECT_PATH(project)}
                      onClick={handleSaveBeforeCase}
                    >
                      {tc('actions.viewCase')}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex items-center gap-6" aria-live="polite">
        <div className="projects-progress-rail" aria-hidden="true">
          <span className="projects-progress-fill" style={{ width: `${indicatorPercent}%` }} />
          <span className="projects-progress-dot" style={{ left: `${indicatorPercent}%` }} />
        </div>
        <p className="shrink-0 font-mono text-xs text-muted-foreground">
          {tc('projects.carouselCounter', {
            current: safeIndex + 1,
            total: visibleProjects.length,
          })}
        </p>
      </div>
    </section>
  );
}
