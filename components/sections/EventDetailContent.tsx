import Image from 'next/image';
import Link from 'next/link';
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUser,
  FiUsers,
} from 'react-icons/fi';
import { EventItem, EventsPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface EventDetailContentProps {
  event?: EventItem;
  pageData?: EventsPageData;
}

export function EventDetailContent({ event, pageData }: EventDetailContentProps) {
  if (!pageData) return null;

  if (!event) {
    return (
      <>
        <Breadcrumb data={pageData.banner} />
        <section className="w-full py-14 bg-[var(--color-bg-main)] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-[var(--color-heading)]">
              {pageData.notFoundTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {pageData.notFoundSubtitle}
            </p>
            <Link
              href="/events"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3 text-sm font-semibold text-white transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>{pageData.backLabel}</span>
            </Link>
          </div>
        </section>
      </>
    );
  }

  const detailBanner = {
    ...pageData.banner,
    paths: [
      ...pageData.banner.paths.slice(0, -1),
      {
        id: 'parent-events',
        label: pageData.banner.paths[pageData.banner.paths.length - 1]?.label || '',
        href: '/events',
      },
      { id: event.id, label: event.title },
    ],
  };

  return (
    <>
      <Breadcrumb data={detailBanner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-x-clip">
        <div className="max-w-[1240px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Editorial Content */}
            <div className="lg:col-span-7 space-y-10">
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-md bg-[var(--color-bg-soft)]">
                <Image
                  src={event.image}
                  alt={event.alt}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>

              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                  {event.category}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)] leading-tight">
                  {event.title}
                </h2>
                <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed">
                  {event.overview}
                </p>
              </div>

              <div className="pt-6 border-t border-[var(--color-border)]">
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-heading)] mb-5">
                  {pageData.highlightsTitle}
                </h3>
                <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                  {event.highlights.map((hl, idx) => (
                    <div key={`ev-hl-${idx}`} className="py-4 flex items-baseline gap-5">
                      <span className="text-xs font-bold tracking-widest text-[var(--color-primary)] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base text-[var(--color-heading)] leading-relaxed">
                        {hl}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Event Details & Booking Panel */}
            <aside className="lg:col-span-5 lg:sticky lg:top-32 self-start">
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-7 sm:p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5 pb-4 border-b border-[var(--color-border)]">
                    <FiCalendar className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {pageData.dateLabel}
                      </div>
                      <div className="text-base font-bold text-[var(--color-heading)] mt-0.5">
                        {event.date}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pb-4 border-b border-[var(--color-border)]">
                    <FiClock className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {pageData.timeLabel}
                      </div>
                      <div className="text-base font-bold text-[var(--color-heading)] mt-0.5">
                        {event.time}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pb-4 border-b border-[var(--color-border)]">
                    <FiMapPin className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {pageData.locationLabel}
                      </div>
                      <div className="text-base font-bold text-[var(--color-heading)] mt-0.5">
                        {event.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pb-4 border-b border-[var(--color-border)]">
                    <FiUser className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {pageData.instructorLabel}
                      </div>
                      <div className="text-base font-bold text-[var(--color-heading)] mt-0.5">
                        {event.instructor}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <FiUsers className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {pageData.spotsLabel}
                      </div>
                      <div className="text-base font-bold text-[var(--color-heading)] mt-0.5">
                        {event.spots}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <span>{pageData.bookCtaLabel}</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/events"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[var(--color-primary)] px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--color-heading)] transition-colors"
                  >
                    <FiArrowLeft className="w-4 h-4" />
                    <span>{pageData.backLabel}</span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

