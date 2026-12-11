import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface InfoGridPageContentProps {
  data?: InfoSectionPageData;
}

export function InfoGridPageContent({ data }: InfoGridPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="text-center mb-8 lg:mb-10">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)]">
              {data.introTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)] max-w-2xl mx-auto">
              {data.introSubtitle}
            </p>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              data.items.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {data.items.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden shadow-sm hover:shadow-md hover:border-[var(--color-primary)]/50 transition-all flex flex-col"
              >
                {item.image && (
                  <div className="relative w-full aspect-[16/10] bg-[var(--color-primary-dark)] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt || item.title}
                      fill
                      unoptimized
                      className="object-cover object-center"
                    />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-block rounded-md bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-2.5 py-1 text-xs font-bold">
                        {item.badge}
                      </span>
                      <span className="text-xs font-medium text-[var(--color-text-muted)]">
                        {item.meta}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-[var(--color-heading)] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-[var(--color-text)] leading-relaxed">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.points.map((pt, idx) => (
                        <li
                          key={`${item.id}-pt-${idx}`}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--color-text)]"
                        >
                          <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href={data.ctaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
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

