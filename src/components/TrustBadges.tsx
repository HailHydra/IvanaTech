import './TrustBadges.css';

const TrustBadges = () => {
  const badges = [
    { name: 'Macintac', icon: '🏢' },
    { name: 'Over 2000+', icon: '✓' },
    { name: 'starline', icon: '⭐' },
    { name: 'monobi', icon: '🔷' },
    { name: 'Envato', icon: '🌿' },
    { name: 'Veryhot', icon: '🔥' },
    { name: '$2.5Billion+', icon: '💰' },
  ];

  return (
    <section className="trust-badges">
      <div className="trust-badges-container">
        {badges.map((badge, index) => (
          <div key={index} className="badge-item">
            <span className="badge-icon">{badge.icon}</span>
            <span className="badge-name">{badge.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustBadges;
