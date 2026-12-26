import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AicLogo } from './AicLogo';
import { InstitutionLogoBadge } from './InstitutionLogo';
import { resolvePrimaryInstitutionLogo } from '../data/bookCovers';
import {
  GENERAL_INFO_LINES,
  LEGAL_REGISTRIES,
  NAV_ITEMS,
  SITE_IDENTITY,
  type SectionId,
} from '../data/siteContent';

interface FooterProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

export function Footer({ activeSection, onSelectSection }: FooterProps) {
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTopButton(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-aic-footer text-white">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-6 lg:px-8 pt-12 pb-10 sm:pt-14 sm:pb-12">
          {/* Brand lockup nel piè di pagina */}
          <div className="flex items-start gap-5">
            <AicLogo variant="footer" />
            <div className="min-w-0">
              <div className="font-sans font-bold uppercase text-[20px] sm:text-[23px] leading-[1.15] tracking-[0.015em] text-white">
                AIC ATTIVITÀ INTELLETTIVE CREATIVE
              </div>
              <div className="mt-1.5 font-sans font-bold uppercase text-[14px] sm:text-[15px] tracking-[0.03em] text-white">
                DI LUCA FALACE
              </div>
            </div>
          </div>

          <p className="mt-5 font-sans font-bold uppercase text-[12px] sm:text-[12.5px] leading-[1.5] tracking-[0.035em] text-white/95 max-w-[60ch]">
            {SITE_IDENTITY.footerOwnership}
          </p>

          {/* Colonne informative: Registri legali e Informazioni generali */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <section
              aria-labelledby="footer-registri-title"
              className="lg:col-span-6"
            >
              <h2
                id="footer-registri-title"
                className="font-sans font-bold uppercase text-[16px] sm:text-[17px] tracking-[0.03em] text-white mb-5"
              >
                REGISTRI LEGALI E ENTI DI TUTELA
              </h2>
              <ul role="list" className="space-y-4 text-[15.5px] leading-[1.55] text-white/90">
                {LEGAL_REGISTRIES.map((reg) => {
                  const logo = resolvePrimaryInstitutionLogo(reg.entity);
                  return (
                    <li key={reg.id} className="flex items-start gap-3">
                      {logo && (
                        <InstitutionLogoBadge
                          logo={logo}
                          size="sm"
                          className="mt-0.5 border-white/25"
                        />
                      )}
                      <div className="min-w-0">
                        <strong className="font-bold text-white">{reg.entity}</strong>
                        {' — '}
                        <span>{reg.description}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section
              aria-labelledby="footer-info-title"
              className="lg:col-span-6"
            >
              <h2
                id="footer-info-title"
                className="font-sans font-bold uppercase text-[16px] sm:text-[17px] tracking-[0.03em] text-white mb-5"
              >
                INFORMAZIONI GENERALI
              </h2>
              <ul role="list" className="space-y-4 text-[15.5px] leading-[1.55] text-white/90">
                {GENERAL_INFO_LINES.map((line, index) => (
                  <li key={index}>
                    {line.strongPrefix && (
                      <strong className="font-bold text-white">
                        {line.strongPrefix}
                      </strong>
                    )}
                    {line.text}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-11 pt-7 border-t border-white/25 text-center space-y-2.5">
            <p className="text-[14.5px] sm:text-[15.5px] font-bold text-white leading-[1.45]">
              {SITE_IDENTITY.copyright}
            </p>
            <p className="text-[14px] sm:text-[15px] text-white/85 leading-[1.5] max-w-[56ch] mx-auto">
              {SITE_IDENTITY.footerTagline}
            </p>
          </div>
        </div>

        {/* Barra rapida inferiore scura fedele allo screenshot */}
        <nav
          aria-label="Navigazione rapida del piè di pagina"
          className="bg-aic-bottom-bar border-t border-white/10"
        >
          <div className="max-w-[1160px] mx-auto px-3 sm:px-6 lg:px-8 h-[42px] flex items-center justify-start sm:justify-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`relative h-full inline-flex items-center text-[11.5px] sm:text-[12.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'font-bold text-white'
                      : 'font-normal text-white/75 hover:text-white'
                  }`}
                >
                  {item.navLabel}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-[8px] left-0 right-0 h-[1.5px] bg-white"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </footer>

      {/* Pulsante torna in alto fedele allo screenshot */}
      {showTopButton && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Torna all'inizio della pagina"
          className="fixed right-4 bottom-14 sm:right-6 sm:bottom-14 z-30 inline-flex items-center gap-1.5 bg-white text-aic-blue font-bold text-[14px] px-4 py-2 rounded-[4px] border border-aic-line shadow-md hover:bg-aic-surface transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aic-blue"
        >
          <ArrowUp className="w-3.5 h-3.5" strokeWidth={2.5} />
          Inizio
        </button>
      )}
    </>
  );
}
