import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiCheckCircle, FiClock, FiUser } from 'react-icons/fi';
import { BlogArticle, BlogPageData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface BlogDetailContentProps {
  article?: BlogArticle;
  pageData?: BlogPageData;
}

export function BlogDetailContent({ article, pageData }: BlogDetailContentProps) {
  if (!pageData) return null;

  if (!article) {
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
              href="/blog"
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

  const relatedArticles = pageData.articles.filter((item) => item.id !== article.id);

  const detailBanner = {
    ...pageData.banner,
    paths: [
      ...pageData.banner.paths.slice(0, -1),
      {
        id: 'parent-blog',
        label: pageData.banner.paths[pageData.banner.paths.length - 1]?.label || '',
        href: '/blog',
      },
      { id: article.id, label: article.title },
    ],
  };

  return (
    <>
      <Breadcrumb data={detailBanner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 space-y-8">
          <div className="relative w-full aspect-[16/9] lg:aspect-[21/9] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-lg">
            <Image
              src={article.image}
              alt={article.alt}
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-5 text-base sm:text-[17px] text-[var(--color-text)] leading-[1.85]">
              {article.paragraphs.map((para, idx) => (
                <p key={`p-${idx}`}>{para}</p>
              ))}
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[var(--color-heading)] mb-4">
                  {pageData.takeawaysTitle}
                </h2>
                <ul className="space-y-3">
                  {article.takeaways.map((tk, idx) => (
                    <li
                      key={`tk-${idx}`}
                      className="flex items-start gap-2.5 text-sm text-[var(--color-text)] leading-relaxed"
                    >
                      <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-1" />
                      <span>{tk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm">
                <h2 className="text-lg font-bold text-[var(--color-heading)] mb-4">
                  {pageData.moreArticlesTitle}
                </h2>
                <ul className="space-y-3.5">
                  {relatedArticles.map((rel) => (
                    <li key={rel.id} className="pb-3 border-b border-[var(--color-border)] last:border-b-0 last:pb-0">
                      <Link
                        href={`/blog/${rel.id}`}
                        className="group block"
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                          {rel.category}
                        </span>
                        <span className="block text-sm font-bold text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors mt-0.5 leading-snug">
                          {rel.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
