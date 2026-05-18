import './globals.css'
import './typography.css'
import Navbar from '@/components/navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import PageTransition from '@/components/PageTransition';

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
