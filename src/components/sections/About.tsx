import { GitBranch, Laptop, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function About() {
  const { t } = useTranslation('pages');

  return (
    <section
      id="about"
      className="section-container"
      aria-labelledby="about-title"
      data-scroll-section
    >
      <div className="about-grid">
        <div className="order-1">
          <p className="eyebrow mb-4">{t('about.eyebrow')}</p>
          <h2 id="about-title" className="about-title">
            {t('about.titlePrefix')}
            <br />
            <span>{t('about.titleHighlight')}</span>
          </h2>
          <div className="mt-7 max-w-xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-8">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
          </div>

          <ul className="mt-9 space-y-4">
            <li className="flex items-center gap-3.5 text-sm font-medium text-foreground sm:text-base">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-accent">
                <Laptop className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>{t('about.highlightFullStack')}</span>
            </li>
            <li className="flex items-center gap-3.5 text-sm font-medium text-foreground sm:text-base">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-accent">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>{t('about.highlightTechLead')}</span>
            </li>
          </ul>
        </div>

        <div className="about-terminal-wrap order-2">
          <svg
            className="about-terminal-branch"
            viewBox="0 0 120 380"
            fill="none"
            aria-hidden="true"
          >
            <path d="M110 24H48C26 24 14 38 14 62V328C14 344 26 356 42 356H74C92 356 102 344 102 326V296" />
            <circle cx="14" cy="356" r="4.5" className="fill-accent" />
            <circle cx="102" cy="296" r="4.5" className="fill-accent" />
          </svg>

          <div className="about-terminal" aria-hidden="true">
            <div className="about-terminal-header">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full border border-foreground/40" />
                <span className="h-2.5 w-2.5 rounded-full border border-foreground/40" />
                <span className="h-2.5 w-2.5 rounded-full border border-foreground/40" />
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <GitBranch className="h-3.5 w-3.5 text-accent" />
                dev-viana/caio-viana
              </span>
            </div>

            <div className="about-terminal-body">
              <p className="font-mono text-sm font-medium text-foreground">
                <span className="text-accent">&gt;</span> dev --profile
              </p>
              <p className="mt-2 border-l border-border pl-3 font-mono text-xs text-muted-foreground">
                {t('about.terminalCaption')}
              </p>
              <dl className="mt-4 space-y-2.5 font-mono text-xs sm:text-[0.8125rem]">
                <div className="about-tree-row">
                  <dt className="text-muted-foreground">{t('about.terminalStackLabel')}</dt>
                  <dd className="text-foreground">React · Angular · Java · Spring</dd>
                </div>
                <div className="about-tree-row">
                  <dt className="text-muted-foreground">{t('about.terminalFocusLabel')}</dt>
                  <dd className="text-foreground">{t('about.terminalFocusValue')}</dd>
                </div>
                <div className="about-tree-row">
                  <dt className="text-muted-foreground">{t('about.terminalBaseLabel')}</dt>
                  <dd className="text-foreground">Fortaleza, CE</dd>
                </div>
                <div className="about-tree-row is-last">
                  <dt className="text-muted-foreground">{t('about.terminalEducationLabel')}</dt>
                  <dd className="text-foreground">{t('about.terminalEducationValue')}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
