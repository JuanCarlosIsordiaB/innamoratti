import React, { useState, useEffect } from 'react';
import { Menu, X, Coffee } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 px-4 ${
        isScrolled ? 'py-2' : 'py-6'
      }`}
    >
      <div className={`max-w-7xl mx-auto px-6 py-3 rounded-full border-3 border-brand-wine bg-brand-cream shadow-cartoon transition-all duration-300 ${
        isScrolled ? 'bg-brand-cream/95 backdrop-blur-md' : 'bg-brand-cream'
      }`}>
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <div className="bg-brand-wine text-brand-cream p-2 rounded-full border-2 border-brand-wine group-hover:rotate-12 transition-transform duration-300">
              <Coffee className="h-6 w-6" />
            </div>
            <span className="font-display text-2xl font-black text-brand-wine tracking-tight group-hover:scale-105 transition-transform">
              Innamoratti
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-brand-wine font-bold px-4 py-2 rounded-xl hover:bg-brand-wine hover:text-brand-cream border-2 border-transparent hover:border-brand-wine transition-all duration-200 hover:-translate-y-1 hover:shadow-cartoon-sm"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-wine bg-white p-2 rounded-lg border-2 border-brand-wine shadow-cartoon-sm hover:translate-y-0.5 hover:shadow-none transition-all"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-24 left-4 right-4 bg-brand-white border-3 border-brand-wine rounded-2xl shadow-cartoon-lg p-4 animate-pop z-50">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-brand-wine font-display font-bold text-xl text-center py-3 bg-brand-creamLight rounded-xl border-2 border-brand-wine hover:bg-brand-wine hover:text-brand-cream transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;