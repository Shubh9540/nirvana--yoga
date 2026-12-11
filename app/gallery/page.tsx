import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { Gallery } from '@/components/sections/Gallery';

export default function GalleryPage() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <Gallery
        data={sections.Gallery.variants.FitnessYogaGallery}
        banner={sections.GalleryPage.variants.FitnessYogaGalleryPage}
        showCta={false}
      />
    </main>
  );
}

