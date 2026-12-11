'use client';

import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { FaqData, PageBannerData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface FaqProps {
  data?: FaqData;
  banner?: PageBannerData;
}

export function Faq({ data, banner }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  if (!data) return null;

  return (
    <>
      {banner && <Breadcrumb data={banner} />}
      <section
        id="faq"
        className="w-full py-12 lg:py-16 bg-[var(--color-bg-soft)] border-t border-[var(--color-border)] overflow-hidden"
      >
        <div className="max-w-[920px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-8 lg:mb-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.18] text-[var(--color-heading)] tracking-tight">
              {data.titleWhite} {data.titleAccent}
            </h2>
          </div>

          <div className="space-y-3.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border transition-all overflow-hidden bg-[var(--color-card)] ${
                    isOpen
                      ? 'border-[var(--color-primary)]/40 shadow-md'
                      : 'border-[var(--color-border)]/70 shadow-sm hover:border-[var(--color-primary)]/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4.5 sm:px-7 sm:py-5 flex items-center justify-between gap-4 text-left font-medium text-sm sm:text-[15px] text-[var(--color-heading)] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <FiChevronDown
                      className={`w-4 h-4 text-[var(--color-heading)] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-5 text-sm text-[var(--color-text)] leading-relaxed border-t border-[var(--color-border)]/60 pt-3.5">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
