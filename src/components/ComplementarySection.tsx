import { COMPLEMENTARY_DATA, WHATSAPP_URL } from '../data/siteData';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function ComplementarySection() {
  return (
    <section
      id="complementares"
      className="w-full bg-[rgba(230,161,0,0.17)] py-4 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1224px] px-4 desktop:px-0 pt-6 pb-10 desktop:pb-[36px]">
        {/* Section Header */}
        <div className="max-w-[328px] mx-auto text-center desktop:max-w-none desktop:mx-0 desktop:px-[80px] desktop:text-left">
          <p className="font-body text-[14px] leading-[1.3] text-[#2b1a14]">
            {COMPLEMENTARY_DATA.kicker}
          </p>
          <Reveal shimmer="once" className="mt-4 desktop:mt-[32px]">
            <h2 className="shimmer-target font-display text-[32px] leading-[1.3] desktop:text-[40px] desktop:leading-[1.3] text-[#2b1a14]">
              {COMPLEMENTARY_DATA.title}
            </h2>
          </Reveal>
        </div>

        {/* 4 Alternating Feature Rows */}
        <div className="mt-6 desktop:mt-[8px] flex flex-col gap-10 desktop:gap-[44px] desktop:px-8 xl:px-[84px]">
          {COMPLEMENTARY_DATA.items.map((item) => {
            const isImageRight = item.imageSide === 'right';
            const textEntrance = isImageRight ? 'slide-left' : 'slide-right';
            const imageEntrance = isImageRight ? 'slide-right' : 'slide-left';

            return (
              <div key={item.id}>
                {/* Mobile Layout: Title -> Photo (4:3, centered -> rises) -> Description */}
                <div className="flex flex-col items-center text-center max-w-[328px] mx-auto desktop:hidden">
                  <Reveal animation="rise" shimmer="once">
                    <h3 className="shimmer-target font-display text-[24px] leading-[1.35] text-[#2b1a14]">
                      {item.title}
                    </h3>
                  </Reveal>

                  <Reveal
                    animation="rise"
                    delay={0.12}
                    hover="grow"
                    className="mt-4 w-full"
                  >
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.imageAlt}
                      className="block w-full aspect-[328/246] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="w-full h-full"
                      />
                    </a>
                  </Reveal>

                  <Reveal animation="blur" className="mt-3">
                    <p className="font-body text-[16px] leading-[1.75] text-[#2b1a14]">
                      {item.description}
                    </p>
                  </Reveal>
                </div>

                {/* Desktop Layout: Alternating 433px Text & 611x458 Rounded Photo */}
                <div
                  className={`hidden desktop:grid desktop:items-center desktop:gap-x-[12px] ${
                    isImageRight
                      ? 'desktop:grid-cols-[minmax(0,433fr)_minmax(0,611fr)]'
                      : 'desktop:grid-cols-[minmax(0,611fr)_minmax(0,433fr)]'
                  }`}
                >
                  {isImageRight ? (
                    <>
                      <div className="text-left">
                        <Reveal animation={textEntrance} shimmer="once">
                          <h3 className="shimmer-target font-display text-[28px] leading-[1.35] text-[#2b1a14]">
                            {item.title}
                          </h3>
                        </Reveal>
                        <Reveal animation="blur" className="mt-[32px]">
                          <p className="font-body text-[16px] leading-[1.75] text-[#2b1a14]">
                            {item.description}
                          </p>
                        </Reveal>
                      </div>

                      <Reveal animation={imageEntrance} hover="grow">
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.imageAlt}
                          className="block w-full aspect-[611/458] xl:h-[458px] rounded-[10px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
                        >
                          <SafeImage
                            src={item.image}
                            alt={item.imageAlt}
                            className="w-full h-full rounded-[10px]"
                          />
                        </a>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal animation={imageEntrance} hover="grow">
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.imageAlt}
                          className="block w-full aspect-[611/458] xl:h-[458px] rounded-[10px] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
                        >
                          <SafeImage
                            src={item.image}
                            alt={item.imageAlt}
                            className="w-full h-full rounded-[10px]"
                          />
                        </a>
                      </Reveal>

                      <div className="text-left">
                        <Reveal animation={textEntrance} shimmer="once">
                          <h3 className="shimmer-target font-display text-[28px] leading-[1.35] text-[#2b1a14]">
                            {item.title}
                          </h3>
                        </Reveal>
                        <Reveal animation="blur" className="mt-[32px]">
                          <p className="font-body text-[16px] leading-[1.75] text-[#2b1a14]">
                            {item.description}
                          </p>
                        </Reveal>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
