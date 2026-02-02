
import React from 'react';
import { MapPin, DollarSign, PenTool, Sparkles, CheckCircle } from 'lucide-react';

const WhyUs: React.FC = () => {
  const highlights = [
    { title: 'Local Expertise', desc: 'Proudly serving Fatehpur with deep local knowledge.', icon: MapPin },
    { title: 'Transparent Pricing', desc: 'No hidden costs. Luxury that fits your budget.', icon: DollarSign },
    { title: 'Personalized Plans', desc: 'Your vision, our execution. Tailored to perfection.', icon: PenTool },
    { title: 'All-in-One Solution', desc: 'From boutique wear to venue decor, we have it all.', icon: Sparkles },
  ];

  return (
    <section className="py-24 bg-[#2D2D2D] text-white relative overflow-hidden">
      {/* Abstract Design Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase mb-4 block">Why Choose Us</span>
            <h2 className="text-4xl md:text-5xl font-bold serif mb-8 leading-tight">Your Dream Wedding, <br /> Our Commitment.</h2>
            <p className="text-white/70 mb-12 text-lg">
              Choosing the right planner is about finding a partner who understands your traditions and respects your budget. In Fatehpur, we are known for our meticulous attention to detail and professional reliability.
            </p>

            <div className="space-y-6">
              {['Trusted by 100+ local families', 'Exclusive access to premium bridal fabrics', '24/7 support leading up to your big day'].map((item, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <CheckCircle className="text-[#D4AF37]" size={20} />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, i) => (
              <div key={i} className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                <div className="bg-[#D4AF37] w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon size={24} />
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
