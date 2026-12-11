'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { FiArrowRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { PageBannerData, TeamData, TeamMember } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface InstructorsProps {
  data?: TeamData;
  banner?: PageBannerData;
  showCta?: boolean;
}

function TrainerCard({ member }: { member: TeamMember }) {
  return (
    <Link
      href={`/instructors/${member.id}`}
      className="group flex flex-col items-center text-center"
    >
      <div className="relative w-full aspect-[4/4.3] overflow-hidden bg-[var(--color-bg-soft)]">
        <Image
          src={member.image}
          alt={member.alt}
          fill
          unoptimized
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-4 text-base sm:text-lg font-bold text-[var(--color-heading)] leading-snug group-hover:opacity-75 transition-opacity">
        {member.name}
      </h3>
      <p className="mt-0.5 text-xs sm:text-sm text-[var(--color-text-muted)]">
        {member.department}
      </p>
    </Link>
  );
}

export function Instructors({ data, banner, showCta = true }: InstructorsProps) {
  const members = data?.members ?? [];
  const isSlider = showCta && members.length > 3;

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

    const timer = setInterval(() => {
      emblaApi.scrollNext();
    }, 5000);

    return () => {
      clearInterval(timer);
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  if (!data || members.length === 0) return null;

  return (
    <>
      {banner && <Breadcrumb data={banner} />}
      <section
        id="team"
        className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-heading)]">
              {data.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.18] text-[var(--color-heading)] tracking-tight">
              {data.titleWhite} {data.titleAccent}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
              {data.subtitle}
            </p>
          </div>

          {!isSlider ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {members.map((member) => (
                <TrainerCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <div className="relative">
              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex -ml-6">
                  {members.map((member) => (
                    <div
                      key={member.id}
                      className="pl-6 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_25%]"
                    >
                      <TrainerCard member={member} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => emblaApi?.scrollPrev()}
                  aria-label="Previous instructor"
                  className="w-9 h-9 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:bg-[var(--color-primary)] hover:text-white text-[var(--color-heading)] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-2">
                  {members.map((member, idx) => (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(idx)}
                      aria-label={`View instructor ${idx + 1}`}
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
                  aria-label="Next instructor"
                  className="w-9 h-9 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:bg-[var(--color-primary)] hover:text-white text-[var(--color-heading)] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {showCta && (
            <div className="mt-9 text-center">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors"
              >
                <span>{data.ctaLabel}</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
