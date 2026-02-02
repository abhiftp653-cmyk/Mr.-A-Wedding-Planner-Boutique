
import React from 'react';
import { Heart, Users, Calendar } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-[#F5E1DA] rounded-2xl transform rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
          <div className="relative overflow-hidden rounded-xl aspect-[4/5] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800"
              alt="Boutique Bridal Wear"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl hidden md:block">
            <div className="flex items-center space-x-4">
              <div className="bg-[#D4AF37]/10 p-3 rounded-full">
                <Heart className="text-[#D4AF37]" fill="currentColor" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#2D2D2D] serif">100+</p>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Weddings Planned</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <span className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase mb-4 block">Our Story</span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#2D2D2D] serif mb-8 leading-tight">
            Crafting Weddings with Heart <br /> and Local Soul
          </h2>
          <p className="text-gray-600 mb-6 leading-relaxed text-lg">
            Based in the heart of Fatehpur, Mr. A Wedding Planner & Boutique was born from a passion for celebrating traditions. We believe that every wedding is a unique story waiting to be told through exquisite fabrics and grand stages.
          </p>
          <p className="text-gray-600 mb-10 leading-relaxed">
            Our boutique offers hand-picked bridal and groom wear that blends contemporary style with Indian heritage. Our planning team works tirelessly to ensure your family's joy is the only thing on your mind during the celebrations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start space-x-4">
              <div className="bg-[#F5E1DA] p-3 rounded-lg text-[#D4AF37]">
                <Users size={24} />
              </div>
              <div>
                <h4 className="font-bold text-[#2D2D2D]">Local Expertise</h4>
                <p className="text-sm text-gray-500">Deeply connected with Fatehpur vendors.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-[#F5E1DA] p-3 rounded-lg text-[#D4AF37]">
                <Calendar size={24} />
              </div>
              <div>
                <h4 className="font-bold text-[#2D2D2D]">End-to-End Care</h4>
                <p className="text-sm text-gray-500">From first invite to last goodbye.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
