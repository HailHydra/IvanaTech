import { Leaf, Facebook, Twitter, Instagram } from 'lucide-react';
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
              <span className="logo-text">Wingly</span>
            </div>
            <p className="footer-description">
              We provide solar solutions for residential and commercial properties 
              across Australia. Our commitment is to deliver high-quality products 
              with utmost reliability.
            </p>
          </div>

          <div className="footer-links">
            <h3 className="footer-heading">Pages</h3>
            <ul className="links-list">
              <li><a href="#about">About us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="footer-heading">Products</h3>
            <ul className="links-list">
              <li><a href="#solar">Solar Panels</a></li>
              <li><a href="#batteries">Solar Batteries</a></li>
              <li><a href="#chargers">EV Chargers</a></li>
              <li><a href="#pumps">Heat Pumps</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3 className="footer-heading">Address</h3>
            <ul className="links-list">
              <li>Sydney, NSW</li>
              <li>Australia</li>
              <li>contact@wingly.com</li>
              <li>+61 2 1234 5678</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="newsletter">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="newsletter-input"
            />
            <Button className="newsletter-button">Subscribe</Button>
          </div>

          <div className="social-icons">
            <a href="#" className="social-icon">
              <Facebook className="icon" />
            </a>
            <a href="#" className="social-icon">
              <Twitter className="icon" />
            </a>
            <a href="#" className="social-icon">
              <Instagram className="icon" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
