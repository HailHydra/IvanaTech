import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import testimonial1 from '@/assets/testimonial-1.jpg';
import testimonial2 from '@/assets/testimonial-2.jpg';
import testimonial3 from '@/assets/testimonial-3.jpg';
import testimonial4 from '@/assets/testimonial-4.jpg';
import testimonial5 from '@/assets/testimonial-5.jpg';
import testimonial6 from '@/assets/testimonial-6.jpg';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Emilia Johnson',
      text: "Ivana Tech quietly became the operating system for our product team. Experiments that took weeks to coordinate now ship in days.",
      image: testimonial1,
    },
    {
      name: 'Miguel Ferreira',
      text: 'We consolidated three tools into one. Our roadmap, releases, and customer feedback now live in a single, opinionated workspace.',
      image: testimonial2,
    },
    {
      name: 'Robert Wells',
      text: 'The analytics inside Ivana Tech let us see exactly which features move the needle. It changed how we prioritize overnight.',
      image: testimonial3,
    },
    {
      name: 'Sarah Martin',
      text: 'Rollouts used to be stressful. Now we flip a feature flag, watch usage live, and safely ramp to 100% when we\'re confident.',
      image: testimonial4,
    },
    {
      name: 'James Garcia',
      text: 'As a fast-growing SaaS, we needed clarity, not more dashboards. Ivana Tech gives us a single source of truth for product health.',
      image: testimonial5,
    },
    {
      name: 'Steven Harrison',
      text: 'The biggest win is alignment. Engineering, product, and GTM finally look at the same metrics, in the same tool, every day.',
      image: testimonial6,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const current = testimonials[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2 className="testimonials-title">
          Product teams that ship<br />
          <span className="title-muted">faster with Ivana Tech</span>
        </h2>

        <div className="testimonials-stack">
          <div className="background-card background-card--one" />
          <div className="background-card background-card--two" />

          <article key={current.name} className="testimonial-card testimonial-card--active">
            <div className="testimonial-card-inner">
              <div className="testimonial-text-block">
                <div className="testimonial-indicator" />
                <p className="testimonial-main-text">{current.text}</p>
                <p className="testimonial-meta">{current.name}</p>
              </div>

              <div className="testimonial-image-block">
                <img
                  src={current.image}
                  alt={current.name}
                  className="testimonial-hero-image"
                />
              </div>
            </div>
          </article>
        </div>
        <div className="testimonials-controls">
          <button type="button" className="nav-circle" onClick={handlePrev} aria-label="Previous testimonial">
            <ArrowLeft className="nav-icon" />
          </button>
          <button type="button" className="nav-circle" onClick={handleNext} aria-label="Next testimonial">
            <ArrowRight className="nav-icon" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
