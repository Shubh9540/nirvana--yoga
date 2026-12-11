import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiAward, FiBookOpen, FiClock } from 'react-icons/fi';
import { ProgramItem, ProgramsPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface ProgramDetailContentProps {
  program?: ProgramItem;
  pageData?: ProgramsPageData;
}

export function ClassDetailContent({ program, pageData }: ProgramDetailContentProps) {
  if (!pageData) return null;

  if (!program) {
    return (
      <>
        <Breadcrumb data={pageData.banner} />
        <section className="w-full py-14 bg-[var(--color-bg-main)] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-[var(--color-heading)]">{pageData.notFoundTitle}</h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">{pageData.notFoundSubtitle}</p>
            <Link
              href="/classes"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3 text-sm font-semibold text-white transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>{pageData.backToProgramsLabel}</span>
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
        id: 'parent-classes',
        label: pageData.banner.paths[pageData.banner.paths.length - 1]?.label || '',
        href: '/classes',
      },
      { id: program.id, label: program.title },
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
                  src={program.image}
                  alt={program.alt}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>

              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                  {program.level}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)] leading-tight">
                  {program.title}
                </h2>
                <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed">
                  {program.overview}
                </p>
              </div>

              {/* Practice Highlights */}
              <div className="pt-6 border-t border-[var(--color-border)]">
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-heading)] mb-5">
                  {pageData.highlightsTitle}
                </h3>
                <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                  {program.highlights.map((hl, idx) => (
                    <div key={`hl-${idx}`} className="py-4 flex items-baseline gap-5">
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

              {/* Key Wellness Benefits */}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--color-heading)] mb-4">
                  {pageData.careersTitle}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {program.careers.map((benefit, idx) => (
                    <span
                      key={`car-${idx}`}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--color-heading)]"
                    >
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Summary & Booking Panel */}
            <aside className="lg:col-span-5 lg:sticky lg:top-32 self-start">
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-7 sm:p-8 space-y-6">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5 pb-5 border-b border-[var(--color-border)]">
                    <FiClock className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {pageData.durationLabel}
                      </div>
                      <div className="text-base font-bold text-[var(--color-heading)] mt-1">
                        {program.duration}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pb-5 border-b border-[var(--color-border)]">
                    <FiAward className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {pageData.affiliationLabel}
                      </div>
                      <div className="text-base font-bold text-[var(--color-heading)] mt-1">
                        {program.affiliation}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <FiBookOpen className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                        {pageData.eligibilityLabel}
                      </div>
                      <div className="text-base font-bold text-[var(--color-heading)] mt-1">
                        {program.eligibility}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <Link
                    href="/membership"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <span>{pageData.applyButtonLabel}</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/classes"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[var(--color-primary)] px-6 py-3 text-xs sm:text-sm font-semibold text-[var(--color-heading)] transition-colors"
                  >
                    <FiArrowLeft className="w-4 h-4" />
                    <span>{pageData.backToProgramsLabel}</span>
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
