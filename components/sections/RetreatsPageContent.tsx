import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheckCircle, FiClock, FiLayers } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface RetreatsPageContentProps {
  data?: InfoSectionPageData;
}

const FALLBACK_IMG = '/images/yoga/yoga-sanctuary.jpg';

export function RetreatsPageContent({ data }: RetreatsPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
              {data.introTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)]">
              {data.introSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {data.items.map((item) => {
              const cardImg = item.image || FALLBACK_IMG;

              return (
                <article
                  key={item.id}
                  className="group h-full rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--color-bg-soft)]">
                      <Image
                        src={cardImg}
                        alt={item.imageAlt || item.title}
                        fill
                        unoptimized
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 400 32"
                        preserveAspectRatio="none"
                        className="absolute bottom-0 left-0 w-full h-7 text-[var(--color-card)] fill-current pointer-events-none"
                      >
                        <path d="M0,32 L0,8 Q200,36 400,8 L400,32 Z" />
                      </svg>
                    </div>

                    <div className="px-5 pt-3 pb-5 text-center">
                      <h3 className="text-lg font-bold text-[var(--color-heading)] leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                        {item.description}
                      </p>

                      <div className="mt-4">
                        <Link
                          href={data.ctaHref}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-2 text-xs font-semibold text-white shadow-sm transition-colors"
                        >
                          <span>{data.ctaLabel}</span>
                          <FiArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[var(--color-border)] grid grid-cols-3 divide-x divide-[var(--color-border)] bg-[var(--color-bg-soft)]/50">
                    <div className="py-3 px-2 flex flex-col items-center justify-start text-center gap-1.5">
                      <FiClock className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                      <span className="text-[11px] font-medium text-[var(--color-text)] leading-snug">
                        {item.badge.split('•')[0].trim()}
                      </span>
                    </div>
                    <div className="py-3 px-2 flex flex-col items-center justify-start text-center gap-1.5">
                      <FiLayers className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                      <span className="text-[11px] font-medium text-[var(--color-text)] leading-snug">
                        {item.meta.split('•')[1]?.trim() || item.meta}
                      </span>
                    </div>
                    <div className="py-3 px-2 flex flex-col items-center justify-start text-center gap-1.5">
                      <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                      <span className="text-[11px] font-medium text-[var(--color-text)] leading-snug">
                        {item.points[0] || ''}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

