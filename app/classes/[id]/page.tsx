import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { ClassDetailContent } from '@/components/sections/ClassDetailContent';

export default async function ClassDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;
  const program = sections.Classes.variants.FitnessYogaClasses.items.find(
    (item) => item.id === id
  );

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <ClassDetailContent
        program={program}
        pageData={sections.ClassesPage.variants.FitnessYogaClassesPage}
      />
    </main>
  );
}
