
import React from 'react';
import { Heart, Instagram, Facebook, Youtube, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2D2D2D] text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <Heart className="text-[#D4AF37]" fill="currentColor" size={24} />
            <span className="text-2xl font-bold serif">Mr. A <span className="text-[#D4AF37]">Wedding</span></span>
          </div>
          <p className="text-white/60 leading-relaxed italic">
            "We don't just plan weddings, we craft fairytales. Premium planning and bespoke bridal boutique in Fatehpur."
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#D4AF37] transition-all"><Instagram size={20} /></a>
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#D4AF37] transition-all"><Facebook size={20} /></a>
            <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#D4AF37] transition-all"><Youtube size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 serif">Quick Links</h4>
          <ul className="space-y-4 text-white/60">
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">About Us</a></li>
            <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">Services</a></li>
            <li><a href="#gallery" className="hover:text-[#D4AF37] transition-colors">Gallery</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 serif">Legal</h4>
          <ul className="space-y-4 text-white/60">
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Consultation Terms</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-8 serif">Contact Info</h4>
          <ul className="space-y-4 text-white/60">
            <li className="flex items-center space-x-3">
              <span>Fatehpur, Uttar Pradesh, 212601</span>
            </li>
            <li className="flex items-center space-x-3">
              <span>+91 99999 99999</span>
            </li>
            <li className="flex items-center space-x-3">
              <span>info@mraweddings.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
        <p>© 2024 Mr. A Wedding Planner & Boutique. All rights reserved.</p>
        <p className="mt-4 md:mt-0">Designed for elegance in Fatehpur</p>
      </div>
    </footer>
  );
};

export default Footer;
