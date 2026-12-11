import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { NotFoundContent } from '@/components/sections/NotFoundContent';

export default function FourOhFourPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-[70vh] w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <NotFoundContent data={sections.NotFoundPage.variants.FitnessYogaNotFoundPage} />
    </main>
  );
}

