import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Briefcase, Code2, GraduationCap } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { EDUCATION } from '@/data/education';
import { EXPERIENCE } from '@/data/experience';
import { PERSONAL_INFO } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface TimelineMilestone {
  id: string;
  title: string;
  institution: string;
  tag: string;
  period: string;
  detail?: string;
  current?: boolean;
  icon: typeof Code2;
  threshold: number;
  dotLeft: string;
  dotTop: string;
  desktopPos: string;
}

const DESKTOP_CURVE_PATH =
  'M 72 265 C 155 265, 210 198, 295 198 C 390 198, 445 138, 535 138 C 610 138, 625 56, 690 56';

const MOBILE_CURVE_PATH = 'M 20 12 C 30 70, 10 130, 20 190 C 30 250, 10 310, 20 408';

export function Experience() {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const [desktopProgress, setDesktopProgress] = useState(reducedMotion ? 1 : 0);
  const [mobileProgress, setMobileProgress] = useState(reducedMotion ? 1 : 0.12);

  // Desktop sticky runway: locks below the 80px header, fills 0 -> 1 over the
  // first 86% of the pinned runway, and holds briefly at 04/04 before unpinning.
  const { scrollYProgress: desktopScrollY } = useScroll({
    target: sectionRef,
    offset: ['start 80px', 'end end'],
  });

  const desktopSmooth = useSpring(desktopScrollY, {
    stiffness: 220,
    damping: 32,
    mass: 0.35,
    restDelta: 0.001,
  });

  const desktopClamped = useTransform(desktopSmooth, [0, 0.86], [0, 1], { clamp: true });

  // Mobile natural scroll progress.
  const { scrollYProgress: mobileScrollY } = useScroll({
    target: mobileRef,
    offset: ['start 80%', 'end 65%'],
  });

  const mobileSmooth = useSpring(mobileScrollY, {
    stiffness: 190,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  });

  const mobilePathLength = useTransform(mobileSmooth, [0, 1], [0.06, 1]);

  useEffect(() => {
    if (reducedMotion) {
      setDesktopProgress(1);
      setMobileProgress(1);
      return;
    }
    const unsubDesktop = desktopClamped.on('change', (latest) => setDesktopProgress(latest));
    const unsubMobile = mobileSmooth.on('change', (latest) => setMobileProgress(latest));
    return () => {
      unsubDesktop();
      unsubMobile();
    };
  }, [desktopClamped, mobileSmooth, reducedMotion]);

  const currentRole = EXPERIENCE[0];
  const schoolInternship = EXPERIENCE[1];
  const degree = EDUCATION[0];
  const technical = EDUCATION[1];

  const milestones: TimelineMilestone[] = [
    {
      id: 'marwin',
      title: t('experience.education.marwinField'),
      institution: technical.institution,
      tag: t('experience.tags.education'),
      period: `${technical.startDate} — ${technical.endDate}`,
      icon: Code2,
      threshold: 0.02,
      dotLeft: '7.2%',
      dotTop: '67.95%',
      desktopPos: 'left-[2%] top-[74%]',
    },
    {
      id: 'rav-internship',
      title: t('experience.role.ravInternshipShort'),
      institution: schoolInternship.company,
      tag: t('experience.tags.internship'),
      period: t('experience.role.ravInternshipPeriod'),
      icon: Briefcase,
      threshold: 0.35,
      dotLeft: '29.5%',
      dotTop: '50.77%',
      desktopPos: 'left-[8%] bottom-[57%]',
    },
    {
      id: 'uniateneu',
      title: `${t('experience.education.uniateneuField')} · UniAteneu`,
      institution: degree.institution,
      tag: t('experience.tags.graduation'),
      period: `${t('experience.education.uniateneuPeriod')} · ${t('experience.ongoing')}`,
      icon: GraduationCap,
      threshold: 0.71,
      dotLeft: '53.5%',
      dotTop: '35.38%',
      desktopPos: 'left-[43%] top-[43%]',
    },
    {
      id: 'rav-current',
      title: t('experience.role.ravShortTitle'),
      institution: currentRole.company,
      tag: t('experience.tags.work'),
      period: `${t('experience.role.ravPeriod')} — ${t('experience.current')}`,
      detail: currentRole.technologies?.slice(0, 4).join(' · '),
      current: true,
      icon: Code2,
      threshold: 0.96,
      dotLeft: '69%',
      dotTop: '14.36%',
      desktopPos: 'left-[72.5%] top-[2%]',
    },
  ];

  const effectiveDesktop = reducedMotion ? 1 : desktopProgress;
  const effectiveMobile = reducedMotion ? 1 : mobileProgress;
  const reachedDesktopCount = milestones.reduce(
    (count, item) => (effectiveDesktop >= item.threshold ? count + 1 : count),
    0,
  );
  const activeStep = Math.max(1, reachedDesktopCount);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="trajectory-section"
      aria-labelledby="experience-title"
    >
      <div className="trajectory-sticky-stage">
        <div className="section-container trajectory-container !py-6 lg:!py-4" data-scroll-section>
          <div className="section-panel trajectory-panel overflow-hidden">
            <div className="trajectory-header">
              <div className="relative z-10 max-w-xl">
                <p className="eyebrow mb-2.5">{t('experience.eyebrow')}</p>
                <h2 id="experience-title" className="trajectory-title">
                  {t('experience.title')}
                  <span aria-hidden="true">.</span>
                </h2>
                <p className="mt-2.5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {t('experience.subtitle')}
                </p>
                <div className="mt-5">
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-primary rounded-full px-6 py-3"
                  >
                    {tc('actions.viewResume')}
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="trajectory-scroll-meta hidden lg:flex" aria-hidden="true">
                <span className="font-mono text-xs tabular-nums text-accent">
                  {String(activeStep).padStart(2, '0')} /{' '}
                  {String(milestones.length).padStart(2, '0')}
                </span>
                <span className="font-mono text-[0.7rem] text-muted-foreground">
                  {t('experience.scrollHint')}
                </span>
              </div>
            </div>

            {/* Desktop curved ascending timeline */}
            <div className="trajectory-desktop" aria-label={t('experience.timelineLabel')}>
              <svg
                className="trajectory-svg"
                viewBox="0 0 1000 390"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path className="trajectory-track-base" d={DESKTOP_CURVE_PATH} />
                <motion.path
                  className="trajectory-track-fill"
                  d={DESKTOP_CURVE_PATH}
                  style={{ pathLength: reducedMotion ? 1 : desktopClamped }}
                />
              </svg>

              {/* Crisp circular commit dots positioned directly on the curve, unobstructed by cards */}
              <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
                {milestones.map((milestone) => {
                  const reached = effectiveDesktop >= milestone.threshold;
                  return (
                    <span
                      key={`dot-${milestone.id}`}
                      style={{ left: milestone.dotLeft, top: milestone.dotTop }}
                      className={cn(
                        'trajectory-commit-dot',
                        milestone.current && 'is-head',
                        reached && 'is-reached',
                      )}
                    >
                      <span className="trajectory-commit-dot-core" />
                    </span>
                  );
                })}
              </div>

              <ol className="trajectory-desktop-list">
                {milestones.map((milestone) => {
                  const Icon = milestone.icon;
                  const reached = effectiveDesktop >= milestone.threshold;
                  return (
                    <li
                      key={milestone.id}
                      className={cn(
                        'trajectory-node-card',
                        milestone.desktopPos,
                        milestone.current && 'is-current',
                        reached && 'is-reached',
                      )}
                    >
                      <span className="trajectory-icon-box" aria-hidden="true">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-sm font-semibold leading-snug text-foreground xl:text-[0.95rem]">
                            {milestone.title}
                          </h3>
                          {milestone.current && (
                            <span className="rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[0.65rem] font-medium text-accent">
                              {t('experience.current')}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 font-mono text-xs text-accent">/ {milestone.tag}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {milestone.institution} · {milestone.period}
                        </p>
                        {milestone.detail && (
                          <p className="mt-1.5 font-mono text-[0.68rem] text-muted-foreground">
                            {milestone.detail}
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Mobile curved vertical timeline */}
            <div
              ref={mobileRef}
              className="trajectory-mobile"
              aria-label={t('experience.timelineLabel')}
            >
              <svg
                className="trajectory-mobile-svg"
                viewBox="0 0 40 420"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path className="trajectory-track-base" d={MOBILE_CURVE_PATH} />
                <motion.path
                  className="trajectory-track-fill"
                  d={MOBILE_CURVE_PATH}
                  style={{ pathLength: reducedMotion ? 1 : mobilePathLength }}
                />
              </svg>

              <ol className="relative space-y-6 pl-12">
                {milestones.map((milestone) => {
                  const Icon = milestone.icon;
                  const reached = effectiveMobile >= milestone.threshold * 0.85;
                  return (
                    <li
                      key={milestone.id}
                      className={cn(
                        'trajectory-mobile-item',
                        milestone.current && 'is-current',
                        reached && 'is-reached',
                      )}
                    >
                      <span className="trajectory-mobile-dot" aria-hidden="true" />
                      <div className="flex items-start gap-3">
                        <span className="trajectory-icon-box shrink-0" aria-hidden="true">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-semibold leading-snug text-foreground">
                              {milestone.title}
                            </h3>
                            {milestone.current && (
                              <span className="rounded-full bg-primary/15 px-2 py-0.5 font-mono text-[0.65rem] font-medium text-accent">
                                {t('experience.current')}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 font-mono text-xs text-accent">/ {milestone.tag}</p>
                          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                            {milestone.institution} · {milestone.period}
                          </p>
                          {milestone.detail && (
                            <p className="mt-1.5 font-mono text-[0.68rem] text-muted-foreground">
                              {milestone.detail}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
