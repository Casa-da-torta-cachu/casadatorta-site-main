import React, { useEffect, useRef, useState } from 'react';

export type EntranceType =
  | 'none'
  | 'fade'
  | 'scale'
  | 'slide-left'
  | 'slide-right'
  | 'blur'
  | 'rise';

export type LoopType = 'none' | 'float' | 'pulse' | 'wobble';
export type HoverType = 'none' | 'lift' | 'grow';
export type ShimmerType = 'none' | 'once' | 'loop';

interface RevealProps {
  children: React.ReactNode;
  animation?: EntranceType;
  mobileRise?: boolean;
  delay?: number;
  loop?: LoopType;
  hover?: HoverType;
  shimmer?: ShimmerType;
  className?: string;
  immediate?: boolean;
}

const ENTRANCE_CLASS: Record<EntranceType, string> = {
  none: '',
  fade: 'reveal-base reveal-fade',
  scale: 'reveal-base reveal-scale',
  'slide-left': 'reveal-base reveal-slide-left',
  'slide-right': 'reveal-base reveal-slide-right',
  blur: 'reveal-base reveal-blur',
  rise: 'reveal-base reveal-rise',
};

const LOOP_CLASS: Record<LoopType, string> = {
  none: '',
  float: 'loop-float',
  pulse: 'loop-pulse',
  wobble: 'loop-wobble',
};

const HOVER_CLASS: Record<HoverType, string> = {
  none: '',
  lift: 'hover-lift',
  grow: 'hover-grow',
};

const SHIMMER_CLASS: Record<ShimmerType, string> = {
  none: '',
  once: 'text-shimmer-once',
  loop: 'text-shimmer-loop',
};

export function Reveal({
  children,
  animation = 'none',
  mobileRise = false,
  delay = 0.08,
  loop = 'none',
  hover = 'none',
  shimmer = 'none',
  className = '',
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(
    animation === 'none' && shimmer === 'none'
  );

  useEffect(() => {
    if (visible) return;

    if (immediate) {
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, visible]);

  const outerClasses = [
    ENTRANCE_CLASS[animation],
    mobileRise && animation !== 'none' ? 'reveal-mobile-rise' : '',
    SHIMMER_CLASS[shimmer],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const innerClasses = [LOOP_CLASS[loop], HOVER_CLASS[hover]]
    .filter(Boolean)
    .join(' ');

  const style =
    animation !== 'none'
      ? ({ '--reveal-delay': `${delay}s` } as React.CSSProperties)
      : undefined;

  const hasInnerEffect = innerClasses.length > 0;

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      className={outerClasses}
      style={style}
    >
      {hasInnerEffect ? (
        <div className={`${innerClasses} w-full h-full`}>{children}</div>
      ) : (
        children
      )}
    </div>
  );
}
