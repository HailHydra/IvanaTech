import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustBadges from '@/components/TrustBadges';
import WhatSetsApart from '@/components/WhatSetsApart';
import ProductsGrid from '@/components/ProductsGrid';
import CoreValues from '@/components/CoreValues';
import Testimonials from '@/components/Testimonials';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <TrustBadges />
      <WhatSetsApart />
      <ProductsGrid />
      <CoreValues />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Index;
