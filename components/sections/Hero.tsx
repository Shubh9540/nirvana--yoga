'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { FaPlay } from 'react-icons/fa';
import { HeroData, HeroSlide } from '@/types/templates.types';

interface HeroProps {
  data?: HeroData;
}

export function Hero({ data }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides: HeroSlide[] =
    data?.slides && data.slides.length > 0
      ? data.slides
      : data
        ? [
            {
              id: 'default-hero',
              eyebrow: data.eyebrow,
              headlineLine1: data.headlineWhite,
              headlineLine2: data.headlineAccent,
              primaryCtaLabel: data.primaryCtaLabel,
              primaryCtaHref: data.primaryCtaHref,
              secondaryCtaLabel: data.secondaryCtaLabel,
              secondaryCtaHref: data.secondaryCtaHref,
              image: data.image,
              imageAlt: data.imageAlt,
            },
          ]
        : [];

  const total = slides.length;

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [total]);

  if (!data || total === 0) return null;

  const current = slides[activeIndex] ?? slides[0];

  return (
    <section
      id="hero"
      className="relative -mt-20 lg:-mt-24 w-full min-h-[540px] sm:min-h-[620px] lg:min-h-[700px] flex items-center justify-center overflow-hidden bg-black"
    >
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === activeIndex ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
          }`}
          aria-hidden={idx !== activeIndex}
        >
          <Image
            src={slide.image}
            alt={slide.imageAlt}
            fill
            priority={idx === 0}
            unoptimized
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
        </div>
      ))}

      <div className="relative z-10 w-full max-w-[1000px] mx-auto px-12 sm:px-16 pt-24 pb-16 text-center flex flex-col items-center">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-white/90">
          {current.eyebrow}
        </p>

        <h1 className="mt-3 text-4xl sm:text-6xl lg:text-[68px] font-bold leading-[1.08] text-white tracking-tight">
          <span className="block">{current.headlineLine1}</span>
          <span className="block">{current.headlineLine2}</span>
        </h1>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Link
            href={current.primaryCtaHref}
            className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors"
          >
            {current.primaryCtaLabel}
          </Link>

          <Link
            href={current.secondaryCtaHref}
            className="inline-flex items-center gap-3 text-sm font-semibold text-white hover:text-neutral-200 transition-colors group"
          >
            <span className="w-11 h-11 rounded-full border-2 border-white/85 group-hover:bg-white group-hover:text-black flex items-center justify-center transition-colors">
              <FaPlay className="w-3.5 h-3.5 ml-0.5" />
            </span>
            <span>{current.secondaryCtaLabel}</span>
          </Link>
        </div>
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 bg-white hover:bg-neutral-200 text-black flex items-center justify-center shadow-lg transition-colors cursor-pointer"
          >
            <FiArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 bg-white hover:bg-neutral-200 text-black flex items-center justify-center shadow-lg transition-colors cursor-pointer"
          >
            <FiArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-7 bg-[var(--color-primary)]'
                    : 'w-2.5 bg-white/60 hover:bg-white/90'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
