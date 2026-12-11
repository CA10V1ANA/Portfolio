import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { useReducedMotion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { CONTACT_LINKS, SOCIAL_LINKS } from '@/lib/constants';

const TERMINAL_MESSAGE = "let's build something great!";

export function Contact() {
  const { t } = useTranslation('pages');
  const { t: tc } = useTranslation('common');
  const reducedMotion = useReducedMotion();
  const terminalRef = useRef<HTMLDivElement>(null);
  const hasTypedRef = useRef(false);
  const [typedLength, setTypedLength] = useState(() =>
    reducedMotion ? TERMINAL_MESSAGE.length : 0,
  );

  useEffect(() => {
    if (reducedMotion) {
      hasTypedRef.current = true;
      setTypedLength(TERMINAL_MESSAGE.length);
      return;
    }

    if (hasTypedRef.current) return;
    const node = terminalRef.current;
    if (!node) return;

    let intervalId: number | undefined;

    const startTyping = () => {
      if (hasTypedRef.current) return;
      hasTypedRef.current = true;
      let count = 0;
      intervalId = window.setInterval(() => {
        count += 1;
        setTypedLength(count);
        if (count >= TERMINAL_MESSAGE.length && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      }, 38);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startTyping();
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [reducedMotion]);

  const socialItems = [
    {
      name: 'GitHub',
      href: SOCIAL_LINKS.github,
      icon: FaGithub,
    },
    {
      name: 'LinkedIn',
      href: SOCIAL_LINKS.linkedin,
      icon: FaLinkedin,
    },
    {
      name: 'Instagram',
      href: SOCIAL_LINKS.instagram,
      icon: FaInstagram,
    },
    {
      name: 'WhatsApp',
      href: CONTACT_LINKS.whatsapp.href,
      icon: FaWhatsapp,
      ariaLabel: tc('contact.whatsappAriaLabel'),
    },
  ];

  const displayedText = reducedMotion ? TERMINAL_MESSAGE : TERMINAL_MESSAGE.slice(0, typedLength);

  return (
    <section
      id="contact"
      className="section-container"
      aria-labelledby="contact-title"
      data-scroll-section
    >
      <div className="section-panel contact-panel">
        <div className="contact-grid">
          <div>
            <p className="eyebrow">{t('contact.eyebrow')}</p>
            <h2 id="contact-title" className="contact-title">
              {t('contact.titlePrefix')} <span>{t('contact.titleHighlight')}</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t('contact.description')}
            </p>

            <ul className="mt-7 max-w-xs space-y-2.5" aria-label={tc('footer.socialLabel')}>
              {socialItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.ariaLabel}
                      className="contact-social-pill"
                    >
                      <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>{item.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7 flex flex-col items-start gap-3">
              <a
                href={CONTACT_LINKS.email.href}
                aria-label={tc('contact.emailAriaLabel')}
                className="action-primary rounded-full px-7 py-3.5"
              >
                {t('contact.sendMessage')}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_LINKS.email.href}
                className="inline-flex min-h-10 max-w-full items-center gap-2 font-mono text-xs text-muted-foreground transition-colors [overflow-wrap:anywhere] hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <span>{CONTACT_LINKS.email.label}</span>
              </a>
            </div>
          </div>

          <div className="contact-terminal-wrap" ref={terminalRef}>
            <svg className="contact-connector" viewBox="0 0 140 160" fill="none" aria-hidden="true">
              <path d="M 0 140 H 32 C 74 140, 74 28, 128 28 H 140" />
            </svg>

            <div className="contact-terminal" role="region" aria-label="Terminal">
              <div className="contact-terminal-header" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/85" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/85" />
              </div>

              <div className="contact-terminal-body">
                <p className="font-mono text-base font-semibold text-cyan-300" aria-hidden="true">
                  &gt;_
                </p>
                <p className="mt-3 font-mono text-base leading-relaxed text-[#f4efe7] sm:text-lg">
                  <span>{displayedText}</span>
                  <span
                    className={reducedMotion ? 'contact-cursor is-static' : 'contact-cursor'}
                    aria-hidden="true"
                  >
                    |
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
