import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { Certifications } from '@/components/sections/Certifications';
import { AboutUs } from '@/components/sections/AboutUs';
import { Classes } from '@/components/sections/Classes';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Instructors } from '@/components/sections/Instructors';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { BlogSection } from '@/components/sections/BlogSection';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.FitnessYogaHero} />,
    Certifications: (
      <Certifications data={sections.Certifications.variants.FitnessYogaCertifications} />
    ),
    AboutUs: <AboutUs data={sections.AboutUs.variants.FitnessYogaAboutUs} />,
    Classes: <Classes data={sections.Classes.variants.FitnessYogaClasses} />,
    WhyChooseUs: <WhyChooseUs data={sections.WhyChooseUs.variants.FitnessYogaWhyChooseUs} />,
    Instructors: <Instructors data={sections.Instructors.variants.FitnessYogaInstructors} />,
    Gallery: <Gallery data={sections.Gallery.variants.FitnessYogaGallery} />,
    Testimonials: (
      <Testimonials data={sections.Testimonials.variants.FitnessYogaTestimonials} />
    ),
    BlogPage: <BlogSection data={sections.BlogPage.variants.FitnessYogaBlogPage} />,
    Faq: <Faq data={sections.Faq.variants.FitnessYogaFaq} />,
    Contact: <Contact data={sections.Contact.variants.FitnessYogaContact} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
