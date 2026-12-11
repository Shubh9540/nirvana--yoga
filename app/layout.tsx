import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import rawData from '@/data/templates.json';
import { FitnessYogaTemplateData } from '@/types/templates.types';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nirvana Yoga — Holistic Fitness, Mindfulness & Certified Yoga Studio',
  description:
    'Nirvana Yoga is a premier sanctuary for Vinyasa, Hatha, Ashtanga, Power Sculpt, Yin Yoga, and Yoga Alliance certified teacher training.',
  icons: {
    icon: '/main logo/logo1.webp',
  },
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  return `https://fonts.googleapis.com/css2?family=${display}:wght@400;500;600;700&family=${body}:wght@400;500;600;700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as FitnessYogaTemplateData;
  const sections = data.categories.FitnessYoga.sections;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', system-ui, sans-serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="antialiased overflow-x-clip w-full relative">
        <Header data={sections.Header.variants.FitnessYogaHeader} />
        <div className="pt-20 lg:pt-24">{children}</div>
        <Footer data={data.common.Footer} />
      </body>
    </html>
  );
}
