import Link from 'next/link';
import { FiArrowRight, FiLayers } from 'react-icons/fi';
import { SitemapPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface SitemapPageContentProps {
  data?: SitemapPageData;
}

export function SitemapPageContent({ data }: SitemapPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {data.groups.map((group) => (
            <article
              key={group.id}
              className="h-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm hover:shadow-md hover:border-[var(--color-primary)]/50 transition-all flex flex-col"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                  <FiLayers className="w-4 h-4" />
                </div>
                <h2 className="text-lg font-bold text-[var(--color-heading)] leading-snug">
                  {group.title}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mb-4">
                {group.description}
              </p>

              <ul className="space-y-2.5 pt-3.5 border-t border-[var(--color-border)] flex-1">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className="group flex items-start gap-2 text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
                    >
                      <FiArrowRight className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
