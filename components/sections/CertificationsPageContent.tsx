'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { FiChevronLeft, FiChevronRight, FiX, FiZoomIn } from 'react-icons/fi';
import { AffiliationsPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface CertificationsPageContentProps {
  data?: AffiliationsPageData;
}

export function CertificationsPageContent({ data }: CertificationsPageContentProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const certificates = data?.certificates ?? [];
  const total = certificates.length;

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  }, [total]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, handlePrev, handleNext]);

  if (!data) return null;

  const activeCert = activeIndex !== null ? certificates[activeIndex] : null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-12">
          {/* 4x2 Certificate Images Grid */}
          {certificates.length > 0 && (
            <div>
              <div className="text-center max-w-2xl mx-auto mb-10">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)]">
                  {data.banner.title} {data.banner.titleAccent}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text-muted)]">
                  {data.verificationSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {certificates.map((cert, idx) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={cert.title}
                    className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden shadow-sm hover:shadow-lg hover:border-[var(--color-primary)]/50 transition-all duration-300 text-left flex flex-col cursor-pointer"
                  >
                    <div className="relative w-full aspect-[15/11] bg-[var(--color-bg-soft)] overflow-hidden">
                      <Image
                        src={cert.image}
                        alt={cert.alt}
                        fill
                        unoptimized
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <FiZoomIn className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="p-4 border-t border-[var(--color-border)]">
                      <h3 className="text-sm sm:text-base font-bold text-[var(--color-heading)] leading-snug">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[var(--color-primary)]">
                        {cert.issuer}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Editorial Verification Standards Split */}
          <div className="pt-8 border-t border-[var(--color-border)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-heading)] leading-snug">
                {data.verificationTitle}
              </h2>
              <div className="w-14 h-0.5 bg-[var(--color-primary)]" />
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed pt-1">
                {data.verificationSubtitle}
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
              {data.verificationPoints.map((pt, idx) => (
                <div
                  key={`vp-${idx}`}
                  className="py-4 sm:py-5 flex items-baseline gap-4 sm:gap-6"
                >
                  <span className="text-xs font-bold tracking-widest text-[var(--color-primary)] shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm sm:text-base text-[var(--color-heading)] leading-relaxed">
                    {pt}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Certificate Lightbox Modal */}
        {activeCert && activeIndex !== null && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
          >
            <div
              className="relative w-full max-w-3xl rounded-2xl overflow-hidden border border-white/20 bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/15">
                <div>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {activeCert.title}
                  </p>
                  <p className="text-xs text-white/70">{activeCert.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close certificate preview"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>

              <div className="relative w-full aspect-[15/11] bg-black">
                <Image
                  src={activeCert.image}
                  alt={activeCert.alt}
                  fill
                  unoptimized
                  className="object-contain"
                />

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous certificate"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-white hover:text-black text-white border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next certificate"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-white hover:text-black text-white border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
