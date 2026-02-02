
import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <span className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase mb-4 block">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2D2D2D] serif mb-8">Let's Plan Your Big Day</h2>
            <p className="text-gray-600 mb-12 text-lg">
              Have questions about our packages or boutique collections? Visit us or drop a message. Our team in Fatehpur is ready to help you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="bg-[#FFFDF9] p-4 rounded-xl shadow-md text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#2D2D2D] text-lg">Call Us</h4>
                  <p className="text-gray-500">+91 99999 99999</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-[#FFFDF9] p-4 rounded-xl shadow-md text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-white transition-all">
                  <MessageCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#2D2D2D] text-lg">WhatsApp</h4>
                  <p className="text-gray-500">+91 99999 99999</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-[#FFFDF9] p-4 rounded-xl shadow-md text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#2D2D2D] text-lg">Our Boutique</h4>
                  <p className="text-gray-500">Fatehpur, Uttar Pradesh, 212601</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="mt-12 rounded-2xl overflow-hidden shadow-xl h-64 border border-gray-100">
               <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114674.56847427814!2d80.74838385200371!3d25.925925345758063!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399b99099e28892f%3A0x7d6b3a0e5c942978!2sFatehpur%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="bg-[#FFFDF9] p-8 md:p-12 rounded-3xl shadow-2xl border border-[#F5E1DA]">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <Send size={40} />
                </div>
                <h3 className="text-3xl font-bold serif text-[#2D2D2D]">Message Received!</h3>
                <p className="text-gray-600">Thank you for reaching out. We'll contact you within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-[#D4AF37] font-bold underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-2xl font-bold serif text-[#2D2D2D] mb-8">Inquiry Form</h3>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all"
                    placeholder="+91 00000 00000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Event Date (Optional)</label>
                  <input
                    type="date"
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent outline-none transition-all"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#D4AF37] text-white py-5 rounded-xl font-bold text-lg shadow-xl hover:bg-[#B38728] transition-all transform active:scale-95 flex items-center justify-center space-x-3 disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>Book Your Consultation</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
