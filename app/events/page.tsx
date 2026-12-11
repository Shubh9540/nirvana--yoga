import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { EventsPageContent } from '@/components/sections/EventsPageContent';

export default function EventsPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <EventsPageContent data={sections.EventsPage.variants.FitnessYogaEventsPage} />
    </main>
  );
}

