import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
      text: 'I\'ve been very impressed with the quality of work. The team was very professional and efficient. Highly recommend their services!',
      image: testimonial1,
    },
    {
      name: 'Miguel Ferreira',
      text: 'Absolutely love our new solar panels! Not only are they saving us money, but they look great and perform efficiently all year.',
      image: testimonial2,
    },
    {
      name: 'Robert Wells',
      text: 'Switching to solar was the best decision. The installation process was smooth, and the team answered all my questions.',
      image: testimonial3,
    },
    {
      name: 'Sarah Martin',
      text: 'The solar installation was completed ahead of schedule. The team was incredibly professional and took care of every detail.',
      image: testimonial4,
    },
    {
      name: 'James Garcia',
      text: 'Their customer service is top-notch. From quote to installation, everything went smoothly and I couldn\'t be happier!',
      image: testimonial5,
    },
    {
      name: 'Steven Harrison',
      text: 'Really happy I decided to trust Wingly with my solar needs. They made the transition to clean energy so easy.',
      image: testimonial6,
    },
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <h2 className="testimonials-title">
          Experience the difference<br />
          <span className="title-muted">through their words</span>
        </h2>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="testimonial-avatar"
                />
                <div>
                  <h3 className="testimonial-name">{testimonial.name}</h3>
                  <div className="testimonial-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="star-icon" fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
            </div>
          ))}
        </div>

        <div className="testimonials-cta">
          <Button className="view-all-button">View all</Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
