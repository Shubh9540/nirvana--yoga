import Image from 'next/image';
import Link from 'next/link';
import { FiArrowLeft, FiBookOpen, FiBriefcase, FiClock } from 'react-icons/fi';
import { FacultyPageData, TeamMember } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';

interface FacultyDetailContentProps {
  member?: TeamMember;
  pageData?: FacultyPageData;
}

export function InstructorDetailContent({ member, pageData }: FacultyDetailContentProps) {
  if (!pageData) return null;

  if (!member) {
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
              href="/instructors"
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

  const detailBanner = {
    ...pageData.banner,
    paths: [
      ...pageData.banner.paths.slice(0, -1),
      {
        id: 'parent-instructors',
        label: pageData.banner.paths[pageData.banner.paths.length - 1]?.label || '',
        href: '/instructors',
      },
      { id: member.id, label: member.name },
    ],
  };

  return (
    <>
      <Breadcrumb data={detailBanner} />

      <section className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <div className="relative w-full max-w-[340px] mx-auto aspect-[3/4] rounded-2xl overflow-hidden border border-[var(--color-border)] shadow-lg">
              <Image
                src={member.image}
                alt={member.alt}
                fill
                unoptimized
                className="object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="text-base text-[var(--color-text)] leading-relaxed">{member.bio}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4 flex items-start gap-3">
                <FiBookOpen className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase text-[var(--color-text-muted)]">
                    {pageData.departmentLabel}
                  </div>
                  <div className="text-sm font-bold text-[var(--color-heading)] mt-0.5">
                    {member.department}
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-4 flex items-start gap-3">
                <FiBriefcase className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase text-[var(--color-text-muted)]">
                    {pageData.experienceLabel}
                  </div>
                  <div className="text-sm font-bold text-[var(--color-heading)] mt-0.5">
                    {member.experience}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-5 flex items-start gap-3">
              <FiClock className="w-5 h-5 text-[var(--color-primary)] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold uppercase text-[var(--color-text-muted)]">
                  {pageData.officeHoursLabel}
                </div>
                <div className="text-sm font-semibold text-[var(--color-heading)] mt-0.5">
                  {member.officeHours}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[var(--color-heading)] mb-3">
                {pageData.subjectsTitle}
              </h2>
              <div className="flex flex-wrap gap-2">
                {member.subjects.map((subj, idx) => (
                  <span
                    key={`sub-${idx}`}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[var(--color-heading)]"
                  >
                    {subj}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

