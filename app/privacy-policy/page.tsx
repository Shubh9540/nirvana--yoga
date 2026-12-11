import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { LegalPageContent } from '@/components/sections/LegalPageContent';

export default function PrivacyPolicyPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <LegalPageContent data={sections.PrivacyPage.variants.FitnessYogaPrivacyPage} />
    </main>
  );
}

