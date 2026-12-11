'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiChevronLeft, FiChevronRight, FiPlus, FiX } from 'react-icons/fi';
import { GalleryData, GalleryItem, PageBannerData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface GalleryProps {
  data?: GalleryData;
  banner?: PageBannerData;
  showCta?: boolean;
}

interface MosaicPhotoProps {
  item: GalleryItem;
  index: number;
  heightClass: string;
  onOpen: (index: number) => void;
}

function MosaicPhoto({ item, index, heightClass, onOpen }: MosaicPhotoProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={item.caption}
      className={`group relative w-full ${heightClass} rounded-xl overflow-hidden bg-[var(--color-bg-soft)] shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer block`}
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        unoptimized
        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
      />
    </button>
  );
}

export function Gallery({ data, banner, showCta = true }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [showNoMoreNote, setShowNoMoreNote] = useState<boolean>(false);

  const items = data?.items ?? [];
  const displayedItems = showCta ? items.slice(0, 6) : items.slice(0, visibleCount);
  const total = displayedItems.length;
  const hasMore = visibleCount < items.length;

  const handleLoadMore = () => {
    if (visibleCount < items.length) {
      setVisibleCount((prev) => prev + 3);
      setShowNoMoreNote(false);
    } else {
      setShowNoMoreNote(true);
    }
  };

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

  const activeItem = activeIndex !== null ? displayedItems[activeIndex] : null;

  return (
    <>
      {banner && <Breadcrumb data={banner} />}
      <section
        id="gallery"
        className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden"
      >
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              {data.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.18] text-[var(--color-heading)] tracking-tight">
              {data.titleWhite} {data.titleAccent}
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-[var(--color-text-muted)]">
              {data.subtitle}
            </p>
          </div>

          {showCta && displayedItems.length >= 6 ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:h-[560px]">
              {/* Column 1: shorter top + taller bottom */}
              <div className="flex flex-col gap-4 h-full">
                <MosaicPhoto
                  item={displayedItems[0]}
                  index={0}
                  heightClass="h-[220px] lg:h-[42%]"
                  onOpen={setActiveIndex}
                />
                <MosaicPhoto
                  item={displayedItems[1]}
                  index={1}
                  heightClass="h-[260px] lg:flex-1"
                  onOpen={setActiveIndex}
                />
              </div>

              {/* Column 2: taller top + shorter bottom */}
              <div className="flex flex-col gap-4 h-full">
                <MosaicPhoto
                  item={displayedItems[2]}
                  index={2}
                  heightClass="h-[260px] lg:flex-1"
                  onOpen={setActiveIndex}
                />
                <MosaicPhoto
                  item={displayedItems[3]}
                  index={3}
                  heightClass="h-[220px] lg:h-[40%]"
                  onOpen={setActiveIndex}
                />
              </div>

              {/* Column 3: balanced split matching equal bottom */}
              <div className="flex flex-col gap-4 h-full">
                <MosaicPhoto
                  item={displayedItems[4]}
                  index={4}
                  heightClass="h-[230px] lg:h-[46%]"
                  onOpen={setActiveIndex}
                />
                <MosaicPhoto
                  item={displayedItems[5]}
                  index={5}
                  heightClass="h-[250px] lg:flex-1"
                  onOpen={setActiveIndex}
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedItems.map((item, idx) => (
                <MosaicPhoto
                  key={item.id}
                  item={item}
                  index={idx}
                  heightClass="aspect-[4/3]"
                  onOpen={setActiveIndex}
                />
              ))}
            </div>
          )}

          {showCta && data.ctaLabel && data.ctaHref && (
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

          {!showCta && data.loadMoreLabel && (
            <div className="mt-10 text-center space-y-3">
              <button
                type="button"
                onClick={handleLoadMore}
                className={`inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold shadow-sm transition-colors cursor-pointer ${
                  hasMore
                    ? 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white'
                    : 'bg-[var(--color-bg-soft)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]/40'
                }`}
              >
                <FiPlus className="w-4 h-4" />
                <span>{data.loadMoreLabel}</span>
              </button>

              {showNoMoreNote && data.noMoreLabel && (
                <p className="text-xs sm:text-sm font-medium text-[var(--color-text-muted)]">
                  {data.noMoreLabel}
                </p>
              )}
            </div>
          )}
        </div>

        {activeItem && activeIndex !== null && (
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
            onClick={() => setActiveIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
          >
            <div
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden border border-white/20 bg-black shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/15">
                <p className="text-sm sm:text-base font-semibold text-white">
                  {activeItem.caption}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>

              <div className="relative w-full aspect-[16/10] bg-black">
                <Image
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fill
                  unoptimized
                  className="object-contain"
                />

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 hover:bg-white hover:text-black text-white border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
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
