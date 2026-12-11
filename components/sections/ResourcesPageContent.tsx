'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiBookOpen, FiCheck } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface ResourcesPageContentProps {
  data?: InfoSectionPageData;
}

export function ResourcesPageContent({ data }: ResourcesPageContentProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  if (!data) return null;

  const categories = ['All', ...Array.from(new Set(data.items.map((item) => item.badge)))];
  const filteredItems =
    activeCategory === 'All'
      ? data.items
      : data.items.filter((item) => item.badge === activeCategory);

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
                {data.introTitle}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text-muted)] max-w-xl">
                {data.introSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--color-primary)] text-white shadow-sm'
                        : 'border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-heading)] hover:border-[var(--color-primary)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 sm:grid-cols-12"
              >
                {item.image && (
                  <div className="sm:col-span-5 relative min-h-[210px] sm:min-h-full bg-[var(--color-bg-soft)] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>
                )}

                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-bold">
                        <FiBookOpen className="w-3.5 h-3.5" />
                        <span>{item.badge}</span>
                      </span>
                      <span className="text-xs font-medium text-[var(--color-text-muted)]">
                        {item.meta}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[var(--color-heading)] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm text-[var(--color-text)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <ul className="pt-3 border-t border-[var(--color-border)] space-y-1.5">
                    {item.points.map((pt, idx) => (
                      <li
                        key={`${item.id}-pt-${idx}`}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--color-text)]"
                      >
                        <FiCheck className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href={data.ctaHref}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

