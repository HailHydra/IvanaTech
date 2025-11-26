import React from 'react';
import { BookOpen, Lightbulb, Users, Rocket, Heart } from 'lucide-react';
import './AboutSectionNew.css';

const storyCards = [
  {
    icon: <Rocket className="w-10 h-10 text-green-600" />,
    title: "Our Mission",
    description: "To empower businesses through innovative technology solutions that drive growth, efficiency, and sustainability. We are committed to delivering exceptional value to our clients through cutting-edge digital transformation services.",
    color: "bg-green-50"
  },
  {
    icon: <Lightbulb className="w-10 h-10 text-green-600" />,
    title: "Our Vision",
    description: "To be the global leader in digital innovation, transforming businesses and creating a sustainable future through technology. We envision a world where technology bridges gaps and creates opportunities for all.",
    color: "bg-green-50"
  }
];

const AboutSection = () => {
  return (
    <section className="our-story-section py-20 px-4 sm:px-6 lg:px-8">
      <div className="our-story-container max-w-7xl mx-auto">
        <div className="text-center mb-64">
          <div className="text-2xl md:text-4xl font-bold text-green-600 mb-3 tracking-wider uppercase">ABOUT US</div>
          <h2 className="text-4xl font-bold text-gray-900 sm:text-5xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-500">
            OUR STORY
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-emerald-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            It all started in a cramped garage with two laptops and an impossible dream. We watched local businesses struggle with technology that was supposed to help them, not hinder them. That's when we made a promise: to build solutions that feel like magic but work like science. Today, that promise has evolved into a global mission—helping companies worldwide transform their digital presence with technology that empowers, inspires, and delights. Every project we undertake carries forward that original spark: making the complex beautifully simple.
          </p>
        </div>

        <div className="stories-grid pt-64">
          {storyCards.map((card, index) => (
            <div 
              key={index}
              className="story-card"
            >
              <div className="story-icon-container mb-6">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{card.title}</h3>
              <p className="text-gray-700 leading-relaxed">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center relative">
          <div className="absolute left-1/2 top-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent transform -translate-x-1/2 -translate-y-1/2 z-0"></div>
          <div className="relative z-10 inline-block bg-white px-6 py-2">
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
