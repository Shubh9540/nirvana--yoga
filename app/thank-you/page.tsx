import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { ThankYouContent } from '@/components/sections/ThankYouContent';

export default function ThankYouPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <ThankYouContent data={sections.ThankYouPage.variants.FitnessYogaThankYouPage} />
    </main>
  );
}

