import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiClock, FiUser } from 'react-icons/fi';
import { BlogPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface BlogPageContentProps {
  data?: BlogPageData;
}

export function BlogPageContent({ data }: BlogPageContentProps) {
  if (!data) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-10 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.articles.map((article) => (
              <article
                key={article.id}
                className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden shadow-sm hover:shadow-md hover:border-[var(--color-primary)]/50 transition-all flex flex-col"
              >
                <div className="relative w-full aspect-[16/9] bg-[var(--color-bg-soft)] overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    fill
                    unoptimized
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)] bg-[var(--color-primary-soft)] px-2.5 py-0.5 rounded mb-2.5">
                      {article.category}
                    </span>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--color-text-muted)] mb-2">
                      <span className="inline-flex items-center gap-1">
                        <FiUser className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                        <span>{article.author}</span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiClock className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                        <span>{article.readTime}</span>
                      </span>
                      <span>{article.date}</span>
                    </div>

                    <h2 className="text-xl font-bold text-[var(--color-heading)] leading-snug">
                      {article.title}
                    </h2>

                    <p className="mt-2.5 text-sm text-[var(--color-text)] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${article.id}`}
                    className="mt-5 pt-3.5 border-t border-[var(--color-border)] inline-flex items-center justify-between text-sm font-semibold text-[var(--color-primary)] hover:underline transition-colors"
                  >
                    <span>{data.readMoreLabel}</span>
                    <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
