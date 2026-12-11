import Link from 'next/link';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { AdmissionsPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface MembershipPageContentProps {
  data?: AdmissionsPageData;
}

export function MembershipPageContent({ data }: MembershipPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      {/* 3-Step Onboarding Strip */}
      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              {data.stepsEyebrow}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
              {data.stepsTitle} {data.stepsTitleAccent}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.steps.map((step) => (
              <div
                key={step.id}
                className="border-t-2 border-[var(--color-primary)] pt-5 flex flex-col gap-2"
              >
                <span className="text-xs font-bold tracking-widest text-[var(--color-primary)]">
                  {step.stepNumber}
                </span>
                <h3 className="text-xl font-bold text-[var(--color-heading)]">{step.title}</h3>
                <p className="text-sm text-[var(--color-text)] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Plan Cards */}
      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-soft)] border-t border-[var(--color-border)] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-primary)]">
              {data.scholarshipsEyebrow}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[var(--color-heading)]">
              {data.scholarshipsTitle} {data.scholarshipsTitleAccent}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {data.scholarships.map((plan, idx) => {
              const isFeatured = idx === 1;
              return (
                <article
                  key={plan.id}
                  className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                    isFeatured
                      ? 'bg-[var(--color-card)] border-2 border-[var(--color-primary)] shadow-lg'
                      : 'bg-[var(--color-card)] border border-[var(--color-border)] shadow-sm'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                        isFeatured
                          ? 'bg-[var(--color-primary)] text-white'
                          : 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                      }`}
                    >
                      {plan.criteria}
                    </span>

                    <h3 className="mt-4 text-2xl font-bold text-[var(--color-heading)]">
                      {plan.title}
                    </h3>

                    <div className="my-5 border-t border-[var(--color-border)]" />

                    <p className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                      <FiCheck className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                      <span>{plan.benefit}</span>
                    </p>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/contact"
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                        isFeatured
                          ? 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white shadow-sm'
                          : 'border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white'
                      }`}
                    >
                      <span>{plan.title}</span>
                      <FiArrowRight className="w-4 h-4" />
                    </Link>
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
