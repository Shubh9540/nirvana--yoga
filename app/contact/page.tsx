import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { ContactPageContent } from '@/components/sections/ContactPageContent';

export default function ContactPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <ContactPageContent
        data={sections.ContactPage.variants.FitnessYogaContactPage}
        footerData={data.common.Footer}
        contactData={sections.Contact.variants.FitnessYogaContact}
      />
    </main>
  );
}
