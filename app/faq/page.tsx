import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { Faq } from '@/components/sections/Faq';

export default function FaqPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <Faq
        data={sections.Faq.variants.FitnessYogaFaq}
        banner={sections.FaqPage.variants.FitnessYogaFaqPage}
      />
    </main>
  );
}
