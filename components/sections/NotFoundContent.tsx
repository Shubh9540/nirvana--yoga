import Link from 'next/link';
import { FiArrowRight, FiCompass, FiHome } from 'react-icons/fi';
import { FaSpa } from 'react-icons/fa';
import { NotFoundPageData } from '@/types/templates.types';

interface NotFoundContentProps {
  data?: NotFoundPageData;
}

export function NotFoundContent({ data }: NotFoundContentProps) {
  if (!data) return null;

  return (
    <section className="-mt-20 lg:-mt-24 pt-28 lg:pt-36 pb-12 lg:pb-16 w-full hero-surface overflow-hidden">
      <div className="max-w-[960px] mx-auto px-4 lg:px-8">
        <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] shadow-lg overflow-hidden">
          <div className="hero-surface px-6 py-10 sm:px-12 sm:py-12 text-center text-white">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--color-accent)]">
              <FaSpa className="w-4 h-4 shrink-0" />
              <span>{data.eyebrow}</span>
            </div>

            <div className="mt-2 font-[family-name:var(--font-display-site)] text-6xl sm:text-8xl font-bold text-[var(--color-accent)] leading-none">
              {data.codeLabel}
            </div>

            <h1 className="mt-4 text-2xl sm:text-4xl font-semibold text-white leading-tight">
              {data.title}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl mx-auto leading-relaxed">
              {data.description}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href={data.homeCtaHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] px-7 py-3 text-sm font-semibold text-[var(--color-primary-dark)] shadow-md transition-colors"
              >
                <FiHome className="w-4 h-4" />
                <span>{data.homeCtaLabel}</span>
              </Link>
              <Link
                href={data.secondaryCtaHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 hover:bg-white hover:text-[var(--color-primary-dark)] px-7 py-3 text-sm font-semibold text-white transition-colors"
              >
                <FiCompass className="w-4 h-4" />
                <span>{data.secondaryCtaLabel}</span>
              </Link>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-[var(--color-card)]">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text-muted)] text-center mb-4">
              {data.quickLinksTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {data.quickLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-main)] hover:border-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-[var(--color-heading)] hover:text-[var(--color-primary)] flex items-center justify-between transition-colors"
                >
                  <span>{link.label}</span>
                  <FiArrowRight className="w-4 h-4 text-[var(--color-primary)] transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

