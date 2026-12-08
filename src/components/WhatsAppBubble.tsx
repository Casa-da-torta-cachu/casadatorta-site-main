import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_URL } from '../data/siteData';

const INITIAL_BUBBLE_DELAY_MS = 5000;
const FOLLOWUP_BUBBLE_DELAY_MS = 12000;

const HELP_WHATSAPP_URL = buildWhatsAppUrl(
  'Olá, vim do Site e gostaria de saber mais.'
);

type BubbleStage =
  | 'hidden-initial'
  | 'novelties'
  | 'waiting-followup'
  | 'help'
  | 'dismissed';

export function WhatsAppBubble() {
  const [stage, setStage] = useState<BubbleStage>('hidden-initial');

  useEffect(() => {
    if (stage === 'hidden-initial') {
      const timer = window.setTimeout(() => {
        setStage('novelties');
      }, INITIAL_BUBBLE_DELAY_MS);
      return () => window.clearTimeout(timer);
    }

    if (stage === 'novelties') {
      const isDesktop =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(min-width: 921px)').matches;
      if (!isDesktop) return;

      const timer = window.setTimeout(() => {
        setStage('help');
      }, FOLLOWUP_BUBBLE_DELAY_MS);
      return () => window.clearTimeout(timer);
    }

    if (stage === 'waiting-followup') {
      const timer = window.setTimeout(() => {
        setStage('help');
      }, FOLLOWUP_BUBBLE_DELAY_MS);
      return () => window.clearTimeout(timer);
    }
  }, [stage]);

  const showBubble = stage === 'novelties' || stage === 'help';

  const handleNoveltiesClick = () => {
    setStage('waiting-followup');
    const target = document.getElementById('novidades-dezembro');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCloseClick = () => {
    if (stage === 'novelties') {
      setStage('waiting-followup');
    } else {
      setStage('dismissed');
    }
  };

  return (
    <div className="fixed bottom-6 right-5 z-50 flex items-center gap-3">
      {showBubble && (
        <div
          key={stage}
          className="whatsapp-bubble-in relative flex items-center gap-1.5"
        >
          {/* Mobile-only discreet close button */}
          <button
            type="button"
            onClick={handleCloseClick}
            aria-label="Fechar aviso"
            className="desktop:hidden flex items-center justify-center w-6 h-6 rounded-full bg-white/95 text-[#6b7280] hover:text-[#2b1a14] shadow-[0_2px_8px_rgba(0,0,0,0.14)] border border-black/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          {/* Speech Bubble */}
          {stage === 'novelties' ? (
            <button
              type="button"
              onClick={handleNoveltiesClick}
              className="relative max-w-[225px] desktop:max-w-[255px] bg-white text-[#374151] font-body text-[13.5px] desktop:text-[14.5px] leading-[1.35] text-left px-4 py-3 rounded-[14px] shadow-[0_8px_28px_rgba(0,0,0,0.18)] hover:bg-[#fcf8f2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
            >
              <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[#15803d] mb-0.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full bg-[#25d366]"
                />
                Caroline
              </span>
              <span className="block">
                Confira também as nossas novidades de Dezembro!
              </span>
              <span
                aria-hidden="true"
                className="absolute top-1/2 -right-[7px] -translate-y-1/2 w-3.5 h-3.5 bg-white rotate-45 rounded-[2px] shadow-[3px_-3px_8px_rgba(0,0,0,0.04)]"
              />
            </button>
          ) : (
            <a
              href={HELP_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setStage('dismissed')}
              className="relative block max-w-[225px] desktop:max-w-[255px] bg-white text-[#374151] font-body text-[13.5px] desktop:text-[14.5px] leading-[1.35] text-left px-4 py-3 rounded-[14px] shadow-[0_8px_28px_rgba(0,0,0,0.18)] hover:bg-[#fcf8f2] transition-colors no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
            >
              <span className="flex items-center gap-1.5 text-[12px] font-semibold text-[#15803d] mb-0.5">
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full bg-[#25d366]"
                />
                Caroline
              </span>
              <span className="block">
                Tem alguma dúvida ou precisa de ajuda?
              </span>
              <span
                aria-hidden="true"
                className="absolute top-1/2 -right-[7px] -translate-y-1/2 w-3.5 h-3.5 bg-white rotate-45 rounded-[2px] shadow-[3px_-3px_8px_rgba(0,0,0,0.04)]"
              />
            </a>
          )}
        </div>
      )}

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fazer pedido pelo WhatsApp"
        title="Fale conosco pelo WhatsApp"
        className="whatsapp-pulse relative flex items-center justify-center w-[58px] h-[58px] rounded-full bg-[#25d366] text-white hover:brightness-105 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
      >
        {showBubble && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-[#ef4444] text-white font-body text-[11px] font-bold shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
          >
            1
          </span>
        )}
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16.004 3.2C8.947 3.2 3.2 8.947 3.2 16.004c0 2.307.614 4.558 1.778 6.535L3.2 28.8l6.435-1.688a12.74 12.74 0 0 0 6.369 1.692h.005c7.054 0 12.791-5.747 12.791-12.8 0-3.419-1.331-6.633-3.748-9.05A12.716 12.716 0 0 0 16.004 3.2Zm0 2.162c5.864 0 10.635 4.773 10.635 10.642 0 5.865-4.772 10.638-10.635 10.638h-.004a10.62 10.62 0 0 1-5.41-1.479l-.388-.23-4.017 1.054 1.072-3.916-.252-.402a10.59 10.59 0 0 1-1.643-5.665c0-5.869 4.775-10.642 10.642-10.642Z"
            fill="currentColor"
          />
          <path
            d="M22.297 19.654c-.266.748-1.557 1.43-2.153 1.517-.55.08-1.248.114-2.014-.127-.464-.148-1.062-.344-1.827-.674-3.213-1.388-5.312-4.626-5.473-4.84-.16-.214-1.306-1.74-1.306-3.318 0-1.579.827-2.355 1.121-2.676.294-.32.641-.401.855-.401.214 0 .428.002.615.011.197.01.462-.075.723.552.267.642.909 2.22.989 2.381.08.16.133.347.027.561-.107.214-.16.348-.321.535-.16.187-.337.418-.481.561-.16.16-.328.334-.141.655.187.321.832 1.373 1.788 2.225 1.228 1.095 2.263 1.435 2.584 1.595.32.16.508.134.695-.08.187-.214.801-.935 1.015-1.256.214-.32.428-.267.721-.16.294.107 1.871.882 2.192 1.042.32.16.534.24.614.374.08.134.08.775-.186 1.524Z"
            fill="currentColor"
          />
        </svg>
      </a>
    </div>
  );
}
