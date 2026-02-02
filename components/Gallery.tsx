
import React, { useState } from 'react';
import { GALLERY } from '../constants';
import { Maximize2 } from 'lucide-react';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Decor', 'Boutique', 'Events'];

  const filteredImages = filter === 'All'
    ? GALLERY
    : GALLERY.filter(img => img.category === filter);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] serif mb-8">Memories We Created</h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2.5 rounded-full text-sm font-medium transition-all ${filter === cat ? 'bg-[#D4AF37] text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-[#F5E1DA]'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map((img) => (
          <div key={img.id} className="group relative overflow-hidden rounded-xl aspect-[4/5] bg-gray-100 luxury-shadow animate-fade-in">
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-2">{img.category}</span>
              <h4 className="text-white text-xl font-bold serif">{img.title}</h4>
              <button className="mt-4 text-white/80 hover:text-white flex items-center gap-2 text-sm">
                <Maximize2 size={16} /> View Project
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Gallery;
