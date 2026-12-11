'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiAward, FiClock } from 'react-icons/fi';
import { ProgramsPageData, ServicesData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface ProgramsPageContentProps {
  pageData?: ProgramsPageData;
  servicesData?: ServicesData;
}

export function ClassesPageContent({ pageData, servicesData }: ProgramsPageContentProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>('ALL');

  if (!pageData || !servicesData) return null;

  const levels = Array.from(new Set(servicesData.items.map((item) => item.level)));
  const filteredItems =
    selectedLevel === 'ALL'
      ? servicesData.items
      : servicesData.items.filter((item) => item.level === selectedLevel);

  return (
    <>
      <Breadcrumb data={pageData.banner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8 lg:mb-10">
            <button
              type="button"
              onClick={() => setSelectedLevel('ALL')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                selectedLevel === 'ALL'
                  ? 'bg-[var(--color-primary)] text-white shadow-sm'
                  : 'bg-[var(--color-bg-soft)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-primary)]'
              }`}
            >
              {pageData.filterAllLabel}
            </button>
            {levels.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setSelectedLevel(lvl)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-[var(--color-primary)] text-white shadow-sm'
                    : 'bg-[var(--color-bg-soft)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-primary)]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="group rounded-xl overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-primary)]/60 bg-[var(--color-card)] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--color-primary-dark)]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    unoptimized
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 rounded-md bg-[var(--color-primary-deep)]/90 px-2.5 py-1 text-xs font-semibold text-[var(--color-accent)]">
                    {item.level}
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--color-text-muted)] mb-2">
                      <span className="inline-flex items-center gap-1">
                        <FiClock className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                        <span>{item.duration}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiAward className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                        <span>{item.affiliation}</span>
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-bold text-[var(--color-heading)] leading-snug">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-sm text-[var(--color-text)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <Link
                    href={`/classes/${item.id}`}
                    className="mt-5 pt-3.5 border-t border-[var(--color-border)] inline-flex items-center justify-between text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] transition-colors"
                  >
                    <span>{servicesData.detailCtaLabel}</span>
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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

