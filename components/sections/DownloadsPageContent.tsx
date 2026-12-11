import { FiDownload, FiFileText } from 'react-icons/fi';
import { InfoSectionPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface DownloadsPageContentProps {
  data?: InfoSectionPageData;
}

export function DownloadsPageContent({ data }: DownloadsPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1140px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
              {data.introTitle}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)]">
              {data.introSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.items.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-[var(--color-primary)]/40 transition-all flex flex-col justify-between gap-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                    <FiFileText className="w-6 h-6" />
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                      {item.badge}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--color-heading)] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--color-border)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {item.points.map((pt, idx) => (
                      <span
                        key={`${item.id}-pt-${idx}`}
                        className="rounded-full bg-[var(--color-bg-soft)] border border-[var(--color-border)] px-3 py-1 text-xs font-medium text-[var(--color-text-muted)]"
                      >
                        {pt}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.meta}
                    download
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <FiDownload className="w-4 h-4" />
                    <span>{data.ctaLabel}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

