import './globals.css'
import './typography.css'
import type { Metadata } from 'next';
import { defaultOpenGraphImage, siteUrl } from './seo';
import Navbar from '@/components/navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import PageTransition from '@/components/PageTransition';
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Faruq Adeyeye - Product/UI/UX Designer',
  description:
    'Faruq Adeyeye is a Product/UI/UX designer focused on building usable digital experiences for people through research, product design, and web design.',
  openGraph: {
    title: 'Faruq Adeyeye - Product/UI/UX Designer',
    description:
      'Faruq Adeyeye, a Product/UI/UX designer building usable digital experiences.',
    images: [
      defaultOpenGraphImage,
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="pt-[73px]">
          {/* 73px = nav height (24px padding top + 24px bottom + ~1px border + line height) */}
          {/* Adjust this value if your site title font size changes the nav height */}
          {children}
        </main>
        <Footer />
        <PageTransition />
        <Analytics />
      </body>
    </html>
  );
}
