import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { AboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data?: AboutUsData;
  showCta?: boolean;
}

export function AboutUs({ data, showCta = true }: AboutUsProps) {
  if (!data) return null;

  const leftPhoto = data.showcaseImages[0];
  const rightPhoto = data.showcaseImages[1] ?? data.showcaseImages[0];

  return (
    <section
      id="about"
      className="relative w-full py-12 lg:py-20 bg-[var(--color-bg-main)] overflow-hidden"
    >
      {/* Top-left subtle sacred lotus arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 280"
        fill="none"
        className="pointer-events-none select-none absolute -top-12 -left-16 w-52 sm:w-64 h-52 sm:h-64 text-[#db5700] opacity-15"
      >
        <circle cx="140" cy="140" r="110" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="140" cy="140" r="78" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <path
          d="M140 52C158 84 158 122 140 148C122 122 122 84 140 52Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M140 148C170 124 202 124 224 144C198 164 166 164 140 148Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M140 148C110 124 78 124 56 144C82 164 114 164 140 148Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      {/* Bottom-left Yoga Lotus Mandala */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none select-none hidden sm:block absolute -bottom-16 -left-16 w-64 lg:w-80 h-64 lg:h-80 text-[#db5700] opacity-15"
      >
        <circle cx="160" cy="160" r="138" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="160" cy="160" r="108" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="160" cy="160" r="72" stroke="currentColor" strokeWidth="1.2" />
        {/* 8-petal lotus geometry */}
        <path
          d="M160 44C182 88 182 132 160 160C138 132 138 88 160 44Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M160 276C182 232 182 188 160 160C138 188 138 232 160 276Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M44 160C88 138 132 138 160 160C132 182 88 182 44 160Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M276 160C232 138 188 138 160 160C188 182 232 182 276 160Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M78 78C118 96 144 122 160 160C122 144 96 118 78 78Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M242 78C202 96 176 122 160 160C198 144 224 118 242 78Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M78 242C118 224 144 198 160 160C122 176 96 202 78 242Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M242 242C202 224 176 198 160 160C198 176 224 202 242 242Z"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <circle cx="160" cy="160" r="14" stroke="currentColor" strokeWidth="1.4" />
      </svg>

      {/* Bottom-right subtle breath wave & botanical leaf */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 240"
        fill="none"
        className="pointer-events-none select-none absolute -bottom-10 -right-14 w-52 sm:w-72 h-44 sm:h-60 text-[#db5700] opacity-15"
      >
        <path
          d="M36 180C82 110 164 80 248 112"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M52 204C98 134 180 104 264 136"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="148" cy="108" r="52" stroke="currentColor" strokeWidth="1.1" />
      </svg>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left column: portrait photo */}
          <div className="lg:col-span-5">
            {leftPhoto && (
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-md border border-[var(--color-border)] bg-[var(--color-bg-soft)]">
                <Image
                  src={leftPhoto.image}
                  alt={leftPhoto.alt}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
            )}
          </div>

          {/* Right column: editorial copy on top + wide photo below */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 lg:gap-10">
            <div className="space-y-4 lg:pt-2 max-w-xl">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                {data.eyebrow}
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.14] text-[var(--color-heading)] tracking-tight">
                {data.titleWhite}{' '}
                <span className="block sm:inline">{data.titleAccent}</span>
              </h2>

              <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                {data.paragraph1}
              </p>

              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                {data.paragraph2}
              </p>

              {!showCta && data.extraParagraph && (
                <p className="text-sm text-[var(--color-text)] leading-relaxed">
                  {data.extraParagraph}
                </p>
              )}

              {showCta && (
                <div className="pt-2">
                  <Link
                    href={data.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <span>{data.ctaLabel}</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>

            {rightPhoto && (
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-md border border-[var(--color-border)] bg-[var(--color-bg-soft)]">
                <Image
                  src={rightPhoto.image}
                  alt={rightPhoto.alt}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
