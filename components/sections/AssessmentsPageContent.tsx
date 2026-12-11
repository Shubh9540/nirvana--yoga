'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface AssessmentsPageContentProps {
  data?: InfoSectionPageData;
}

export function AssessmentsPageContent({ data }: AssessmentsPageContentProps) {
  const [selectedGoalIdx, setSelectedGoalIdx] = useState<number>(0);

  if (!data) return null;

  const trackOptions = data.items[3]?.points ?? [];

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-x-clip">
        <div className="max-w-[1240px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left 4-Step Assessment Timeline */}
            <div className="lg:col-span-7">
              <div className="mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)] leading-tight">
                  {data.introTitle}
                </h2>
                <div className="mt-3 w-14 h-0.5 bg-[var(--color-primary)]" />
                <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
                  {data.introSubtitle}
                </p>
              </div>

              <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {data.items.map((item, idx) => (
                  <article key={item.id} className="py-6 flex items-start gap-5">
                    <div className="w-11 h-11 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-bold text-sm flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </div>

                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--color-heading)]">
                          {item.title}
                        </h3>
                        <span className="text-xs font-semibold text-[var(--color-primary)]">
                          {item.meta}
                        </span>
                      </div>

                      <p className="text-sm text-[var(--color-text)] leading-relaxed">
                        {item.description}
                      </p>

                      <div className="pt-1 flex flex-wrap gap-2">
                        {item.points.map((pt, pIdx) => (
                          <span
                            key={`${item.id}-pt-${pIdx}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-3 py-1 text-xs font-medium text-[var(--color-heading)]"
                          >
                            <FiCheckCircle className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0" />
                            <span>{pt}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Right Sticky Interactive Goal Matcher */}
            <aside className="lg:col-span-5 lg:sticky lg:top-32 self-start">
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-7 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-primary)]">
                    {data.items[3]?.badge}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[var(--color-heading)]">
                    {data.items[3]?.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {data.items[3]?.description}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {trackOptions.map((option, idx) => {
                    const isSelected = selectedGoalIdx === idx;
                    return (
                      <button
                        key={`goal-${idx}`}
                        type="button"
                        onClick={() => setSelectedGoalIdx(idx)}
                        className={`w-full text-left rounded-xl border px-4 py-3.5 text-sm font-semibold transition-all flex items-center justify-between gap-3 cursor-pointer ${
                          isSelected
                            ? 'border-[var(--color-primary)] bg-[var(--color-card)] text-[var(--color-heading)] shadow-sm'
                            : 'border-[var(--color-border)] bg-[var(--color-card)]/60 text-[var(--color-text)] hover:border-[var(--color-primary)]/50'
                        }`}
                      >
                        <span>{option}</span>
                        <FiCheckCircle
                          className={`w-4 h-4 shrink-0 ${
                            isSelected ? 'text-[var(--color-primary)]' : 'text-[var(--color-border)]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <Link
                  href={data.ctaHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors"
                >
                  <span>{data.ctaLabel}</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

