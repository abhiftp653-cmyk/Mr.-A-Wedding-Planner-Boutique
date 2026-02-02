
import React from 'react';
import { Phone, MessageCircle, ChevronRight, Award } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Wedding Setup"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16">
        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full mb-8 animate-fade-in-up">
          <Award size={18} className="text-[#D4AF37]" />
          <span className="text-sm font-medium tracking-wide uppercase">Trusted by Local Families in Fatehpur</span>
        </div>

        <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 serif leading-tight animate-fade-in-up delay-100">
          Making Your <span className="italic text-[#D4AF37]">Dream Wedding</span> Come True
        </h1>

        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in-up delay-200">
          Professional Wedding Planning & Boutique Services in Fatehpur. From bespoke bridal wear to breathtaking decorations, we handle it all.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
          <a
            href="tel:+919999999999"
            className="group flex items-center justify-center space-x-2 bg-white text-[#2D2D2D] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#D4AF37] hover:text-white transition-all w-full sm:w-auto shadow-xl"
          >
            <Phone size={20} className="group-hover:animate-bounce" />
            <span>Call Now</span>
          </a>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center space-x-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#128C7E] transition-all w-full sm:w-auto shadow-xl"
          >
            <MessageCircle size={20} />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-white to-transparent"></div>
      </div>

      <style>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate ease-in-out;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>
    </section>
  );
};

export default Hero;
