import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { Breadcrumb } from '@/components/common/Breadcrumb';
import { AboutUs } from '@/components/sections/AboutUs';
import { MissionVision } from '@/components/sections/MissionVision';
import { CoreValues } from '@/components/sections/CoreValues';

export default function AboutPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <Breadcrumb data={sections.AboutPage.variants.FitnessYogaAboutPage.banner} />
      <AboutUs data={sections.AboutUs.variants.FitnessYogaAboutUs} showCta={false} />
      <MissionVision data={sections.MissionVision.variants.FitnessYogaMissionVision} />
      <CoreValues data={sections.CoreValues.variants.FitnessYogaCoreValues} />
    </main>
  );
}
