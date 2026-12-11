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
    returnOrigin,
    setReturnOrigin,
  } = usePortfolioState();

  const headingRef = useRef<HTMLHeadingElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const previousFilterRef = useRef<string | null>(projectFilterTechId);
  const pendingRestoreScrollRef = useRef<number | null>(
    returnOrigin === 'projects' && carouselScrollLeft > 0 ? carouselScrollLeft : null,
  );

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
    if (!track || pendingRestoreScrollRef.current !== null) return;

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

  // Restore carousel scroll when returning from a case opened from Projects,
  // and reset cleanly to the start whenever the active Stack filter changes.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const filterChanged = previousFilterRef.current !== projectFilterTechId;
    if (filterChanged) {
      previousFilterRef.current = projectFilterTechId;
      pendingRestoreScrollRef.current = null;
    }

    let rafInner = 0;
    const rafOuter = requestAnimationFrame(() => {
      if (filterChanged) {
        track.scrollTo({ left: 0, behavior: 'instant' });
        setCarouselIndex(0);
        setCarouselScrollLeft(0);
      } else if (pendingRestoreScrollRef.current !== null) {
        const savedLeft = pendingRestoreScrollRef.current;
        pendingRestoreScrollRef.current = null;
        track.scrollTo({ left: savedLeft, behavior: 'instant' });
      }
      rafInner = requestAnimationFrame(syncCarouselMetrics);
    });

    return () => {
      cancelAnimationFrame(rafOuter);
      cancelAnimationFrame(rafInner);
    };
  }, [projectFilterTechId, setCarouselIndex, setCarouselScrollLeft, syncCarouselMetrics]);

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
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
    });
  };

  const safeIndex = Math.min(carouselIndex, Math.max(0, visibleProjects.length - 1));
  const indicatorRatio =
    visibleProjects.length <= 1
      ? 1
      : Math.max(
          1 / visibleProjects.length,
          Math.min(
            1,
            1 / visibleProjects.length + scrollProgress * (1 - 1 / visibleProjects.length),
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
        <div className="min-w-0 max-w-2xl">
          <p className="eyebrow">{t('projectsSection.eyebrow')}</p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <h2
              ref={headingRef}
              id="projects-title"
              tabIndex={-1}
              className="projects-heading focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              {t('projectsSection.titlePrefix')} <span>{t('projectsSection.titleHighlight')}</span>
            </h2>
            {activeFilterTech && (
              <div className="projects-filter-pill" role="status">
                <span>{t('projectsSection.filteredBy', { tech: activeFilterTech.name })}</span>
                <button type="button" onClick={handleClearFilter} className="projects-filter-clear">
                  <X className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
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
                  <div className="mt-auto pt-5">
                    <Link
                      className="project-carousel-cta"
                      to={PROJECT_PATH(project)}
                      onClick={handleSaveBeforeCase}
                    >
                      {tc('actions.viewCase')}
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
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
          <span
            className="projects-progress-fill"
            style={{ transform: `scaleX(${indicatorRatio})` }}
          />
          <span
            className="projects-progress-dot-track"
            style={{ transform: `translateX(${(indicatorRatio - 1) * 100}%)` }}
          >
            <span className="projects-progress-dot" />
          </span>
        </div>
        <p className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
          {tc('projects.carouselCounter', {
            count: visibleProjects.length,
            current: safeIndex + 1,
            total: visibleProjects.length,
          })}
        </p>
      </div>
    </section>
  );
}
