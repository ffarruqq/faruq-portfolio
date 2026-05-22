import './globals.css'
import './typography.css'
import type { Metadata } from 'next';
import Navbar from '@/components/navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import PageTransition from '@/components/PageTransition';

export const metadata: Metadata = {
  title: 'Faruq Adeyeye - Product/UI/UX Designer',
  description:
    'Faruq Adeyeye is a Product/UI/UX designer building usable digital experiences through product design, web design, research, and graphic design.',
  openGraph: {
    title: 'Faruq Adeyeye - Product/UI/UX Designer',
    description:
      'Faruq Adeyeye, a Product/UI/UX designer focused on usable digital experiences.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Faruq Adeyeye portfolio preview',
      },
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
      </body>
    </html>
  );
}
