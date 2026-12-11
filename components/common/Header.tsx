'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowRight, FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import { HeaderData } from '@/types/templates.types';

interface HeaderProps {
  data?: HeaderData;
}

export function Header({ data }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!data) return null;

  const isTransparent = !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-black/55 via-black/20 to-transparent border-b-0'
            : 'bg-black/95 backdrop-blur-md border-b border-white/15 shadow-lg'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-24 lg:h-28 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0 flex items-center group" aria-label={data.logoAlt}>
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={260}
              height={260}
              priority
              unoptimized
              className="h-20 sm:h-24 lg:h-[112px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <nav aria-label={data.logoAlt} className="hidden xl:flex items-center gap-1">
            {data.navLinks.map((link) => {
              const hasChildren = Boolean(link.children && link.children.length > 0);
              const isChildActive = link.children?.some((c) => pathname.startsWith(c.href));
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href) || Boolean(isChildActive);
              const isOpen = openDropdown === link.id;

              if (!hasChildren) {
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    className={`px-3.5 py-2 text-[15px] font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-white border-b-2 border-white'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <div
                  key={link.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : link.id)}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[15px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'text-white border-b-2 border-white'
                        : 'text-white/85 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2 w-64 z-50">
                      <ul className="rounded-xl bg-white border border-[var(--color-border)] shadow-xl py-2">
                        {link.children?.map((sub) => {
                          const subActive = pathname === sub.href;
                          return (
                            <li key={sub.id}>
                              <Link
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className={`block px-4 py-2 text-sm transition-colors ${
                                  subActive
                                    ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-semibold'
                                    : 'text-[var(--color-heading)] hover:text-[var(--color-primary)] hover:bg-[var(--color-bg-main)]'
                                }`}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={data.ctaHref}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={data.logoAlt}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <FiMenu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            aria-label={data.logoAlt}
            className="relative z-10 w-full max-w-xs h-full bg-[var(--color-primary)] border-l border-white/15 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <Image
                  src={data.logo}
                  alt={data.logoAlt}
                  width={220}
                  height={58}
                  unoptimized
                  className="h-12 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={data.ctaLabel}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[var(--color-accent)] hover:text-[var(--color-primary-dark)] text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <ul className="mt-5 space-y-1.5">
                {data.navLinks.map((link) => {
                  const hasChildren = Boolean(link.children && link.children.length > 0);
                  const isExpanded = mobileExpanded === link.id;
                  const isActive =
                    link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);

                  if (!hasChildren) {
                    return (
                      <li key={link.id}>
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className={`block rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                            isActive
                              ? 'bg-[var(--color-accent)] text-[var(--color-primary-dark)] font-semibold'
                              : 'text-white/95 hover:text-white hover:bg-white/10'
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li key={link.id}>
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(isExpanded ? null : link.id)}
                        aria-expanded={isExpanded}
                        className="w-full flex items-center justify-between rounded-lg px-4 py-2.5 text-base font-medium text-white/95 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <span>{link.label}</span>
                        <FiChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <ul className="mt-1 ml-3 pl-3 border-l border-white/20 space-y-1">
                          {link.children?.map((sub) => (
                            <li key={sub.id}>
                              <Link
                                href={sub.href}
                                onClick={() => setMenuOpen(false)}
                                className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                                  pathname === sub.href
                                    ? 'bg-[var(--color-accent)] text-[var(--color-primary-dark)] font-semibold'
                                    : 'text-white/85 hover:text-white hover:bg-white/10'
                                }`}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            <Link
              href={data.ctaHref}
              onClick={() => setMenuOpen(false)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all"
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
