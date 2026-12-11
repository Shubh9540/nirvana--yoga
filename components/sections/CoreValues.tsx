import { CoreValuesData } from '@/types/templates.types';

interface CoreValuesProps {
  data?: CoreValuesData;
}

export function CoreValues({ data }: CoreValuesProps) {
  if (!data || data.values.length === 0) return null;

  return (
    <section className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] border-t border-[var(--color-border)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="text-center mb-8 lg:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--color-heading)]">
            {data.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text-muted)] max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.values.map((val) => (
            <article
              key={val.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm hover:border-[var(--color-primary)]/50 transition-colors"
            >
              <div className="w-10 h-1 bg-[var(--color-primary)] rounded-full mb-4" />
              <h3 className="text-lg font-bold text-[var(--color-heading)]">{val.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-text)] leading-relaxed">
                {val.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
