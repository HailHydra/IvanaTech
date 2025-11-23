import { Button } from '@/components/ui/button';
import familyImage from '@/assets/family-outdoors.jpg';
import solarImage from '@/assets/solar-installation.jpg';
import './FinalCTA.css';

const FinalCTA = () => {
  return (
    <section className="final-cta">
      <div className="final-cta-container">
        <div className="cta-content">
          <h2 className="cta-title">
            Power your future<br />
            with clean energy
          </h2>
          <p className="cta-description">
            Make the switch to renewable energy today and start saving on your energy bills 
            while helping the environment. Our expert team is here to guide you every step 
            of the way.
          </p>
          <Button className="cta-button">Request a quote</Button>
        </div>

        <div className="cta-images">
          <div className="cta-image-card primary-card">
            <img src={familyImage} alt="Happy family" className="cta-image" />
            <div className="image-label">Commercial Solar</div>
          </div>

          <div className="cta-image-card secondary-card">
            <img src={solarImage} alt="Solar installation" className="cta-image" />
            <div className="image-label">Residential Solar</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
