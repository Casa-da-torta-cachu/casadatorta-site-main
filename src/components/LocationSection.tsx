import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LINK,
  LOCATION_DATA,
} from '../data/siteData';
import { Reveal } from './Reveal';

export function LocationSection() {
  return (
    <section
      id="localizacao"
      className="w-full bg-white py-10 desktop:py-4 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1224px] px-4 desktop:px-6 xl:px-0 desktop:min-h-[427px] desktop:py-[24px]">
        <div className="flex flex-col items-center max-w-[328px] mx-auto desktop:max-w-none desktop:mx-0 desktop:grid desktop:grid-cols-[minmax(0,503fr)_minmax(0,669fr)] desktop:gap-x-[29px] desktop:items-start xl:pr-[23px]">
          {/* Left Column: Kicker, H3 (48px desktop), Address & Hours */}
          <div className="w-full flex flex-col items-center text-center">
            <div className="w-full desktop:pl-6 xl:pl-[88px] desktop:text-left">
              <p className="font-body text-[14px] leading-[1.3] text-[#2b1a14]">
                {LOCATION_DATA.kicker}
              </p>
            </div>

            <Reveal shimmer="once" className="mt-3 desktop:mt-[22px] w-full">
              <h3 className="shimmer-target font-display text-[24px] leading-[1.35] desktop:text-[40px] xl:text-[48px] desktop:leading-[1.3] text-black">
                {LOCATION_DATA.title}
              </h3>
            </Reveal>

            <Reveal
              animation="blur"
              className="mt-4 desktop:mt-[34px] w-full max-w-[400px]"
            >
              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="block font-body text-[16px] leading-[1.75] text-black no-underline hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2b1a14] rounded"
              >
                <span>{LOCATION_DATA.address}</span>
                <br />
                <br />
                <strong className="font-bold">{LOCATION_DATA.hoursHeading}</strong>
                <br />
                {LOCATION_DATA.schedule.map((slot, index) => (
                  <span key={slot.days}>
                    <span className="desktop:text-[18px]">{slot.days}</span>
                    <br />
                    <span className="tabular-nums">{slot.hours}</span>
                    {index < LOCATION_DATA.schedule.length - 1 && <br />}
                  </span>
                ))}
              </a>
            </Reveal>
          </div>

          {/* Right Column: Embedded Google Map (right on desktop -> slide-right, centered on mobile -> rise) */}
          <div className="w-full mt-6 desktop:mt-0">
            <Reveal
              animation="slide-right"
              mobileRise
              loop="pulse"
              className="w-full h-[256px] desktop:h-[376px] overflow-hidden"
            >
              <iframe
                title="Mapa Casa da Torta - Cachoeiro de Itapemirim"
                src={GOOGLE_MAPS_EMBED_URL}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0 block"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
