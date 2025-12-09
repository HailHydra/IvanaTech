import React from 'react';
import { Aperture } from 'lucide-react';
import illustration from '../assets/11.png';

// The storyCards data structure is currently unused in this layout, but kept for context.
const storyCards = [
  {
    title: "Our Mission",
    description: "To empower businesses through innovative technology solutions that drive growth, efficiency, and sustainability. We deliver exceptional value through cutting-edge digital transformation.",
  },
  {
    title: "Our Vision",
    description: "To be the global leader in digital innovation, transforming businesses and creating a sustainable future through technology that bridges gaps and creates opportunities for all.",
  },
  {
    title: "Our Core Values",
    description: "We are guided by transparency, integrity, and client-centric collaboration. We believe in continuous learning, bold experimentation, and owning our outcomes.",
  },
];

const AboutSection = () => {
  return (
    // Main Section: Subtle mint-green background (bg-green-50)
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32 bg-green-50 font-sans">
      {/* ABSTRACT SHAPES (Geometric & Pastel) */}

      {/* Abstract Shape 1 (Large, floating blob - Top Left) - Teal Pastel */}
      <div
        className="absolute top-10 left-0 w-64 h-64 sm:w-80 sm:h-80 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
        style={{ animationDuration: '8s', animationDelay: '0s' }}
      ></div>

      {/* Abstract Shape 2 (Medium, angular shape - Bottom Right) - Green Pastel */}
      <div
        className="absolute bottom-10 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-green-300 rounded-2xl rotate-45 mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"
        style={{ animationDuration: '6s', animationDelay: '2s' }}
      ></div>

      {/* Abstract Shape 3 (Subtle large circle/blob - Bottom Left) - Light Teal Pastel */}
      <div
        className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
        style={{ animationDuration: '10s', animationDelay: '4s' }}
      ></div>

      {/* Abstract Shape 4 (Small, fast-moving circle - Top Right) - Bright Mint Pastel */}
      <div
        className="absolute top-0 right-1/4 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-pulse"
        style={{ animationDuration: '4s', animationDelay: '1s' }}
      ></div>

      {/* Dotted Background Grid (Retained for texture) */}
      <div className="absolute inset-0 z-0 opacity-40" style={{
        backgroundImage: 'radial-gradient(rgba(190, 242, 224, 0.4) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Main Content Card with Dotted Border */}
        <div
          className="lg:grid lg:grid-cols-12 lg:gap-16 items-center p-8 md:p-12 lg:p-16 rounded-3xl bg-white shadow-2xl transition duration-500 hover:shadow-3xl"
          style={{
            border: '4px dotted #34D399', /* Mint Green Dotted Border (Tailwind green-500) */
          }}
        >

          {/* Image/Illustration Column - Mint/Teal Gradient */}
          <div className="block lg:col-span-5 relative mb-8 lg:mb-0">
            <img src={illustration} alt="About illustration" className="w-full h-64 sm:h-80 object-cover rounded-3xl" />
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7">
            <div className="text-left">
              <p className="text-base font-semibold text-teal-600 uppercase tracking-widest mb-2">
                About Us
              </p>
              <h2 className="text-4xl font-serif font-extrabold text-gray-900 sm:text-5xl lg:text-6xl mb-6 leading-tight">
                Our Story: Making the <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-green-500 font-sans">Complex Simple</span>.
              </h2>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed max-w-3xl">
                It all started in a cramped garage with two laptops and an impossible dream. We watched local businesses struggle with technology that was supposed to help them, not hinder them. That's when we made a promise: to build solutions that feel like magic but work like science.
              </p>
              <p className="mt-4 text-lg text-gray-600 leading-relaxed max-w-3xl font-medium">
                Today, that promise has evolved into a global mission—helping companies worldwide transform their digital presence with technology that empowers, inspires, and delights. Every project we undertake carries forward that original spark.
              </p>
              <div className="mt-8">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-teal-600 hover:bg-teal-700 transition duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50"
                >
                  Meet the Team
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
