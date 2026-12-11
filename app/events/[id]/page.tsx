import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { EventDetailContent } from '@/components/sections/EventDetailContent';

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;
  const eventsData = sections.EventsPage.variants.FitnessYogaEventsPage;
  const event = eventsData.items.find((item) => item.id === id);

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <EventDetailContent event={event} pageData={eventsData} />
    </main>
  );
}

