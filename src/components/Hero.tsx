import { Button } from '@/components';
import heroImage from '@/assets/hero-turbines.jpg';
import './Hero.css';

// Cloud provider logos
import awsLogo from '@/assets/AWS-Logo_Full-Color_1000x600.23165eb2b9af9cc8e068e74fbabc28222d091298.png';
import googleCloudLogo from '@/assets/gcloud.jpg';
import shieldIcon from '@/assets/icon.png';

export const Hero = () => {
  return <section className="hero">
      <div className="hero-image-wrapper">
        <img src={heroImage} alt="Wind turbines in field" className="hero-image" />
        
      </div>

      <div className="hero-container">
        <div className="hero-content mx-[10px] rounded-2xl">
          <h1 className="hero-title">
            Boost Productivity<br />
            and Inventory<br />
            with Ivana Tech
          </h1>
          
          <p className="hero-description">
            Ivana Tech is the modern platform for Management systems and Customer Relationship Management softwares
          </p>

          <div className="hero-cta">
            <p className="cta-text">
              Start with your <span className="text-accent">work email</span> to get a quote:
            </p>
            <div className="hero-input-wrapper">
              <input
                type="email"
                className="hero-input"
                placeholder="Enter your work email"
              />
              <Button className="cta-button">Get started</Button>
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
          <div className="logo-container">
            <img src={awsLogo} alt="AWS" className="trusted-logo" />
          </div>
          <div className="logo-container">
            <img src={googleCloudLogo} alt="Google Cloud" className="trusted-logo" />
          </div>
        </div>
      </div>
    </section>;
};