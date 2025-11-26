import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import './Hero.css';

// Cloud provider logos
import awsLogo from '@/assets/AWS-Logo_Full-Color_1000x600.23165eb2b9af9cc8e068e74fbabc28222d091298.png';
import googleCloudLogo from '@/assets/gcloud.jpg';
import shieldIcon from '@/assets/icon.png';

export const Hero = () => {
  const [email, setEmail] = useState('');

  const trustedCompanies = [
    {
      name: 'AWS',
      logo: awsLogo,
      alt: 'Amazon Web Services'
    },
    {
      name: 'Google Cloud',
      logo: googleCloudLogo,
      alt: 'Google Cloud Platform'
    }
  ];

  return (
    <section className="hero">
      <div className="hero-image-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80" 
          alt="Technology background" 
          className="hero-image"
        />
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Transform Your Business with
            <span className="text-accent"> Digital Innovation</span>
          </h1>
          
          <p className="hero-description">
            We build cutting-edge digital solutions that drive growth, 
            streamline operations, and create exceptional customer experiences.
          </p>

          <div className="hero-cta">
            <p className="cta-text">
              Get started with a free consultation and see how we can help your business thrive.
            </p>
            
            <div className="hero-input-wrapper">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="hero-input"
              />
              <Button className="cta-button">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="trusted-by">
        <div className="shield-icon">
          <img src={shieldIcon} alt="Shield Icon" className="shield-image" />
        </div>
        <h3>Trusted by</h3>
        <div className="trusted-logos">
          {trustedCompanies.map((company, index) => (
            <div key={index} className="logo-container">
              <img 
                src={company.logo} 
                alt={company.alt}
                className="trusted-logo"
              />
              <p className="company-name">{company.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
