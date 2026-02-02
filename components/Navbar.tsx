
import React, { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-md' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <Heart className={`${scrolled ? 'text-[#D4AF37]' : 'text-white'} transition-colors duration-300`} fill="currentColor" size={24} />
          <span className={`text-xl md:text-2xl font-bold serif tracking-tight ${scrolled ? 'text-[#2D2D2D]' : 'text-white'}`}>
            Mr. A <span className="text-[#D4AF37]">Wedding</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium uppercase tracking-widest transition-colors hover:text-[#D4AF37] ${scrolled ? 'text-[#2D2D2D]' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D4AF37] text-white px-6 py-2.5 rounded-full text-sm font-semibold tracking-wider hover:bg-[#B38728] transition-all transform hover:scale-105"
          >
            BOOK NOW
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className={scrolled ? 'text-[#2D2D2D]' : 'text-white'} /> : <Menu className={scrolled ? 'text-[#2D2D2D]' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-2xl py-6 md:hidden animate-in slide-in-from-top fade-in duration-300">
          <div className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-[#2D2D2D] hover:text-[#D4AF37]"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/919999999999"
              className="bg-[#D4AF37] text-white px-8 py-3 rounded-full font-semibold shadow-lg"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
