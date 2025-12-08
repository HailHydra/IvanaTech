import { Leaf, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);  
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent py-6">
      <div className="container mx-auto px-8 flex items-center justify-between">

        <div className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-accent" />
          <span className="text-xl font-semibold text-foreground">Ivana Tech</span>
        </div>

        
        <button
          onClick={toggleMenu}
          className="md:hidden text-foreground hover:text-accent transition-colors p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className="hidden md:flex items-center gap-4">
          <a href="#products" className="text-sm text-foreground/80 hover:text-foreground transition-colors">
            Products
          </a>
          <a href="#pricing" className="text-sm text-foreground/80 hover:text-foreground transition-colors">
            Pricing
          </a>
          <Button size="sm" className="bg-black hover:bg-gray-800">
            Contact us
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm shadow-lg">
          <div className="container mx-auto px-8 py-4 flex flex-col gap-4">
            <a 
              href="#products" 
              className="text-sm text-foreground/80 hover:text-foreground transition-colors py-2"
              onClick={toggleMenu}
            >
              Products
            </a>
            <a 
              href="#pricing" 
              className="text-sm text-foreground/80 hover:text-foreground transition-colors py-2"
              onClick={toggleMenu}
            >
              Pricing
            </a>
            <Button size="sm" className="bg-black hover:bg-gray-800">
              Contact us
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};