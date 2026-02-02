
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] serif">Stories of Love & Joy</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-10 rounded-2xl shadow-lg relative luxury-shadow">
              <Quote className="absolute top-6 right-8 text-[#F5E1DA]" size={48} />
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-[#D4AF37]" fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-600 italic mb-8 relative z-10">"{t.text}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#F5E1DA] rounded-full flex items-center justify-center font-bold text-[#D4AF37]">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-[#2D2D2D]">{t.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
