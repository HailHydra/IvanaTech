import { Leaf, Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <Leaf className="logo-icon" />
              <span className="logo-text">Ivana Tech</span>
            </div>
            <p className="footer-description">
              We provide solar solutions for residential and commercial properties 
              across Australia. Our commitment is to deliver high-quality products 
              with utmost reliability.
            </p>
          </div>

          <div className="footer-links">
            <h3 className="footer-heading">Quick Links</h3>
            <div className="footer-buttons">
              <Button variant="outline" className="footer-button">
                Get a Quote
              </Button>
              <Button variant="outline" className="footer-button">
                Our Services
              </Button>
              <Button variant="outline" className="footer-button">
                Contact Us
              </Button>
              <Button variant="outline" className="footer-button">
                About Us
              </Button>
            </div>
          </div>

          <div className="footer-contact">
            <h3 className="footer-heading">Contact Us</h3>
            <div className="contact-info">
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <span>Mumbai,Maharashtra,India</span>
              </div>
              <div className="contact-item">
                <Mail className="contact-icon" />
                <span>contact@ivanatech.com</span>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" />
                <span>+919867955748</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="social-icons">
            <a href="#" className="social-icon" aria-label="Facebook">
              <Facebook className="icon" />
            </a>
            <a href="#" className="social-icon" aria-label="Twitter">
              <Twitter className="icon" />
            </a>
            <a href="#" className="social-icon" aria-label="Instagram">
              <Instagram className="icon" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
