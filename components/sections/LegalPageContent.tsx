import { LegalPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface LegalPageContentProps {
  data?: LegalPageData;
}

export function LegalPageContent({ data }: LegalPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[900px] mx-auto px-4 lg:px-8 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            {data.lastUpdated}
          </p>

          {data.sections.map((sec) => (
            <div
              key={sec.id}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6"
            >
              <h2 className="text-lg sm:text-xl font-bold text-[var(--color-heading)]">
                {sec.heading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

