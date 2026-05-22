import type { Metadata } from 'next';
import { defaultOpenGraphImage } from './seo';
import HomePageContent from '@/components/HomePageContent';

export const metadata: Metadata = {
  title: 'Faruq Adeyeye - Product/UI/UX Designer',
  description:
    'Designer portfolio of Faruq Adeyeye, a Product/UI/UX designer building usable digital experiences through research, product design, web design, and graphic design.',
  openGraph: {
    title: 'Faruq Adeyeye - Product/UI/UX Designer',
    description:
      'Selected product, web, research, and graphic design work by Faruq Adeyeye.',
    url: '/',
    siteName: 'Faruq Adeyeye',
    images: [defaultOpenGraphImage],
    type: 'website',
  },
};

export default function Page() {
  return <HomePageContent />;
}
