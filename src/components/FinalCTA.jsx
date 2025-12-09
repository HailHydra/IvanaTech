import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/download.png';
import ceoImage from '@/assets/workers-laptop.jpg';

const benefits = [
  {
    title: 'Humble Beginnings',
    description: 'We started with crafting simple yet effective landing pages, helping businesses establish their first digital presence.'
  },
  {
    title: 'Evolution of Expertise',
    description: 'Over time, we grew to understand the deeper needs of businesses in the digital landscape.'
  },
  {
    title: 'Modern Solutions',
    description: 'Today, we develop comprehensive CRM solutions that transform how businesses interact with their customers.'
  },
  {
    title: 'Client-Centric Approach',
    description: 'We combine technical expertise with a deep understanding of business processes to deliver real value.'
  }
];

const FinalCTA = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-32 bg-[#1a3a2c] font-sans">
      {/* Abstract Background Shapes */}
      <div
        className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-pulse"
        style={{ animationDuration: '7s' }}
      ></div>
      <div
        className="absolute bottom-0 left-0 w-72 h-72 bg-green-400 rounded-full mix-blend-overlay filter blur-3xl opacity-20 animate-pulse"
        style={{ animationDuration: '5s', animationDelay: '1s' }}
      ></div>

      {/* Dotted Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.4) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Content Column - Order 1 (Top on mobile, Left on Desktop) */}
          <div className="order-1">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-teal-900/50 border border-teal-500/30 text-teal-100 text-sm font-semibold mb-6 shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-teal-400 mr-2 animate-pulse"></span>
              Why Choose Ivana Tech?
            </div>

            <h2 className="text-4xl font-serif font-extrabold text-white sm:text-5xl lg:text-6xl mb-6 leading-tight">
              Why Choose Ivana Tech?
            </h2>

            <p className="text-lg text-green-100/90 mb-4 leading-relaxed max-w-xl">
              Experience, Innovation, and Results That Matter
            </p>

            <p className="text-lg text-green-100/90 mb-8 leading-relaxed max-w-xl">
              Choosing the right technology partner is essential for long-term growth. Ivana Tech delivers reliable, high-performance digital solutions backed by proven expertise and a deep understanding of modern business needs.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-10">
              {/* Top Left Box */}
              <div className="bg-white p-6 rounded-2xl border border-teal-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center mb-4 text-teal-600 group-hover:bg-teal-100 transition-colors">
                  <CheckCircle size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Practical Industry Experience</h3>
                <p className="text-sm text-gray-600 leading-relaxed">We began by building high-performing landing pages, giving us real insight into how businesses start and scale their digital presence.</p>
              </div>

              {/* Top Right Box */}
              <div className="bg-white p-6 rounded-2xl border border-teal-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center mb-4 text-teal-600 group-hover:bg-teal-100 transition-colors">
                  <CheckCircle size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Expanding Technical Capabilities</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Over time, our work evolved into CRM development, automation workflows, AI solutions, and enterprise-grade platforms.</p>
              </div>

              {/* Bottom Left Box */}
              <div className="bg-white p-6 rounded-2xl border border-teal-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center mb-4 text-teal-600 group-hover:bg-teal-100 transition-colors">
                  <CheckCircle size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">End-to-End Modern Solutions</h3>
                <p className="text-sm text-gray-600 leading-relaxed">We now create complete digital ecosystems, including CRMs, EHRs, e-commerce platforms, and AI-powered tools, each designed for scalability and performance.</p>
              </div>

              {/* Bottom Right Box */}
              <div className="bg-white p-6 rounded-2xl border border-teal-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center mb-4 text-teal-600 group-hover:bg-teal-100 transition-colors">
                  <CheckCircle size={20} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Client-Focused Delivery</h3>
                <p className="text-sm text-gray-600 leading-relaxed">Our approach prioritises your goals. We align technology with business strategy to deliver measurable impact and long-term value.</p>
              </div>
            </div>

            <Button className="group bg-green-500 hover:bg-green-400 text-[#1a3a2c] hover:text-[#1a3a2c] rounded-full px-8 py-6 text-lg font-bold shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
              Get Your Free Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Images Column - Order 2 (Bottom on mobile, Right on Desktop) */}
          <div className="order-2 flex flex-col gap-6 relative">
            {/* Floating Badge */}
            <div className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-full shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
              <span className="text-2xl">🚀</span>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-teal-500 rounded-3xl rotate-2 opacity-20 group-hover:rotate-3 transition-transform duration-300"></div>
              <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img src={heroImage} alt="Technology innovation" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-4 left-4 bg-[#1a3a2c]/90 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold text-white shadow-sm border border-white/10">
                  Technology Innovation
                </div>
              </div>
            </div>

            <div className="relative group ml-8 sm:ml-16 -mt-12 sm:-mt-20 z-10">
              <div className="absolute inset-0 bg-green-400 rounded-3xl -rotate-2 opacity-20 group-hover:-rotate-3 transition-transform duration-300"></div>
              <div className="relative h-56 sm:h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img src={ceoImage} alt="Leadership team" className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-4 right-4 bg-[#1a3a2c]/90 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold text-white shadow-sm border border-white/10">
                  Client Success Stories
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
