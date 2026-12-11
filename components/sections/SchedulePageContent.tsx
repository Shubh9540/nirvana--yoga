'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiClock, FiMapPin, FiUser } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface SchedulePageContentProps {
  data?: InfoSectionPageData;
}

export function SchedulePageContent({ data }: SchedulePageContentProps) {
  const [activeSlot, setActiveSlot] = useState<string>('All');

  if (!data) return null;

  const slotFilters = ['All', 'Morning', 'Midday', 'Evening'];
  const filteredItems =
    activeSlot === 'All'
      ? data.items
      : data.items.filter((item) =>
          item.meta.toLowerCase().includes(activeSlot.toLowerCase())
        );

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1140px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 lg:mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
                {data.introTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[var(--color-text-muted)] max-w-xl">
                {data.introSubtitle}
              </p>
            </div>

            {/* Time-of-day filter pills */}
            <div className="flex flex-wrap items-center gap-2">
              {slotFilters.map((slot) => {
                const isActive = activeSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setActiveSlot(slot)}
                    className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--color-primary)] text-white shadow-sm'
                        : 'border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] hover:border-[var(--color-primary)]'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timetable Rows */}
          <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="py-6 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:bg-[var(--color-bg-soft)]/60 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-xl transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-7 flex-1">
                  <div className="shrink-0 sm:w-44">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3.5 py-1.5 text-xs font-bold">
                      <FiClock className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.badge}</span>
                    </span>
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--color-heading)]">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[var(--color-text)] leading-relaxed max-w-2xl">
                      {item.description}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--color-text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <FiMapPin className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                        <span>{item.meta}</span>
                      </span>
                      {item.points[1] && (
                        <span className="inline-flex items-center gap-1.5">
                          <FiUser className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                          <span>{item.points[1]}</span>
                        </span>
                      )}
                      {item.points[0] && (
                        <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-card)] px-2.5 py-0.5 font-semibold text-[var(--color-heading)]">
                          {item.points[0]}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <Link
                    href={data.ctaHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <span>{data.ctaLabel}</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

