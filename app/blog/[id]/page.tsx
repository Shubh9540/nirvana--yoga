import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { BlogDetailContent } from '@/components/sections/BlogDetailContent';

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;
  const blogData = sections.BlogPage.variants.FitnessYogaBlogPage;
  const article = blogData.articles.find((a) => a.id === id);

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      <BlogDetailContent article={article} pageData={blogData} />
    </main>
  );
}
