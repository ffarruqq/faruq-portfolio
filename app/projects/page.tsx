import type { Metadata } from 'next';
import { defaultOpenGraphImage } from '../seo';
import HomePageContent from '@/components/HomePageContent';

export const metadata: Metadata = {
  title: 'Work - Faruq Adeyeye',
  description:
    'Browse selected product design, UI/UX, web design, and visual exploration projects by Faruq Adeyeye.',
  openGraph: {
    title: 'Work - Faruq Adeyeye',
    description:
      'Selected product, UI/UX, web design, and exploration projects from Faruq Adeyeye.',
    url: '/projects',
    siteName: 'Faruq Adeyeye',
    images: [defaultOpenGraphImage],
    type: 'website',
  },
};

export default function ProjectsPage() {
  return <HomePageContent />;
}
