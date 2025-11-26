import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import familyImage from '@/assets/family-outdoors.jpg';
import solarImage from '@/assets/solar-installation.jpg';
import './FinalCTA.css';

const benefits = [
  {
    title: 'Our Humble Beginnings',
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
    <section className="why-choose-us">
      <div className="container">
        <div className="content-section">
          <div className="section-header">
            <h2>Our Journey in Digital Transformation</h2>
            <p>From landing pages to comprehensive CRM solutions - evolving with technology to serve you better</p>
          </div>
          
          <div className="benefits-grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">
                  <CheckCircle size={24} />
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
          
          <div className="cta-section">
            <Button className="cta-button">Get Your Free Consultation</Button>
          </div>
        </div>

        <div className="cta-images">
          <div className="cta-image-card primary-card">
            <img src={familyImage} alt="Happy family with solar panels" className="cta-image" />
            <div className="image-label">Our Digital Evolution</div>
          </div>
          <div className="cta-image-card secondary-card">
            <img src={solarImage} alt="Solar panel installation" className="cta-image" />
            <div className="image-label">Client Success Stories</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
