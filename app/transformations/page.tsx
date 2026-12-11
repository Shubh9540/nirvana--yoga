import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { TransformationsPageContent } from '@/components/sections/TransformationsPageContent';

export default function TransformationsPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <TransformationsPageContent
        data={sections.TransformationsPage.variants.FitnessYogaTransformationsPage}
      />
    </main>
  );
}
