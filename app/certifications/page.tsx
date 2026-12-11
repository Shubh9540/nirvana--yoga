import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { CertificationsPageContent } from '@/components/sections/CertificationsPageContent';

export default function CertificationsPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <CertificationsPageContent
        data={sections.CertificationsPage.variants.FitnessYogaCertificationsPage}
      />
    </main>
  );
}
