import Image from 'next/image';
import Link from 'next/link';
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from 'react-icons/fa';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data?: FooterData;
}

function renderSocialIcon(platform: SocialLinkItem['platform']) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF className="w-4 h-4" />;
    case 'instagram':
      return <FaInstagram className="w-4 h-4" />;
    case 'youtube':
      return <FaYoutube className="w-4 h-4" />;
    case 'linkedin':
      return <FaLinkedinIn className="w-4 h-4" />;
  }
}

export function Footer({ data }: FooterProps) {
  if (!data) return null;

  const legalHrefs = new Set(['/privacy-policy', '/terms', '/sitemap']);
  const primaryLinks = data.quickLinks.filter((l) => !legalHrefs.has(l.href)).slice(0, 6);
  const secondaryLinks = data.quickLinks.filter((l) => !legalHrefs.has(l.href)).slice(6);
  const legalLinks = data.quickLinks.filter((l) => legalHrefs.has(l.href));

  return (
    <footer className="w-full bg-black text-white border-t border-white/10 pt-12 pb-8 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/15">
          {/* Column 1: Logo, Tagline & Socials */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center group" aria-label={data.logoAlt}>
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={200}
                height={200}
                unoptimized
                className="h-24 sm:h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </Link>

            <p className="text-lg sm:text-xl font-semibold leading-snug text-white">
              <span>{data.taglineWhite} </span>
              <span className="text-[var(--color-primary)]">{data.taglineAccent}</span>
            </p>

            <div className="flex items-center gap-3 pt-1">
              {data.socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] text-white flex items-center justify-center transition-colors"
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white mb-4">
              {data.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5">
              {primaryLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-[var(--color-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: More Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white mb-4">
              {data.brandName}
            </h3>
            <ul className="space-y-2.5">
              {secondaryLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 hover:text-[var(--color-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Studio Contact Info */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white mb-4">
              {data.addressTitle}
            </h3>

            <div className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-full bg-white/10 text-[var(--color-primary)] flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="w-4 h-4" />
              </span>
              <p className="text-sm text-white/80 leading-relaxed pt-1">
                {data.address}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white/10 text-[var(--color-primary)] flex items-center justify-center shrink-0">
                <FaPhoneAlt className="w-3.5 h-3.5" />
              </span>
              <a
                href={data.phoneHref}
                className="text-sm font-semibold text-white hover:text-[var(--color-primary)] transition-colors"
              >
                {data.phone}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white/10 text-[var(--color-primary)] flex items-center justify-center shrink-0">
                <FaEnvelope className="w-3.5 h-3.5" />
              </span>
              <a
                href={data.emailHref}
                className="text-sm font-semibold text-white hover:text-[var(--color-primary)] transition-colors"
              >
                {data.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Links + Copyright & Powered By Lestow */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <div className="flex flex-wrap items-center justify-center gap-5">
            {legalLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="text-center sm:text-right">
            <span>{data.copyrightPrefix}</span>
            <span className="font-semibold text-white">{data.copyrightBrand}</span>
            <span>{data.copyrightSuffix} </span>
            <span>{data.poweredByPrefix}</span>
            <a
              href={data.poweredByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-primary)] hover:underline"
            >
              {data.poweredByLabel}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
