import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { InstructorDetailContent } from '@/components/sections/InstructorDetailContent';

export default async function InstructorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;
  const member = sections.Instructors.variants.FitnessYogaInstructors.members.find(
    (m) => m.id === id
  );

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <InstructorDetailContent
        member={member}
        pageData={sections.InstructorsPage.variants.FitnessYogaInstructorsPage}
      />
    </main>
  );
}
