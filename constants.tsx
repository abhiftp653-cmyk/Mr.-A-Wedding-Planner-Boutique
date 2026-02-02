
import React from 'react';
import { Sparkles, ShoppingBag, Palette, Music, Scissors, Heart, MapPin, Phone, MessageCircle } from 'lucide-react';
import { Service, Testimonial, GalleryImage } from './types';

export const COLORS = {
  cream: '#FFFDF9',
  gold: '#D4AF37',
  blush: '#F5E1DA',
  charcoal: '#2D2D2D',
};

export const SERVICES: Service[] = [
  {
    id: 'planning',
    title: 'Full Wedding Planning',
    description: 'Stress-free coordination from venue selection to the last guest departing. We handle the chaos while you enjoy the magic.',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'boutique',
    title: 'Bridal & Groom Boutique',
    description: 'Exclusive designer collection for the modern bride and groom. Walk down the aisle in elegance and heritage.',
    icon: 'ShoppingBag',
    image: 'https://images.unsplash.com/photo-1594462283960-99a8915c4392?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'decor',
    title: 'Wedding Decoration & Themes',
    description: 'Transforming spaces into fairytales. Our floral and lighting design sets the perfect mood for your big day.',
    icon: 'Palette',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'events',
    title: 'Engagement & Sangeet',
    description: 'Creating vibrant setups for your pre-wedding festivities. Haldi, Mehendi, or Sangeet—we make it memorable.',
    icon: 'Music',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'custom',
    title: 'Custom Bridal Outfits',
    description: 'Your dream outfit, stitched to perfection. Hand-embroidered details and premium fabrics tailored to your vision.',
    icon: 'Scissors',
    image: 'https://images.unsplash.com/photo-1516131376022-7945d836655c?auto=format&fit=crop&q=80&w=800',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Bride",
    text: "Mr. A transformed my dream into reality! The boutique collection is simply breathtaking, and the decoration at our venue in Fatehpur was royal. Highly recommended!",
    rating: 5
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Groom",
    text: "Professional, punctual, and very creative. They managed everything from my Sherwani to the Sangeet stage perfectly. Truly a one-stop solution.",
    rating: 5
  },
  {
    id: 3,
    name: "Sunita Gupta",
    role: "Mother of Bride",
    text: "I was worried about the planning, but Mr. A's team made it so easy. The personalized attention they gave us was remarkable. The best in Uttar Pradesh!",
    rating: 5
  }
];

export const GALLERY: GalleryImage[] = [
  { id: 1, url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600', category: 'Decor', title: 'Royal Stage Setup' },
  { id: 2, url: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600', category: 'Boutique', title: 'Designer Lehengas' },
  { id: 3, url: 'https://images.unsplash.com/photo-1549416864-228c7fbb9733?auto=format&fit=crop&q=80&w=600', category: 'Ceremony', title: 'Mandap Elegance' },
  { id: 4, url: 'https://images.unsplash.com/photo-1595853035070-59a39fe84de3?auto=format&fit=crop&q=80&w=600', category: 'Decor', title: 'Floral Arches' },
  { id: 5, url: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=600', category: 'Boutique', title: 'Wedding Sherwani' },
  { id: 6, url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600', category: 'Events', title: 'Vibrant Haldi' },
];
