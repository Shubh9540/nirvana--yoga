import { WhyChooseFeature, WhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data?: WhyChooseUsData;
}

function renderYogaFeatureIcon(icon: WhyChooseFeature['icon']) {
  switch (icon) {
    case 'instructors':
      return (
        <div className="w-24 h-24 rounded-full bg-[#FFF1EB] flex items-center justify-center mb-5">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="w-16 h-16 text-[#E07A5F]"
            aria-hidden="true"
          >
            <circle cx="32" cy="14" r="5" stroke="currentColor" strokeWidth="2.2" />
            <path
              d="M20 34C20 27 25 22 32 22C39 22 44 27 44 34"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M14 44C20 40 26 42 32 42C38 42 44 40 50 44C46 49 39 51 32 51C25 51 18 49 14 44Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M25 32L32 37L39 32"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      );
    case 'styles':
      return (
        <div className="w-24 h-24 rounded-full bg-[#EBF7F4] flex items-center justify-center mb-5">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="w-16 h-16 text-[#2A9D8F]"
            aria-hidden="true"
          >
            <path
              d="M32 12C37 22 37 33 32 42C27 33 27 22 32 12Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M32 42C22 38 15 30 14 20C24 22 30 30 32 42Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M32 42C42 38 49 30 50 20C40 22 34 30 32 42Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M16 48C22 44 27 45 32 48C37 45 42 44 48 48"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case 'batches':
      return (
        <div className="w-24 h-24 rounded-full bg-[#FEF6E6] flex items-center justify-center mb-5">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="w-16 h-16 text-[#D9822B]"
            aria-hidden="true"
          >
            <circle cx="24" cy="18" r="4.5" stroke="currentColor" strokeWidth="2.2" />
            <path
              d="M16 44H48"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M22 44V30C22 27 24.5 25 27.5 25H34L44 33"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M28 35L42 44"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case 'supportive':
      return (
        <div className="w-24 h-24 rounded-full bg-[#F3EEFB] flex items-center justify-center mb-5">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="w-16 h-16 text-[#8B5CF6]"
            aria-hidden="true"
          >
            <circle cx="32" cy="24" r="7" stroke="currentColor" strokeWidth="2.2" />
            <path
              d="M32 10V13M32 35V38M18 24H21M43 24H46M22 14L24.5 16.5M39.5 31.5L42 34M42 14L39.5 16.5M24.5 31.5L22 34"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M18 48C23 42 28 42 32 46C36 42 41 42 46 48"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
  }
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  if (!data) return null;

  return (
    <section
      id="why-choose"
      className="w-full py-12 lg:py-16 bg-[var(--color-bg-soft)] border-y border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            {data.eyebrow}
          </p>

          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.16] text-[var(--color-heading)] tracking-tight">
            {data.titleWhite} {data.titleAccent}
          </h2>

          <p className="mt-3 text-xs sm:text-sm font-medium tracking-[0.12em] text-[var(--color-text-muted)]">
            {data.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.features.map((feature) => (
            <article
              key={feature.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-7 sm:p-8 text-center flex flex-col items-center justify-between shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="flex flex-col items-center">
                {renderYogaFeatureIcon(feature.icon)}

                <h3 className="text-lg sm:text-xl font-bold text-[var(--color-heading)] leading-snug">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm text-[var(--color-text)] leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <span className="mt-6 w-10 h-0.5 rounded-full bg-[var(--color-border)]" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
