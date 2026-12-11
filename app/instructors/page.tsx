import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { Instructors } from '@/components/sections/Instructors';

export default function InstructorsPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <Instructors
        data={sections.Instructors.variants.FitnessYogaInstructors}
        banner={sections.InstructorsPage.variants.FitnessYogaInstructorsPage.banner}
        showCta={false}
      />
    </main>
  );
}
