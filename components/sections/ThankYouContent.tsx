import Link from 'next/link';
import { FiArrowRight, FiCheckCircle, FiHome } from 'react-icons/fi';
import { ThankYouPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface ThankYouContentProps {
  data?: ThankYouPageData;
}

export function ThankYouContent({ data }: ThankYouContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[880px] mx-auto px-4 lg:px-8">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-10 shadow-md">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] px-3.5 py-1 text-xs font-semibold">
              <FiCheckCircle className="w-4 h-4 text-emerald-600" />
              <span>{data.badge}</span>
            </div>

            <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-[var(--color-heading)] leading-snug">
              {data.title}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
              {data.description}
            </p>

            <div className="mt-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-main)] p-5 sm:p-6">
              <h3 className="text-base font-semibold text-[var(--color-heading)] mb-3">
                {data.nextStepsTitle}
              </h3>
              <ul className="space-y-2.5">
                {data.nextSteps.map((step, idx) => (
                  <li
                    key={`ty-step-${idx}`}
                    className="flex items-start gap-2.5 text-sm text-[var(--color-text)] leading-relaxed"
                  >
                    <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href={data.homeCtaHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors"
              >
                <FiHome className="w-4 h-4" />
                <span>{data.homeCtaLabel}</span>
              </Link>
              <Link
                href={data.programsCtaHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-card)] hover:border-[var(--color-primary)] px-7 py-3 text-sm font-semibold text-[var(--color-heading)] transition-colors"
              >
                <span>{data.programsCtaLabel}</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

