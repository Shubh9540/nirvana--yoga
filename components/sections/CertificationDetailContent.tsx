import Link from 'next/link';
import { FiArrowLeft, FiAward, FiCheckCircle } from 'react-icons/fi';
import { AffiliationPartner, AffiliationsPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface AffiliationDetailContentProps {
  partner?: AffiliationPartner;
  pageData?: AffiliationsPageData;
}

export function CertificationDetailContent({ partner, pageData }: AffiliationDetailContentProps) {
  if (!pageData) return null;

  if (!partner) {
    return (
      <>
        <Breadcrumb data={pageData.banner} />
        <section className="w-full py-12 bg-[var(--color-bg-main)] overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-[var(--color-heading)]">
              {pageData.notFoundTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              {pageData.notFoundSubtitle}
            </p>
            <Link
              href="/certifications"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white"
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
        id: 'parent-certifications',
        label: pageData.banner.paths[pageData.banner.paths.length - 1]?.label || '',
        href: '/certifications',
      },
      { id: partner.id, label: partner.name },
    ],
  };

  return (
    <>
      <Breadcrumb data={detailBanner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[var(--color-heading)] mb-4">
              {pageData.streamsTitle}
            </h2>
            <ul className="space-y-3">
              {partner.approvedStreams.map((stream, idx) => (
                <li
                  key={`st-${idx}`}
                  className="flex items-start gap-3 text-sm text-[var(--color-text)]"
                >
                  <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                  <span>{stream}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[var(--color-heading)] mb-4">
              {pageData.stepsTitle}
            </h2>
            <ul className="space-y-3">
              {partner.verificationSteps.map((step, idx) => (
                <li
                  key={`vs-${idx}`}
                  className="flex items-start gap-3 text-sm text-[var(--color-text)]"
                >
                  <FiCheckCircle className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-1" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

