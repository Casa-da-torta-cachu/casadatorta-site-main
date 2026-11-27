import { SPECIALTIES_DATA, WHATSAPP_URL } from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function SpecialtiesSection() {
  return (
    <section id="destaques" className="w-full bg-[#fcf8f2] py-4 overflow-x-clip">
      <div className="mx-auto w-full max-w-[1224px] px-4 desktop:px-6 xl:px-0 pt-6 pb-8">
        {/* Section Header (Desktop: 84px horizontal inset, left-aligned; Mobile: centered) */}
        <div className="max-w-[328px] mx-auto text-center desktop:max-w-none desktop:mx-0 desktop:px-[84px] desktop:text-left">
          <p className="font-body text-[14px] leading-[1.3] desktop:text-[16px] desktop:leading-[1.75] text-[#2b1a14]">
            {SPECIALTIES_DATA.kicker}
          </p>
          <h2 className="font-display text-[32px] leading-[1.3] desktop:text-[40px] desktop:leading-[1.3] text-[#2b1a14] mt-3 desktop:mt-0">
            {SPECIALTIES_DATA.title}
          </h2>
          <p className="font-body text-[16px] leading-[1.3] desktop:text-[16px] desktop:leading-[1.75] text-[#2b1a14] mt-4 desktop:mt-[15px]">
            {SPECIALTIES_DATA.subtitle}
          </p>
        </div>

        {/* 3-Column Specialties Grid (Desktop: 3x400px with 12px gap; Mobile: single column centered) */}
        <div className="mt-8 desktop:mt-[21px] grid grid-cols-1 gap-10 max-w-[328px] mx-auto desktop:max-w-none desktop:grid-cols-3 desktop:gap-x-[12px] desktop:gap-y-0">
          {SPECIALTIES_DATA.items.map((item, idx) => (
            <article
              key={item.id}
              className="flex flex-col text-center desktop:text-left"
            >
              <Reveal
                animation={item.imageAnimation}
                mobileRise
                delay={0.08 + idx * 0.08}
                hover="grow"
              >
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.imageAlt}
                  className="block w-full aspect-[328/246] desktop:aspect-auto desktop:h-[258px] rounded-[10px] desktop:rounded-none overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full rounded-[10px] desktop:rounded-none"
                  />
                </a>
              </Reveal>

              <Reveal animation={item.textAnimation} className="mt-3 desktop:mt-[12px]">
                <h3 className="font-display text-[24px] leading-[1.35] desktop:text-[28px] desktop:leading-[1.35] text-[#2b1a14]">
                  {item.title}
                </h3>
              </Reveal>

              <Reveal animation={item.textAnimation} className="mt-1.5 desktop:mt-[6px]">
                <p className="font-body text-[14px] leading-[1.3] desktop:text-[16px] desktop:leading-[1.75] text-[#2b1a14]">
                  {item.description}
                </p>
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
