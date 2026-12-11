import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface TransformationsPageContentProps {
  data?: InfoSectionPageData;
}

export function TransformationsPageContent({ data }: TransformationsPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
              {data.introTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)]">
              {data.introSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {data.items.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {item.image && (
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--color-bg-soft)]">
                      <Image
                        src={item.image}
                        alt={item.imageAlt || item.title}
                        fill
                        unoptimized
                        className="object-cover object-center"
                      />
                    </div>
                  )}

                  <div className="p-6">
                    <span className="inline-block rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>

                    <h3 className="mt-3 text-xl font-bold text-[var(--color-heading)] leading-snug">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[var(--color-text-muted)]">
                      {item.meta}
                    </p>

                    <p className="mt-3 text-sm text-[var(--color-text)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-[var(--color-border)] space-y-2">
                  {item.points.map((pt, idx) => (
                    <div
                      key={`${item.id}-pt-${idx}`}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[var(--color-heading)]"
                    >
                      <FiCheck className="w-4 h-4 text-[var(--color-primary)] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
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

