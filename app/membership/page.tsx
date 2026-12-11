import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { MembershipPageContent } from '@/components/sections/MembershipPageContent';

export default function MembershipPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <MembershipPageContent data={sections.MembershipPage.variants.FitnessYogaMembershipPage} />
    </main>
  );
}
