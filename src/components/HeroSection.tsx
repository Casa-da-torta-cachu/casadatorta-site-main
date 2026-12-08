import {
  CHRISTMAS_MENU_DATA,
  HERO_DATA,
  IFOOD_URL,
  SHOW_CHRISTMAS_MENU,
  WHATSAPP_URL,
} from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="w-full bg-[#fcf8f2] py-4 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1224px] px-4 desktop:px-0">
        <div className="flex flex-col items-center desktop:grid desktop:grid-cols-2 desktop:items-start desktop:min-h-[647px]">
          {/* Left Content Column (Desktop: left offset 80px at 1224px; Mobile: centered stack) */}
          <div className="w-full max-w-[328px] pt-6 pb-4 text-center desktop:max-w-none desktop:pl-8 xl:pl-[80px] desktop:pr-6 desktop:pt-[54px] desktop:pb-6 desktop:text-left flex flex-col items-center desktop:items-start">
            {/* Kicker */}
            <Reveal animation="slide-left" delay={0.1} immediate>
              <p className="font-body text-[14px] leading-[1.3] text-[#2b1a14]">
                {HERO_DATA.kicker}
              </p>
            </Reveal>

            {/* Main H1 Headline */}
            <Reveal
              animation="slide-left"
              delay={0.1}
              shimmer="loop"
              immediate
              className="mt-3 desktop:mt-[32px] w-full"
            >
              <h1 className="shimmer-target font-display text-[32px] leading-[1.3] text-[#2b1a14] desktop:text-[48px] xl:text-[56px] desktop:leading-[1.3]">
                {HERO_DATA.titlePrefix}
                <strong className="font-bold">{HERO_DATA.titleStrong}</strong>
                {HERO_DATA.titleSuffix}
              </h1>
            </Reveal>

            {/* Mobile-only Description (sits above WhatsApp button on mobile, matching original coordinates top:150 vs btn top:254) */}
            <Reveal
              animation="slide-left"
              delay={0.1}
              immediate
              className="mt-4 desktop:hidden"
            >
              <p className="font-body text-[16px] leading-[1.75] text-[#2b1a14]">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inherit no-underline hover:opacity-85 transition-opacity"
                >
                  {HERO_DATA.description}
                </a>
              </p>
            </Reveal>

            {/* Primary WhatsApp CTA Button */}
            <Reveal
              animation="slide-left"
              delay={0.1}
              loop="float"
              hover="lift"
              immediate
              className="mt-6 desktop:mt-[47px]"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-[280px] h-[48px] desktop:w-[324px] desktop:h-[53px] rounded-[12px] bg-[#25d366] hover:bg-[#554743] text-white font-body text-[16px] desktop:text-[20px] leading-[1.3] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
              >
                {HERO_DATA.whatsappCta}
              </a>
            </Reveal>

            {/* Desktop-only Description (sits between WhatsApp and iFood buttons on desktop: top:457) */}
            <Reveal
              animation="slide-left"
              delay={0.1}
              immediate
              className="hidden desktop:block mt-[35px] max-w-[508px]"
            >
              <p className="font-body text-[16px] leading-[1.75] text-[#2b1a14]">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inherit no-underline hover:opacity-85 transition-opacity"
                >
                  {HERO_DATA.description}
                </a>
              </p>
            </Reveal>

            {/* Secondary iFood CTA Button */}
            <Reveal
              animation="slide-left"
              delay={0.1}
              loop="float"
              hover="lift"
              immediate
              className="mt-6 desktop:mt-[26px]"
            >
              <a
                href={IFOOD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-[280px] h-[48px] desktop:w-[324px] desktop:h-[53px] rounded-[12px] bg-[#ea1d2c] hover:bg-[#fc0011] text-white font-body text-[15px] desktop:text-[20px] leading-[1.3] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.18)] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
              >
                {HERO_DATA.ifoodCta}
              </a>
            </Reveal>
          </div>

          {/* Right Hero Image (Desktop only — hidden on mobile matching original mobile.isHidden: true) */}
          <div className="hidden desktop:block pt-[24px] desktop:pr-6 xl:pr-0">
            <Reveal
              animation="slide-right"
              delay={0.1}
              hover="grow"
              immediate
              className="relative w-full aspect-[612/600] xl:h-[600px]"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={
                  SHOW_CHRISTMAS_MENU
                    ? CHRISTMAS_MENU_DATA.imageAlt
                    : HERO_DATA.imageAlt
                }
                className="relative block w-full h-full rounded-[11px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
              >
                <SafeImage
                  src={HERO_DATA.image}
                  alt={HERO_DATA.imageAlt}
                  loading="eager"
                  className={`w-full h-full rounded-[11px] ${
                    SHOW_CHRISTMAS_MENU ? 'invisible' : ''
                  }`}
                />
                {SHOW_CHRISTMAS_MENU && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <SafeImage
                      src={CHRISTMAS_MENU_DATA.image}
                      alt={CHRISTMAS_MENU_DATA.imageAlt}
                      loading="eager"
                      zoomOnHover={false}
                      className="h-full aspect-[1024/1380] max-w-full rounded-[11px] shadow-[0_8px_28px_rgba(43,26,20,0.14)]"
                      imgClassName="!object-cover !object-top"
                    />
                  </div>
                )}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
