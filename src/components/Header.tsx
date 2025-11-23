import { Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <Leaf className="logo-icon" />
          <span className="logo-text">Wingly</span>
        </div>
        
        <nav className="header-nav">
          <a href="#about" className="nav-link">About</a>
          <a href="#services" className="nav-link">Services</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        <Button className="header-cta">Contact us</Button>
      </div>
    </header>
  );
};

export default Header;
