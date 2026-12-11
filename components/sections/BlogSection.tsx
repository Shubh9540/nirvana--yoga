import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import { BlogPageData } from '@/types/templates.types';

interface BlogSectionProps {
  data?: BlogPageData;
}

export function BlogSection({ data }: BlogSectionProps) {
  if (!data) return null;

  const featuredArticles = data.articles.slice(0, 3);

  return (
    <section
      id="blog"
      className="w-full py-12 lg:py-16 bg-[var(--color-bg-main)] border-t border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            {data.homeEyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.18] text-[var(--color-heading)] tracking-tight">
            {data.homeTitleWhite} {data.homeTitleAccent}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {featuredArticles.map((article) => (
            <article key={article.id} className="group flex flex-col">
              <Link
                href={`/blog/${article.id}`}
                className="relative w-full aspect-square overflow-hidden bg-[var(--color-bg-soft)] block"
              >
                <Image
                  src={article.image}
                  alt={article.alt}
                  fill
                  unoptimized
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <h3 className="mt-4 text-sm sm:text-[15px] font-medium uppercase tracking-[0.06em] text-[var(--color-heading)] leading-relaxed">
                <Link href={`/blog/${article.id}`} className="hover:opacity-75 transition-opacity">
                  {article.title}
                </Link>
              </h3>

              <div className="mt-2.5">
                <Link
                  href={`/blog/${article.id}`}
                  className="inline-block text-xs font-semibold text-[var(--color-heading)] underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  {data.readMoreLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-primary)] bg-transparent hover:bg-[var(--color-primary)] px-7 py-3 text-sm font-semibold text-[var(--color-primary)] hover:text-white transition-colors"
          >
            <span>{data.viewAllLabel}</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
