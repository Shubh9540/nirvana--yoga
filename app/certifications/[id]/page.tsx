import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { CertificationDetailContent } from '@/components/sections/CertificationDetailContent';

export default async function CertificationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;
  const partner = sections.Certifications.variants.FitnessYogaCertifications.partners.find(
    (p) => p.id === id
  );

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <CertificationDetailContent
        partner={partner}
        pageData={sections.CertificationsPage.variants.FitnessYogaCertificationsPage}
      />
    </main>
  );
}
