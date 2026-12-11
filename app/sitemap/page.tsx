import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { SitemapPageContent } from '@/components/sections/SitemapPageContent';

export default function SitemapPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <SitemapPageContent data={sections.SitemapPage.variants.FitnessYogaSitemapPage} />
    </main>
  );
}

