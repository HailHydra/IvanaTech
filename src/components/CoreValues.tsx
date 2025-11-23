import ceoImage from '@/assets/ceo-portrait.jpg';
import turbinesImage from '@/assets/turbines-field.jpg';
import './CoreValues.css';

const CoreValues = () => {
  return (
    <section className="core-values">
      <div className="core-values-container">
        <h2 className="section-title">
          Core values that<br />drive our mission
        </h2>

        <div className="values-grid">
          <div className="ceo-card">
            <img src={ceoImage} alt="CEO" className="ceo-image" />
            <div className="ceo-info">
              <div className="ceo-badge">
                <span className="badge-text">We do,</span>
              </div>
              <h3 className="ceo-name">Willmar Bolt</h3>
              <p className="ceo-title">Founder & CEO, est.since 2020</p>
              <p className="ceo-description">
                Our mission is to deliver high-quality products with utmost reliability, 
                bringing sustainable change to households and businesses across Australia.
              </p>
            </div>
          </div>

          <div className="value-cards">
            <div className="value-card">
              <img src={turbinesImage} alt="Wind turbines" className="value-image" />
              <div className="value-content">
                <h3 className="value-title">Your energy change<br />isn't our priority</h3>
                <p className="value-description">
                  Delivering results and cost-effectiveness is always our top priority 
                  when working together as a team.
                </p>
              </div>
            </div>

            <div className="value-card">
              <div className="value-content">
                <h3 className="value-title">We earn your trust<br />every step of the way</h3>
                <p className="value-description">
                  Our commitment is to be transparent, reliable, and provide the best 
                  solutions that meet your energy needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;
