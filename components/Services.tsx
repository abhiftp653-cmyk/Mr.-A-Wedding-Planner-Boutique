
import React from 'react';
import * as Icons from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <span className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase mb-4 block">What We Offer</span>
        <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] serif">Our Signature Services</h2>
        <div className="w-24 h-1 bg-[#D4AF37] mx-auto mt-6"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service, index) => {
          const IconComponent = (Icons as any)[service.icon];
          return (
            <div
              key={service.id}
              className={`group relative overflow-hidden rounded-2xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 ${index === 3 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                   <div className="bg-[#D4AF37] p-2 rounded-lg inline-block mb-3">
                    <IconComponent size={24} />
                   </div>
                   <h3 className="text-2xl font-bold serif">{service.title}</h3>
                </div>
              </div>
              <div className="p-8">
                <p className="text-gray-600 mb-6 line-clamp-3 italic">"{service.description}"</p>
                <a
                  href="#contact"
                  className="flex items-center text-[#D4AF37] font-bold uppercase tracking-widest text-xs hover:text-[#B38728] transition-colors"
                >
                  Inquire Now <Icons.ChevronRight size={14} className="ml-1" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;
