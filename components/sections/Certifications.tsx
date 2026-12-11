import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiAward, FiCheckCircle, FiShield, FiStar } from 'react-icons/fi';
import { AffiliationsData } from '@/types/templates.types';

interface CertificationsProps {
  data?: AffiliationsData;
  showCta?: boolean;
}

function renderFeatureIcon(idx: number) {
  switch (idx) {
    case 0:
      return <FiAward className="w-4 h-4 text-[var(--color-primary)] shrink-0" />;
    case 1:
      return <FiShield className="w-4 h-4 text-[var(--color-primary)] shrink-0" />;
    default:
      return <FiCheckCircle className="w-4 h-4 text-[var(--color-primary)] shrink-0" />;
  }
}

export function Certifications({ data, showCta = true }: CertificationsProps) {
  if (!data) return null;

  const featured = data.partners.slice(0, 3);

  return (
    <section
      id="certifications"
      className="w-full py-12 lg:py-16 bg-[var(--color-bg-soft)] border-y border-[var(--color-border)] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Badge, Heading, Subtitle, 3 Highlight Pills & CTA */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
              <FiStar className="w-3.5 h-3.5 fill-current" />
              <span>{data.eyebrow}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] text-[var(--color-heading)] tracking-tight">
              {data.titleWhite}{' '}
              <span className="text-[var(--color-primary)]">{data.titleAccent}</span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
              {data.subtitle}
            </p>

            <div className="space-y-3 pt-1">
              {featured.map((partner, idx) => (
                <Link
                  key={partner.id}
                  href={`/certifications/${partner.id}`}
                  className="flex items-center gap-3 rounded-xl border border-[var(--color-primary)]/20 bg-[var(--color-card)] hover:border-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-[var(--color-heading)] shadow-sm transition-colors"
                >
                  {renderFeatureIcon(idx)}
                  <span>{partner.name}</span>
                </Link>
              ))}
            </div>

            {showCta && (
              <div className="pt-2">
                <Link
                  href={data.ctaHref}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-colors"
                >
                  <span>{data.ctaLabel}</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Certificate Image */}
          <div className="lg:col-span-7">
            {data.image && (
              <div className="relative w-full aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] shadow-lg">
                <Image
                  src={data.image}
                  alt={data.imageAlt || `${data.titleWhite} ${data.titleAccent}`}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
