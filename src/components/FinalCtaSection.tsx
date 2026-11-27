import { FINAL_CTA_DATA, WHATSAPP_URL } from '../data/siteData';
import { Reveal } from './Reveal';

export function FinalCtaSection() {
  return (
    <section
      id="cta-final"
      className="w-full bg-[rgba(217,130,43,0.7)] py-4"
    >
      <div className="mx-auto w-full max-w-[1224px] px-4 desktop:px-0 py-6 desktop:py-[27px] flex flex-col items-center text-center">
        <div className="w-full max-w-[328px] desktop:max-w-[700px] flex flex-col items-center">
          <Reveal shimmer="loop">
            <h2 className="shimmer-target font-display text-[32px] leading-[1.3] desktop:text-[40px] desktop:leading-[1.3] text-[#2b1a14]">
              {FINAL_CTA_DATA.title}
            </h2>
          </Reveal>

          <p className="font-body text-[16px] leading-[1.75] text-black mt-4 desktop:mt-[12px]">
            {FINAL_CTA_DATA.description}
          </p>

          <Reveal
            animation="slide-left"
            loop="float"
            hover="lift"
            className="mt-6 desktop:mt-[16px]"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-[232px] h-[48px] desktop:w-[279px] desktop:h-[53px] rounded-[12px] bg-[#25d366] hover:bg-[#554743] text-white font-body text-[20px] leading-[1.3] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
            >
              {FINAL_CTA_DATA.ctaLabel}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
