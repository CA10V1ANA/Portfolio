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
  desktopPos: string;
  cardAlign?: 'below' | 'above' | 'right';
}

export function Experience() {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [progressValue, setProgressValue] = useState(reducedMotion ? 1 : 0.12);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 82%', 'end 62%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    mass: 0.4,
    restDelta: 0.001,
  });

  const pathLength = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  useEffect(() => {
    if (reducedMotion) {
      setProgressValue(1);
      return;
    }
    const unsubscribe = smoothProgress.on('change', (latest) => {
      setProgressValue(latest);
    });
    return () => unsubscribe();
  }, [reducedMotion, smoothProgress]);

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
      threshold: 0.05,
      desktopPos: 'left-[4%] top-[73%]',
    },
    {
      id: 'rav-internship',
      title: t('experience.role.ravInternshipShort'),
      institution: schoolInternship.company,
      tag: t('experience.tags.internship'),
      period: t('experience.role.ravInternshipPeriod'),
      icon: Briefcase,
      threshold: 0.34,
      desktopPos: 'left-[22%] top-[43%]',
    },
    {
      id: 'uniateneu',
      title: `${t('experience.education.uniateneuField')} · UniAteneu`,
      institution: degree.institution,
      tag: t('experience.tags.graduation'),
      period: `${t('experience.education.uniateneuPeriod')} · ${t('experience.ongoing')}`,
      icon: GraduationCap,
      threshold: 0.62,
      desktopPos: 'left-[53%] top-[49%]',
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
      threshold: 0.84,
      desktopPos: 'right-[2%] top-[6%]',
    },
  ];

  const effectiveProgress = reducedMotion ? 1 : progressValue;

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="section-container"
      aria-labelledby="experience-title"
      data-scroll-section
    >
      <div className="section-panel trajectory-panel overflow-hidden">
        <div className="relative z-10 max-w-xl">
          <p className="eyebrow mb-4">{t('experience.eyebrow')}</p>
          <h2 id="experience-title" className="trajectory-title">
            {t('experience.title')}
            <span aria-hidden="true">.</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
            {t('experience.subtitle')}
          </p>
          <div className="mt-7">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="action-primary rounded-full px-6 py-3"
            >
              {tc('actions.viewResume')}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Desktop curved ascending timeline */}
        <div className="trajectory-desktop" aria-label={t('experience.timelineLabel')}>
          <svg
            className="trajectory-svg"
            viewBox="0 0 1000 420"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Base subtle track */}
            <path
              className="trajectory-track-base"
              d="M 75 338 C 145 292, 195 312, 240 272 C 288 228, 340 245, 405 232 C 470 218, 495 162, 575 160 C 660 158, 695 95, 768 88 C 825 82, 845 58, 845 14"
            />
            {/* Scroll-filled teal stroke */}
            <motion.path
              className="trajectory-track-fill"
              d="M 75 338 C 145 292, 195 312, 240 272 C 288 228, 340 245, 405 232 C 470 218, 495 162, 575 160 C 660 158, 695 95, 768 88 C 825 82, 845 58, 845 14"
              style={{ pathLength: reducedMotion ? 1 : pathLength }}
            />
            {/* Commit dots aligned with milestones */}
            {[
              { cx: 75, cy: 338, threshold: 0.05, isCurrent: false },
              { cx: 300, cy: 242, threshold: 0.34, isCurrent: false },
              { cx: 575, cy: 160, threshold: 0.62, isCurrent: false },
              { cx: 816, cy: 76, threshold: 0.84, isCurrent: true },
            ].map((node, index) => {
              const reached = effectiveProgress >= node.threshold;
              return (
                <g key={index}>
                  {node.isCurrent && (
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="12"
                      className={cn(
                        'transition-opacity duration-300',
                        reached ? 'fill-accent/15 stroke-accent' : 'fill-transparent stroke-border',
                      )}
                      strokeWidth="2"
                    />
                  )}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={node.isCurrent ? 6 : 6.5}
                    className={cn(
                      'transition-colors duration-300',
                      reached ? 'fill-accent' : 'fill-muted-foreground/40',
                    )}
                  />
                </g>
              );
            })}
          </svg>

          <ol className="trajectory-desktop-list">
            {milestones.map((milestone) => {
              const Icon = milestone.icon;
              const reached = effectiveProgress >= milestone.threshold;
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
        <div className="trajectory-mobile" aria-label={t('experience.timelineLabel')}>
          <svg
            className="trajectory-mobile-svg"
            viewBox="0 0 40 420"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="trajectory-track-base"
              d="M 20 12 C 30 70, 10 130, 20 190 C 30 250, 10 310, 20 408"
            />
            <motion.path
              className="trajectory-track-fill"
              d="M 20 12 C 30 70, 10 130, 20 190 C 30 250, 10 310, 20 408"
              style={{ pathLength: reducedMotion ? 1 : pathLength }}
            />
          </svg>

          <ol className="relative space-y-6 pl-12">
            {milestones.map((milestone) => {
              const Icon = milestone.icon;
              const reached = effectiveProgress >= milestone.threshold;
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
    </section>
  );
}
