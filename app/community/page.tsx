import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { CommunityPageContent } from '@/components/sections/CommunityPageContent';

export default function CommunityPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <CommunityPageContent
        data={sections.CommunityPage.variants.FitnessYogaCommunityPage}
      />
    </main>
  );
}
