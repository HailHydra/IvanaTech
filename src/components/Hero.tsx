import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';
import heroImage from '@/assets/hero-turbines.jpg';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Effortless<br />
            solar solutions<br />
            for your home<br />
            and business
          </h1>
          
          <p className="hero-description">
            We are an Australian owned solar company committed to providing you with 
            only the best service along with industry-leading residential solar and 
            commercial solar solutions.
          </p>

          <div className="hero-cta">
            <p className="cta-text">
              Check your home's <span className="text-accent">compatibility</span> now:
            </p>
            <Button className="cta-button">Get a quote</Button>
          </div>
        </div>

        <div className="hero-image-wrapper">
          <img src={heroImage} alt="Wind turbines in field" className="hero-image" />
          
          <div className="stats-card">
            <div className="stat-item">
              <div className="stat-stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="star-icon" fill="currentColor" />
                ))}
              </div>
              <p className="stat-label">4.5+ Stars</p>
            </div>
            
            <div className="stat-divider"></div>
            
            <div className="stat-item">
              <p className="stat-value">100+</p>
              <p className="stat-label">Ratings</p>
            </div>
            
            <div className="stat-divider"></div>
            
            <div className="stat-item">
              <p className="stat-value">1aa.5</p>
              <p className="stat-label">Customers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
