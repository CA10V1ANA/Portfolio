import { ArrowRight, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { BrandMonogram } from '@/components/shared/BrandLogo';

export function Hero() {
  const { t } = useTranslation('pages');

  return (
    <section
      id="hero"
      className="portfolio-hero relative isolate overflow-hidden border-b border-border"
    >
      <div className="hero-grid mx-auto w-full max-w-7xl">
        <div className="hero-copy">
          <p className="eyebrow mb-6">{t('home.eyebrow')}</p>
          <h1 className="hero-title">
            {t('home.titleLine1')}
            <br />
            {t('home.titleLine2Prefix')} <span>{t('home.titleHighlight')}</span>
          </h1>
          <p className="hero-description">{t('home.description')}</p>
          <div className="hero-actions">
            <Link to="/#projects" className="action-primary rounded-full px-7 py-3.5">
              {t('home.ctaProjects')} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <svg className="hero-branches" viewBox="0 0 640 420" fill="none" aria-hidden="true">
            {/* Subtle local grid lines around the visual branch */}
            <g className="hero-local-grid">
              <path d="M120 40V390M190 40V390M260 40V390M330 40V390M400 40V390M470 40V390M540 40V390" />
              <path d="M80 75H590M80 145H590M80 215H590M80 285H590M80 355H590" />
            </g>
            {/* Left horizontal branch feeding into the card */}
            <path className="hero-branch-line" d="M120 215H225" />
            {/* Right branch continuing from card and splitting upward */}
            <path className="hero-branch-line" d="M470 215H510" />
            <path
              className="hero-branch-line"
              d="M510 215V196C510 174 522 158 538 144C562 124 585 104 585 72V52"
            />
            <path className="hero-branch-line" d="M538 144V112" />
            {/* Bottom curved branch sweeping left to commit dot */}
            <path
              className="hero-branch-line"
              d="M510 215V250C510 278 492 292 462 292H312C278 292 266 306 250 326C236 344 220 355 190 355H48"
            />
            {/* Commit nodes */}
            <circle className="hero-branch-dot" cx="120" cy="215" r="5" />
            <circle className="hero-branch-dot" cx="48" cy="355" r="5" />
            <circle className="hero-branch-dot" cx="538" cy="112" r="5" />
            <circle className="hero-branch-dot" cx="585" cy="52" r="5.5" />
            <circle className="hero-branch-ring" cx="510" cy="215" r="5.5" />
          </svg>

          <div className="hero-identity">
            <div className="hero-monogram">
              <BrandMonogram imgClassName="max-w-[9.5rem]" />
            </div>
            <p className="hero-identity-branch" aria-hidden="true">
              dev/viana <span className="text-muted-foreground">→</span>{' '}
              <span className="text-accent">main</span>
            </p>
            <div className="hero-identity-divider" aria-hidden="true" />
            <p className="hero-identity-role">
              <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{t('home.roleTag')}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
