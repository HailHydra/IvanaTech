import React from 'react';
import { ArrowLeft, Clipboard, CheckCircle, Star, Shield, Users, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header, Footer } from '@/components';
import ScrollToTop from '@/components/ScrollToTop';

const EHR = () => {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Header />
      
      <section className="service-hero" style={{ padding: '4rem 0', background: 'hsl(var(--primary))', overflowX: 'hidden' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <div className="back-nav" style={{ marginBottom: '2rem' }}>
            <Link 
              to="/" 
              className="back-link"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                color: 'hsl(var(--primary-foreground))',
                textDecoration: 'none',
                opacity: 0.8,
                transition: 'opacity 0.3s',
                fontSize: '1.125rem',
                fontWeight: '500',
                padding: '0.5rem 1rem'
              }}
              onMouseOver={(e) => e.target.style.opacity = '1'}
              onMouseOut={(e) => e.target.style.opacity = '0.8'}
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Home
            </Link>
          </div>

          <div className="service-content" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem', alignItems: 'center' }}>
            <div className="service-info">
              <div className="service-icon" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <div style={{ 
                  padding: '1rem', 
                  borderRadius: '0.75rem', 
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'hsl(var(--accent))'
                }}>
                  <Clipboard className="w-8 h-8" />
                </div>
                <h1 style={{ 
                  fontSize: '2.5rem', 
                  fontWeight: '600', 
                  color: 'hsl(var(--primary-foreground))',
                  margin: 0,
                  lineHeight: 1.2
                }}>
                  HIPAA Compliant EHR Systems | Electronic Health Records Software
                </h1>
              </div>

              <p style={{ 
                fontSize: '1.25rem', 
                color: 'hsl(var(--primary-foreground))',
                opacity: 0.9,
                lineHeight: 1.6,
                marginBottom: '2rem'
              }}>
                Secure HIPAA compliant electronic health record systems for modern healthcare providers. 
                Streamline patient care, ensure data privacy, and improve clinical workflows with our EHR.
              </p>

              <div className="features-list" style={{ marginBottom: '2rem' }}>
                {[
                  'HIPAA compliant EHR design',
                  'Comprehensive patient record management',
                  'Intelligent appointment scheduling system',
                  'Digital prescription management platform',
                  'Medical billing and insurance integration',
                  'Advanced telemedicine capabilities'
                ].map((feature, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <CheckCircle className="w-5 h-5" style={{ color: 'hsl(var(--accent))' }} />
                    <span style={{ color: 'hsl(var(--primary-foreground))', opacity: 0.9 }}>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="cta-section">
                <Link 
                  to="/contact"
                  className="cta-button"
                  style={{
                    display: 'inline-block',
                    padding: '0.75rem 2rem',
                    background: 'hsl(var(--accent))',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '0.5rem',
                    fontWeight: '600',
                    transition: 'transform 0.3s, box-shadow 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  Schedule a Demo
                </Link>
              </div>
            </div>

            <div className="service-visual">
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '0.5rem',
                padding: '1rem',
                textAlign: 'center',
                margin: '0 auto',
                maxWidth: '800px'
              }}>
                <img 
                  src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
                  alt="EHR System"
                  style={{
                    width: '100%',
                    maxWidth: '500px',
                    height: 'auto',
                    borderRadius: '0.5rem',
                    marginBottom: '1rem',
                    display: 'block',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                  }}
                />
                <div className="rating" style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '1rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5" style={{ color: 'hsl(var(--accent))', fill: 'currentColor' }} />
                  ))}
                </div>
                <p style={{ color: 'hsl(var(--primary-foreground))', opacity: 0.8, fontStyle: 'italic' }}>
                  "Trusted by over 500+ healthcare providers for secure patient management nationwide."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="service-details" style={{ padding: '3rem 0', background: 'hsl(var(--background))', overflowX: 'hidden' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          <h2 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '600', 
            color: 'hsl(var(--foreground))',
            textAlign: 'center',
            marginBottom: '3rem'
          }}>
            Advanced Healthcare EHR Features
          </h2>

          <div className="details-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '1.5rem', 
            maxWidth: '1200px', 
            margin: '0 auto'
          }}>
            {[
              {
                title: 'HIPAA Compliant',
                description: 'Full compliance with healthcare privacy regulations',
                icon: <Shield className="w-6 h-6" style={{ color: 'hsl(var(--accent))' }} />
              },
              {
                title: 'Patient Portal',
                description: 'Secure access for patients to view records and communicate',
                icon: <Users className="w-6 h-6" style={{ color: 'hsl(var(--accent))' }} />
              },
              {
                title: 'Clinical Workflows',
                description: 'Optimized processes for healthcare professionals',
                icon: <Activity className="w-6 h-6" style={{ color: 'hsl(var(--accent))' }} />
              },
              {
                title: 'Data Analytics',
                description: 'Insights for better patient outcomes and operational efficiency'
              },
              {
                title: 'Mobile Access',
                description: 'Access patient data securely from any device'
              },
              {
                title: 'Integration Ready',
                description: 'Connects with labs, pharmacies, and insurance systems'
              }
            ].map((item, index) => (
              <div key={index} style={{
                background: 'white',
                padding: '1.5rem',
                borderRadius: '1rem',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                textAlign: 'center'
              }}>
                {item.icon && <div style={{ marginBottom: '1rem' }}>{item.icon}</div>}
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'hsl(var(--foreground))', marginBottom: '1rem' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'hsl(var(--foreground))', opacity: 0.7, lineHeight: 1.5 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EHR;
