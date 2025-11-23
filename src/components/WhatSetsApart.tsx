import { CheckCircle2 } from 'lucide-react';
import workersImage from '@/assets/workers-laptop.jpg';
import './WhatSetsApart.css';

const WhatSetsApart = () => {
  const features = [
    {
      title: 'Real people & family business',
      description: 'We are a family business with real people who care about our customers and communities.',
    },
    {
      title: '100% Australian owned & run',
      description: 'All our teams are locally based to provide you with the best service.',
    },
    {
      title: 'Quality products & installations',
      description: 'Our products are approved and certified, and our team are qualified installers.',
    },
  ];

  return (
    <section className="what-sets-apart">
      <div className="what-sets-apart-container">
        <h2 className="section-title">
          What sets wingly<br />solar solution apart?
        </h2>

        <div className="content-grid">
          <div className="image-wrapper">
            <img src={workersImage} alt="Workers with laptop" className="workers-image" />
            <div className="bubble-card">
              Lift your game,<br />secure your job.
            </div>
          </div>

          <div className="features-list">
            {features.map((feature, index) => (
              <div key={index} className="feature-item">
                <CheckCircle2 className="feature-icon" />
                <div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatSetsApart;
