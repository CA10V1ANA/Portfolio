import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  Headphones,
  Layers,
  SlidersHorizontal,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CATALOG_PROJECTS, PROJECTS, PROJECT_I18N_MAP } from '@/data/projects';
import { PROJECT_PATH } from '@/lib/constants';
import { ProjectVisual } from '@/components/shared/ProjectVisual';
import { CaseMediaSlot } from '@/components/shared/CaseMediaSlot';

interface CasePoint {
  title: string;
  description: string;
}

function splitTitleAccent(title: string): { prefix: string; accent: string } {
  const parts = title.trim().split(/\s+/);
  if (parts.length <= 1) return { prefix: '', accent: title };
  const accent = parts.pop() ?? '';
  return { prefix: parts.join(' '), accent };
}

export function ProjectPage() {
  const { slug } = useParams();
  const projects = CATALOG_PROJECTS;
  const navigate = useNavigate();
  const catalogIndex = projects.findIndex((item) => item.id === slug);
  const project =
    catalogIndex >= 0 ? projects[catalogIndex] : PROJECTS.find((item) => item.id === slug);
  const { t: tc } = useTranslation('common');
  const { t: tp } = useTranslation('projects');

  useEffect(() => {
    if (catalogIndex < 0) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable)
        return;
      if (event.key === 'ArrowLeft')
        navigate(PROJECT_PATH(projects[(catalogIndex - 1 + projects.length) % projects.length]));
      if (event.key === 'ArrowRight')
        navigate(PROJECT_PATH(projects[(catalogIndex + 1) % projects.length]));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [catalogIndex, navigate, projects]);

  if (!project) {
    return (
      <section className="section-container page-section" aria-labelledby="missing-project-title">
        <Link className="case-back-link mb-8" to="/#projects">
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          {tc('actions.backToProjects')}
        </Link>
        <p className="eyebrow">{tc('projects.label')}</p>
        <h1 id="missing-project-title" className="page-title">
          {tc('error.projectNotFound')}
        </h1>
        <Link className="text-link mt-8 inline-flex" to="/projetos/js-boy">
          {tc('actions.openJsBoy')}
        </Link>
      </section>
    );
  }

  const i18nKey = PROJECT_I18N_MAP[project.id] ?? project.id;
  const hasCatalogNav = catalogIndex >= 0;
  const previous = hasCatalogNav
    ? projects[(catalogIndex - 1 + projects.length) % projects.length]
    : undefined;
  const next = hasCatalogNav ? projects[(catalogIndex + 1) % projects.length] : undefined;

  const { prefix: titlePrefix, accent: titleAccent } = splitTitleAccent(project.title);
  const roleContext = tp(`${i18nKey}.roleContext`, {
    defaultValue: tp(`${i18nKey}.context`, { defaultValue: tp(`${i18nKey}.category`) }),
  });
  const builtIntro = tp(`${i18nKey}.builtIntro`, {
    defaultValue: tp(`${i18nKey}.description`),
  });
  const decisionsIntro = tp(`${i18nKey}.decisionsIntro`, {
    defaultValue: tp(`${i18nKey}.contribution`, { defaultValue: tp(`${i18nKey}.description`) }),
  });

  const builtItemsRaw = tp(`${i18nKey}.builtItems`, {
    returnObjects: true,
    defaultValue: [],
  });
  const decisionItemsRaw = tp(`${i18nKey}.decisionItems`, {
    returnObjects: true,
    defaultValue: [],
  });

  const builtItems: CasePoint[] = Array.isArray(builtItemsRaw) ? builtItemsRaw : [];
  const decisionItems: CasePoint[] = Array.isArray(decisionItemsRaw) ? decisionItemsRaw : [];
  const problem = tp(`${i18nKey}.problem`, { defaultValue: '' });

  const builtIcons = [Headphones, FileText];
  const decisionIcons = [Layers, SlidersHorizontal];

  return (
    <section className="section-container page-section" aria-labelledby="project-title">
      <div className="case-shell">
        <div className="project-toolbar">
          <Link
            className="case-back-link"
            to="/#projects"
            state={{ focusSectionHeading: 'projects-title', jumpAt: Date.now() }}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            {tc('actions.backToProjects')}
          </Link>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <span className="status-chip">
              <span aria-hidden="true" />
              {tp(`${i18nKey}.statusLabel`)}
            </span>

            {hasCatalogNav && previous && next && (
              <div className="flex items-center gap-3">
                <p className="font-mono text-xs tabular-nums text-muted-foreground">
                  {tc('projects.counter', {
                    current: String(catalogIndex + 1).padStart(2, '0'),
                    total: String(projects.length).padStart(2, '0'),
                  })}
                </p>
                <nav className="project-pager" aria-label={tc('a11y.projectNav')}>
                  <Link
                    to={PROJECT_PATH(previous)}
                    aria-label={tc('actions.previousProject')}
                    title={previous.title}
                  >
                    <ChevronLeft aria-hidden="true" />
                  </Link>
                  <Link
                    to={PROJECT_PATH(next)}
                    aria-label={tc('actions.nextProject')}
                    title={next.title}
                  >
                    <ChevronRight aria-hidden="true" />
                  </Link>
                </nav>
              </div>
            )}
          </div>
        </div>

        <div className="case-hero-grid">
          <div className="order-1 min-w-0">
            <h1 id="project-title" className="case-hero-title">
              {titlePrefix ? (
                <>
                  {titlePrefix}{' '}
                  <span>
                    {titleAccent}
                    {titleAccent.endsWith('.') ? '' : '.'}
                  </span>
                </>
              ) : (
                <span>{titleAccent}.</span>
              )}
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {tp(`${i18nKey}.subtitle`)}
            </p>

            <p className="mt-6 border-l-2 border-accent pl-3.5 font-mono text-xs leading-relaxed text-muted-foreground sm:text-[0.8125rem]">
              {roleContext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.demoUrl && (
                <a
                  className="action-primary rounded-full px-6 py-3"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tc('actions.viewProject')}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  className={
                    project.demoUrl
                      ? 'action-secondary rounded-full px-6 py-3'
                      : 'action-primary rounded-full px-6 py-3'
                  }
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tc('actions.viewCode')}
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}
              {project.docsUrl && (
                <a
                  className="action-secondary rounded-full px-6 py-3"
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tc('actions.viewDocs')}
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div className="case-preview-wrap order-2">
            <div className="case-preview-frame" data-media-slot="cover">
              <div className="case-preview-chrome" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="ml-auto font-mono text-[0.65rem] text-muted-foreground">
                  {project.id}
                </span>
              </div>
              <ProjectVisual project={project} variant="case" />
            </div>
          </div>
        </div>

        <div className="case-reading-surface">
          <div className="case-columns">
            <div className="case-column">
              <p className="eyebrow">01 / {tc('projects.whatIBuilt')}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {tc('projects.whatIBuilt')}
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">
                {builtIntro}
              </p>

              {builtItems.length > 0 && (
                <ul className="case-entry-list">
                  {builtItems.map((item, idx) => {
                    const Icon = builtIcons[idx % builtIcons.length];
                    const slotId = `built-${idx}`;
                    return (
                      <li key={item.title} className="case-entry" data-media-slot={slotId}>
                        <div className="flex items-start gap-4">
                          <span className="case-point-icon" aria-hidden="true">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-base font-semibold leading-snug text-foreground">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <CaseMediaSlot project={project} slot={slotId} />
                      </li>
                    );
                  })}
                </ul>
              )}

              {problem && (
                <div className="case-problem-note">
                  <p className="text-sm leading-6 text-muted-foreground">
                    <strong className="font-semibold text-foreground">
                      {tc('projects.problem')}{' '}
                    </strong>
                    {problem}
                  </p>
                </div>
              )}
            </div>

            <div className="case-column case-column-right">
              <p className="eyebrow">02 / {tc('projects.technicalDecisions')}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {tc('projects.technicalDecisions')}
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-7 text-muted-foreground">
                {decisionsIntro}
              </p>

              {decisionItems.length > 0 && (
                <ul className="case-entry-list">
                  {decisionItems.map((item, idx) => {
                    const Icon = decisionIcons[idx % decisionIcons.length];
                    const slotId = `decision-${idx}`;
                    return (
                      <li key={item.title} className="case-entry" data-media-slot={slotId}>
                        <div className="flex items-start gap-4">
                          <span className="case-point-icon" aria-hidden="true">
                            <Icon className="h-5 w-5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-base font-semibold leading-snug text-foreground">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <CaseMediaSlot project={project} slot={slotId} />
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="case-tech-block">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  {tc('projects.technologies')}
                </h3>
                <ul
                  className="mt-3.5 flex flex-wrap gap-2"
                  aria-label={tc('a11y.techOf', { name: project.title })}
                >
                  {project.technologies.map((technology) => (
                    <li className="tech-chip is-static" key={technology}>
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
