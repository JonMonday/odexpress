import Header from '@/components/Header';
import Hero from '@/components/Hero';
import BrandCarousel from '@/components/BrandCarousel';
import Coverage from '@/components/Coverage';
import Features from '@/components/Features';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-transparent relative text-secondary">
      <Header />
      <Hero />
      {/* <BrandCarousel /> */}
      <Features />
      <Coverage />
      <ContactSection />
      <Footer />
    </main>
  );
}
