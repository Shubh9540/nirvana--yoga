import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { DownloadsPageContent } from '@/components/sections/DownloadsPageContent';

export default function DownloadsPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <DownloadsPageContent data={sections.DownloadsPage.variants.FitnessYogaDownloadsPage} />
    </main>
  );
}
