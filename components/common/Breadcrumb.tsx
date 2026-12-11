import Image from 'next/image';
import Link from 'next/link';
import { FiChevronsRight } from 'react-icons/fi';
import { PageBannerData } from '@/types/templates.types';

interface BreadcrumbProps {
  data?: PageBannerData;
}

export function Breadcrumb({ data }: BreadcrumbProps) {
  if (!data) return null;

  const pageName = data.paths[data.paths.length - 1]?.label || `${data.title} ${data.titleAccent}`;

  return (
    <section className="relative -mt-20 lg:-mt-24 pt-28 lg:pt-36 pb-14 lg:pb-20 min-h-[280px] sm:min-h-[320px] lg:min-h-[360px] w-full flex items-center justify-center overflow-hidden bg-black">
      {data.bgImage && (
        <>
          <Image
            src={data.bgImage}
            alt={data.bgImageAlt || pageName}
            fill
            priority
            unoptimized
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
        </>
      )}

      <div className="relative z-10 w-full max-w-[1000px] mx-auto px-4 lg:px-8 text-center flex flex-col items-center">
        <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-bold text-white leading-[1.28] sm:leading-[1.26] lg:leading-[1.24] tracking-tight">
          {pageName}
        </h1>

        <nav
          aria-label={data.eyebrow}
          className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-white/90"
        >
          {data.paths.map((item, idx) => (
            <span key={item.id} className="inline-flex items-center gap-2">
              {idx > 0 && <FiChevronsRight className="w-3.5 h-3.5 text-white/75" />}
              {item.href ? (
                <Link
                  href={item.href}
                  className="hover:text-white underline-offset-4 hover:underline transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-white font-semibold">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}

