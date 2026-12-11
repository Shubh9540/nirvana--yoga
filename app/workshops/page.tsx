import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { InfoGridPageContent } from '@/components/sections/InfoGridPageContent';

export default function WorkshopsPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <InfoGridPageContent data={sections.WorkshopsPage.variants.FitnessYogaWorkshopsPage} />
    </main>
  );
}
