import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { SchedulePageContent } from '@/components/sections/SchedulePageContent';

export default function SchedulePage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <SchedulePageContent data={sections.SchedulePage.variants.FitnessYogaSchedulePage} />
    </main>
  );
}
