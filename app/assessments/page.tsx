import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { AssessmentsPageContent } from '@/components/sections/AssessmentsPageContent';

export default function AssessmentsPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <AssessmentsPageContent
        data={sections.AssessmentsPage.variants.FitnessYogaAssessmentsPage}
      />
    </main>
  );
}
