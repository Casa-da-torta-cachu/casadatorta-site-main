import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  DECEMBER_NOVELTIES_DATA,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

const RESUME_DELAY_MS = 3000;
const AUTO_SCROLL_SPEED_PX_PER_SEC = 56;

export function DecemberNoveltiesSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const [titleShaken, setTitleShaken] = useState(false);
  const isPausedRef = useRef(false);
  const expectedScrollLeftRef = useRef(0);
  const resumeTimerRef = useRef<number | null>(null);
  const subPixelRef = useRef(0);

  // Mouse drag state (desktop optional drag + prevent accidental click after drag)
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const dragMovedRef = useRef(false);

  const items = DECEMBER_NOVELTIES_DATA.items;
  // 3 identical sets allow seamless infinite wrapping in both directions
  const repeatedItems = [...items, ...items, ...items];

  const clearResumeTimer = () => {
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
  };

  const pauseAndScheduleResume = () => {
    isPausedRef.current = true;
    clearResumeTimer();
    resumeTimerRef.current = window.setTimeout(() => {
      isPausedRef.current = false;
      resumeTimerRef.current = null;
    }, RESUME_DELAY_MS);
  };

  const normalizeLoopPosition = (el: HTMLDivElement) => {
    const singleSetWidth = el.scrollWidth / 3;
    if (singleSetWidth <= 0) return;

    if (el.scrollLeft >= singleSetWidth * 2) {
      el.scrollLeft -= singleSetWidth;
      expectedScrollLeftRef.current = el.scrollLeft;
    } else if (el.scrollLeft <= 1) {
      el.scrollLeft += singleSetWidth;
      expectedScrollLeftRef.current = el.scrollLeft;
    }
  };

  useEffect(() => {
    const node = titleRef.current;
    if (!node || titleShaken || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setTitleShaken(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [titleShaken]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    // Start positioned at the beginning of the middle copy
    const initPosition = () => {
      const singleSetWidth = el.scrollWidth / 3;
      if (singleSetWidth > 0) {
        el.scrollLeft = singleSetWidth;
        expectedScrollLeftRef.current = el.scrollLeft;
      }
    };

    initPosition();
    const resizeObserver = new ResizeObserver(() => {
      if (el.scrollLeft === 0) {
        initPosition();
      }
    });
    resizeObserver.observe(el);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!prefersReducedMotion && !isPausedRef.current && !isDraggingRef.current) {
        subPixelRef.current += AUTO_SCROLL_SPEED_PX_PER_SEC * dt;
        const delta = Math.trunc(subPixelRef.current);
        if (delta >= 1) {
          subPixelRef.current -= delta;
          el.scrollLeft += delta;
          expectedScrollLeftRef.current = el.scrollLeft;
          normalizeLoopPosition(el);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      clearResumeTimer();
    };
  }, []);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    normalizeLoopPosition(el);

    // Ignore scroll events caused by our own rAF auto-scroll
    if (Math.abs(el.scrollLeft - expectedScrollLeftRef.current) <= 2) {
      return;
    }

    expectedScrollLeftRef.current = el.scrollLeft;
    // User scrolled manually (touch momentum, wheel, arrows) -> pause and resume 3s after stopping
    pauseAndScheduleResume();
  };

  const handleTouchStart = () => {
    isPausedRef.current = true;
    clearResumeTimer();
  };

  const handleTouchEnd = () => {
    pauseAndScheduleResume();
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.pageX;
    dragStartScrollRef.current = el.scrollLeft;
    isPausedRef.current = true;
    clearResumeTimer();
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.pageX - dragStartXRef.current;
    if (Math.abs(dx) > 6) {
      dragMovedRef.current = true;
    }
    el.scrollLeft = dragStartScrollRef.current - dx;
    normalizeLoopPosition(el);
  };

  const handleMouseUpOrLeave = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    pauseAndScheduleResume();
  };

  const handleArrowClick = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    pauseAndScheduleResume();
    normalizeLoopPosition(el);

    const card = el.querySelector<HTMLElement>('[data-carousel-card]');
    const step = card ? card.offsetWidth + 16 : 340;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="novidades-dezembro"
      className="w-full bg-[#fcf8f2] py-4 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1224px] px-4 desktop:px-6 xl:px-0 pt-6 pb-8">
        {/* Section Header matching SpecialtiesSection */}
        <div className="max-w-[328px] mx-auto text-center desktop:max-w-none desktop:mx-0 desktop:px-[84px] desktop:text-left">
          <p className="font-body text-[14px] leading-[1.3] desktop:text-[16px] desktop:leading-[1.75] text-[#2b1a14]">
            {DECEMBER_NOVELTIES_DATA.kicker}
          </p>
          <h2
            ref={titleRef}
            className={`inline-block font-display text-[32px] leading-[1.3] desktop:text-[40px] desktop:leading-[1.3] text-[#2b1a14] mt-3 desktop:mt-0 ${
              titleShaken ? 'title-shake-once' : ''
            }`}
          >
            {DECEMBER_NOVELTIES_DATA.title}
          </h2>
          <p className="font-body text-[16px] leading-[1.3] desktop:text-[16px] desktop:leading-[1.75] text-[#2b1a14] mt-4 desktop:mt-[15px]">
            {DECEMBER_NOVELTIES_DATA.subtitle}
          </p>
        </div>

        {/* Continuous Infinite Carousel */}
        <div className="relative mt-8 desktop:mt-[24px]">
          {/* Desktop Left Arrow */}
          <button
            type="button"
            onClick={() => handleArrowClick('prev')}
            aria-label="Ver novidade anterior"
            className="hidden desktop:flex items-center justify-center absolute left-2 top-[118px] z-10 w-11 h-11 rounded-full bg-[#2b1a14]/90 text-[#fcf8f2] hover:bg-[#e6a100] hover:text-[#2b1a14] shadow-[0_6px_20px_rgba(43,26,20,0.28)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6a100]"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>

          {/* Desktop Right Arrow */}
          <button
            type="button"
            onClick={() => handleArrowClick('next')}
            aria-label="Ver próxima novidade"
            className="hidden desktop:flex items-center justify-center absolute right-2 top-[118px] z-10 w-11 h-11 rounded-full bg-[#2b1a14]/90 text-[#fcf8f2] hover:bg-[#e6a100] hover:text-[#2b1a14] shadow-[0_6px_20px_rgba(43,26,20,0.28)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6a100]"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>

          {/* Scrollable Track */}
          <div
            ref={trackRef}
            onScroll={handleScroll}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            className="flex gap-4 overflow-x-auto no-scrollbar select-none cursor-grab active:cursor-grabbing py-1"
          >
            {repeatedItems.map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                data-carousel-card
                className="shrink-0 w-[268px] desktop:w-[340px] flex flex-col text-center desktop:text-left"
              >
                <a
                  href={buildWhatsAppUrl(item.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.title} — falar no WhatsApp`}
                  draggable={false}
                  onClick={(e) => {
                    if (dragMovedRef.current) {
                      e.preventDefault();
                    }
                  }}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14] rounded-[10px]"
                >
                  <div className="w-full aspect-[4/3] rounded-[10px] overflow-hidden shadow-[0_4px_16px_rgba(43,26,20,0.1)]">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      loading="eager"
                      className="w-full h-full rounded-[10px]"
                      imgClassName="pointer-events-none"
                    />
                  </div>
                  <h3 className="font-display text-[22px] leading-[1.35] desktop:text-[26px] desktop:leading-[1.35] text-[#2b1a14] group-hover:text-[#e6a100] transition-colors mt-3">
                    {item.title}
                  </h3>
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
