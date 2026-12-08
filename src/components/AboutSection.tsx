import {
  ABOUT_DATA,
  CHRISTMAS_MENU_DATA,
  SHOW_CHRISTMAS_MENU,
  WHATSAPP_URL,
} from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="sobre" className="w-full bg-[#fcf8f2] py-4 overflow-x-clip">
      <div className="mx-auto w-full max-w-[1224px] px-4 desktop:px-0">
        {/* Mobile Layout: Kicker -> Tall Portrait Image -> H2 -> Description (centered) */}
        <div className="flex flex-col items-center text-center max-w-[328px] mx-auto desktop:hidden py-2">
          <Reveal animation="rise">
            <p className="font-body text-[14px] leading-[1.3] text-[#2b1a14]">
              {SHOW_CHRISTMAS_MENU
                ? CHRISTMAS_MENU_DATA.mobileKicker
                : ABOUT_DATA.kicker}
            </p>
          </Reveal>

          <Reveal animation="rise" delay={0.12} hover="grow" className="mt-5 w-full">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                SHOW_CHRISTMAS_MENU
                  ? CHRISTMAS_MENU_DATA.imageAlt
                  : ABOUT_DATA.imageAlt
              }
              className={`block w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14] ${
                SHOW_CHRISTMAS_MENU
                  ? 'aspect-[1024/1380] rounded-[10px] shadow-[0_8px_24px_rgba(43,26,20,0.12)]'
                  : 'aspect-[328/437]'
              }`}
            >
              <SafeImage
                src={ABOUT_DATA.image}
                alt={ABOUT_DATA.imageAlt}
                className={`w-full h-full ${SHOW_CHRISTMAS_MENU ? 'hidden' : ''}`}
              />
              {SHOW_CHRISTMAS_MENU && (
                <SafeImage
                  src={CHRISTMAS_MENU_DATA.image}
                  alt={CHRISTMAS_MENU_DATA.imageAlt}
                  loading="eager"
                  zoomOnHover={false}
                  className="w-full h-full"
                  imgClassName="!object-cover !object-top"
                />
              )}
            </a>
          </Reveal>

          <Reveal animation="slide-right" delay={0.1} className="mt-6">
            <h2 className="font-display text-[32px] leading-[1.3] text-[#2b1a14]">
              {ABOUT_DATA.title}
            </h2>
          </Reveal>

          <Reveal animation="slide-right" className="mt-3">
            <p className="font-body text-[16px] leading-[1.75] text-[#2b1a14]">
              {ABOUT_DATA.description}
            </p>
          </Reveal>
        </div>

        {/* Desktop Layout: 508x394 Image Left + 611px Text Column Right (minHeight: 445px) */}
        <div className="hidden desktop:grid desktop:grid-cols-[minmax(0,508fr)_minmax(0,611fr)] desktop:gap-x-[12px] desktop:items-start desktop:min-h-[445px] desktop:px-6 xl:px-0 xl:pr-[93px] desktop:pt-[24px] desktop:pb-[27px]">
          <Reveal animation="slide-left" delay={0.1} hover="grow">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ABOUT_DATA.imageAlt}
              className="block w-full aspect-[508/394] xl:h-[394px] rounded-[10px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
            >
              <SafeImage
                src={ABOUT_DATA.image}
                alt={ABOUT_DATA.imageAlt}
                className="w-full h-full rounded-[10px]"
              />
            </a>
          </Reveal>

          <div className="pt-8 xl:pt-[77px] text-left">
            <Reveal animation="slide-right">
              <p className="font-body text-[14px] leading-[1.3] text-[#2b1a14]">
                {ABOUT_DATA.kicker}
              </p>
            </Reveal>

            <Reveal animation="slide-right" delay={0.1} className="mt-[21px]">
              <h2 className="font-display text-[36px] xl:text-[40px] leading-[1.3] text-[#2b1a14]">
                {ABOUT_DATA.title}
              </h2>
            </Reveal>

            <Reveal animation="slide-right" className="mt-[24px] xl:mt-[32px]">
              <p className="font-body text-[16px] leading-[1.75] text-[#2b1a14]">
                {ABOUT_DATA.description}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
