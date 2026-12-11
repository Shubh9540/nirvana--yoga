'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import {
  FiArrowRight,
  FiBarChart2,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiLayers,
} from 'react-icons/fi';
import { ProgramItem, ServicesData } from '@/types/templates.types';

interface ClassesProps {
  data?: ServicesData;
  showViewAll?: boolean;
}

function ClassCard({ item, ctaLabel }: { item: ProgramItem; ctaLabel: string }) {
  return (
    <article className="group h-full rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between">
      <div>
        {/* Top image with concave curved white bottom arch */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--color-bg-soft)]">
          <Image
            src={item.image}
            alt={item.alt}
            fill
            unoptimized
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 400 32"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-7 text-[var(--color-card)] fill-current pointer-events-none"
          >
            <path d="M0,32 L0,8 Q200,36 400,8 L400,32 Z" />
          </svg>
        </div>

        {/* Centered title, description & pill CTA */}
        <div className="px-6 sm:px-8 pt-3 pb-6 text-center">
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-heading)] leading-snug">
            {item.title}
          </h3>

          <p className="mt-2.5 text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-3">
            {item.description}
          </p>

          <div className="mt-5">
            <Link
              href={`/classes/${item.id}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors"
            >
              <span>{ctaLabel}</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom 3-column metadata bar */}
      <div className="border-t border-[var(--color-border)] grid grid-cols-3 divide-x divide-[var(--color-border)] bg-[var(--color-bg-soft)]/50">
        <div className="py-3.5 px-2 flex flex-col items-center justify-start text-center gap-1.5">
          <FiClock className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
          <span className="text-[11px] font-medium text-[var(--color-text)] leading-snug">
            {item.duration}
          </span>
        </div>
        <div className="py-3.5 px-2 flex flex-col items-center justify-start text-center gap-1.5">
          <FiLayers className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
          <span className="text-[11px] font-medium text-[var(--color-text)] leading-snug">
            {item.affiliation}
          </span>
        </div>
        <div className="py-3.5 px-2 flex flex-col items-center justify-start text-center gap-1.5">
          <FiBarChart2 className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
          <span className="text-[11px] font-medium text-[var(--color-text)] leading-snug">
            {item.level}
          </span>
        </div>
      </div>
    </article>
  );
}

export function Classes({ data, showViewAll = true }: ClassesProps) {
  const items = data?.items ?? [];
  const isSlider = items.length > 2;

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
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
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  if (!data || items.length === 0) return null;

  return (
    <section
      id="programs"
      className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden"
    >
      <div className="max-w-[1140px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            {data.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.16] text-[var(--color-heading)] tracking-tight">
            {data.titleWhite} {data.titleAccent}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--color-text)]">
            {data.subtitle}
          </p>
        </div>

        {!isSlider ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {items.map((item) => (
              <ClassCard key={item.id} item={item} ctaLabel={data.detailCtaLabel} />
            ))}
          </div>
        ) : (
          <div className="relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-7">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="pl-7 flex-[0_0_100%] md:flex-[0_0_50%]"
                  >
                    <ClassCard item={item} ctaLabel={data.detailCtaLabel} />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Previous class"
                className="w-9 h-9 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:bg-[var(--color-primary)] hover:text-white text-[var(--color-heading)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => emblaApi?.scrollTo(idx)}
                    aria-label={`View class ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === selectedIndex
                        ? 'w-7 bg-[var(--color-primary)]'
                        : 'w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Next class"
                className="w-9 h-9 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:bg-[var(--color-primary)] hover:text-white text-[var(--color-heading)] flex items-center justify-center transition-colors cursor-pointer"
              >
                <FiChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {showViewAll && (
          <div className="mt-9 text-center">
            <Link
              href={data.viewAllHref}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)] bg-transparent hover:bg-[var(--color-primary)] px-7 py-3 text-sm font-semibold text-[var(--color-primary)] hover:text-white transition-colors"
            >
              <span>{data.viewAllLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
