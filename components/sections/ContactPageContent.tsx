import { FiClock, FiMail, FiMapPin, FiPhoneCall } from 'react-icons/fi';
import { ContactData, ContactPageData, FooterData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { Contact } from '@/components/sections/Contact';

interface ContactPageContentProps {
  data?: ContactPageData;
  footerData?: FooterData;
  contactData?: ContactData;
}

export function ContactPageContent({ data, footerData, contactData }: ContactPageContentProps) {
  if (!data || !footerData) return null;

  return (
    <>
      <Breadcrumb data={data.banner} />

      <section className="w-full py-12 lg:py-16 bg-[var(--color-bg-soft)] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
                <FiMapPin className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-[var(--color-heading)]">
                {footerData.addressTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-text)] leading-relaxed">
                {footerData.address}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
                <FiPhoneCall className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-[var(--color-heading)]">
                {footerData.phoneTitle}
              </h2>
              <a
                href={footerData.phoneHref}
                className="mt-1.5 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline"
              >
                {footerData.phone}
              </a>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">{data.helplineNote}</p>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
                <FiMail className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-[var(--color-heading)]">
                {footerData.emailTitle}
              </h2>
              <a
                href={footerData.emailHref}
                className="mt-1.5 inline-block text-sm font-semibold text-[var(--color-primary)] hover:underline"
              >
                {footerData.email}
              </a>
            </div>

            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-4">
                <FiClock className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-[var(--color-heading)]">
                {data.officeHoursTitle}
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-text)] leading-relaxed">
                {data.officeHours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {contactData && <Contact data={contactData} />}
    </>
  );
}
