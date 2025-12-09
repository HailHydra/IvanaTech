import {
  Header,
  Hero,
  ProductsGrid,
  Testimonials,
  FinalCTA,
  Footer
} from '@/components';
import AboutSection from '@/components/AboutSectionNew';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />

      <ProductsGrid />
      <AboutSection />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
