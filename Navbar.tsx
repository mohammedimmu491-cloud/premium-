import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="text-2xl font-bold text-white tracking-tight">
            PREMIUM
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-white/80 hover:text-white transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white/80 hover:text-white transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('products')} className="text-white/80 hover:text-white transition-colors">
              Products
            </button>
            <button onClick={() => scrollToSection('services')} className="text-white/80 hover:text-white transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-white/80 hover:text-white transition-colors">
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-6 py-2.5 bg-white text-black hover:bg-white/90 transition-all duration-300 transform hover:scale-105"
            >
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('home')} className="text-white/80 hover:text-white transition-colors text-left">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-white/80 hover:text-white transition-colors text-left">
                About
              </button>
              <button onClick={() => scrollToSection('products')} className="text-white/80 hover:text-white transition-colors text-left">
                Products
              </button>
              <button onClick={() => scrollToSection('services')} className="text-white/80 hover:text-white transition-colors text-left">
                Services
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="text-white/80 hover:text-white transition-colors text-left">
                Testimonials
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-white/80 hover:text-white transition-colors text-left">
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
