import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { ClassesPageContent } from '@/components/sections/ClassesPageContent';

export default function ClassesPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <ClassesPageContent
        pageData={sections.ClassesPage.variants.FitnessYogaClassesPage}
        servicesData={sections.Classes.variants.FitnessYogaClasses}
      />
    </main>
  );
}
