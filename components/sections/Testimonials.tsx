'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaQuoteLeft } from 'react-icons/fa';
import { TestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data?: TestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const items = data?.items ?? [];
  const isSlider = items.length > 1;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    onSelect();
    emblaApi.on('select', onSelect);

    const timer = setInterval(() => {
      emblaApi.scrollNext();
    }, 5500);

    return () => {
      clearInterval(timer);
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  if (!data || items.length === 0) return null;

  return (
    <section
      id="testimonials"
      className="relative w-full py-14 lg:py-20 bg-[var(--color-bg-soft)] border-t border-[var(--color-border)] overflow-hidden"
    >
      {/* Centered sacred geometry rings behind content */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        fill="none"
        className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[400px] lg:w-[440px] h-[320px] sm:h-[400px] lg:h-[440px] text-[#db5700] opacity-20"
      >
        <circle cx="210" cy="210" r="158" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="210" cy="210" r="144" stroke="currentColor" strokeWidth="1" />
        <polygon
          points="210,36 333,87 384,210 333,333 210,384 87,333 36,210 87,87"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <polygon
          points="210,56 319,101 364,210 319,319 210,364 101,319 56,210 101,101"
          transform="rotate(22.5 210 210)"
          stroke="currentColor"
          strokeWidth="1"
        />
        <polygon
          points="210,64 313,107 356,210 313,313 210,356 107,313 64,210 107,107"
          transform="rotate(45 210 210)"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 max-w-[1040px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-semibold text-[var(--color-heading)] tracking-tight">
            {data.eyebrow}
          </h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {items.map((item) => (
                <div key={item.id} className="flex-[0_0_100%] min-w-0 px-2 sm:px-6">
                  <div className="text-center mb-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-[var(--color-heading)]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                      {item.role} &bull; {item.program}
                    </p>
                  </div>

                  <div className="max-w-3xl mx-auto flex items-start gap-4 sm:gap-5">
                    <FaQuoteLeft className="w-6 h-6 sm:w-7 sm:h-7 text-[var(--color-primary)] shrink-0 mt-1" />
                    <p className="text-sm sm:text-base italic text-[var(--color-text)] leading-relaxed text-left">
                      {item.quote}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {isSlider && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous testimonial"
                className="w-8 h-8 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:bg-[var(--color-primary)] hover:text-white text-[var(--color-heading)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={`View testimonial ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === selectedIndex
                        ? 'w-2.5 bg-[var(--color-primary)]'
                        : 'w-2.5 bg-black/20 hover:bg-black/40'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next testimonial"
                className="w-8 h-8 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:bg-[var(--color-primary)] hover:text-white text-[var(--color-heading)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
