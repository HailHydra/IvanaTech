import { Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Header = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent py-6">
      <div className="container mx-auto px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Leaf className="w-6 h-6 text-accent" />
          <span className="text-xl font-semibold text-foreground">Ivana Tech</span>
        </div>
        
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
    </header>
  );
};
