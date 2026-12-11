import { FiCheckCircle, FiCompass, FiTarget } from 'react-icons/fi';
import { MissionVisionData } from '@/types/templates.types';

interface MissionVisionProps {
  data?: MissionVisionData;
}

export function MissionVision({ data }: MissionVisionProps) {
  if (!data || data.items.length === 0) return null;

  return (
    <section className="w-full py-10 lg:py-14 bg-[var(--color-bg-soft)] border-t border-[var(--color-border)] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {data.items.map((item, idx) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8 shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
                {idx === 0 ? <FiTarget className="w-6 h-6" /> : <FiCompass className="w-6 h-6" />}
              </div>

              <h2 className="text-2xl font-bold text-[var(--color-heading)]">{item.title}</h2>

              <p className="mt-3 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                {item.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {item.points.map((pt, pIdx) => (
                  <li
                    key={`${item.id}-${pIdx}`}
                    className="flex items-start gap-2.5 text-sm text-[var(--color-text)]"
                  >
                    <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
