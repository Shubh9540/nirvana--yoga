import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCalendar, FiClock, FiMapPin } from 'react-icons/fi';
import { EventsPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface EventsPageContentProps {
  data?: EventsPageData;
}

export function EventsPageContent({ data }: EventsPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
              {data.introTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)]">
              {data.introSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.items.map((item) => (
              <article
                key={item.id}
                className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <Link
                    href={`/events/${item.id}`}
                    className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--color-bg-soft)] block"
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      unoptimized
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3 py-1 text-xs font-bold">
                        {item.category}
                      </span>
                      <span className="text-xs font-semibold text-[var(--color-text-muted)]">
                        {item.spots}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-heading)] leading-snug">
                      <Link
                        href={`/events/${item.id}`}
                        className="hover:text-[var(--color-primary)] transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--color-text-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <FiCalendar className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                        <span>{item.date}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FiClock className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                        <span>{item.time}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FiMapPin className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                        <span>{item.location}</span>
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[var(--color-text)] leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[var(--color-text-muted)]">
                    {item.instructor}
                  </span>

                  <Link
                    href={`/events/${item.id}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
                  >
                    <span>{data.detailCtaLabel}</span>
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

