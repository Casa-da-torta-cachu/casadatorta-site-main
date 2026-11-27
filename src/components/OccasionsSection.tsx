import { OCCASIONS_DATA } from '../data/siteData';
import { Reveal } from './Reveal';

export function OccasionsSection() {
  return (
    <section id="ocasioes" className="w-full bg-[#fcf8f2] py-4">
      <div className="mx-auto w-full max-w-[1224px] px-4 desktop:px-[84px] pt-6 pb-8 desktop:min-h-[287px]">
        {/* Header */}
        <div className="max-w-[328px] mx-auto text-center desktop:max-w-none desktop:mx-0 desktop:text-left">
          <p className="font-body text-[14px] leading-[1.3] text-[#2b1a14]">
            {OCCASIONS_DATA.kicker}
          </p>
          <Reveal
            animation="slide-left"
            delay={0.1}
            shimmer="once"
            className="mt-3 desktop:mt-[8px]"
          >
            <h2 className="shimmer-target font-display text-[32px] leading-[1.3] desktop:text-[40px] desktop:leading-[1.3] text-[#2b1a14]">
              {OCCASIONS_DATA.title}
            </h2>
          </Reveal>
        </div>

        {/* 4-Column Numbered Occasions Grid */}
        <div className="mt-10 desktop:mt-[24px] grid grid-cols-1 gap-8 max-w-[328px] mx-auto text-center desktop:max-w-none desktop:mx-0 desktop:grid-cols-4 desktop:gap-x-[12px] desktop:text-left">
          {OCCASIONS_DATA.items.map((item) => (
            <div key={item.number} className="flex flex-col">
              <span className="font-body text-[13px] leading-[1.5] text-[#2b1a14] tabular-nums">
                {item.number}
              </span>
              <h4 className="font-display text-[18px] leading-[1.4] text-[#2b1a14] mt-[3px] desktop:min-h-[50px]">
                {item.title}
              </h4>
              <p className="font-body text-[13px] leading-[1.5] text-[#2b1a14] mt-1 desktop:mt-[2px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
