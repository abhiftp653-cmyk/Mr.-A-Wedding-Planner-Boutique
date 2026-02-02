
import React, { useState } from 'react';
import { Sparkles, X, Send, Loader2, MessageSquare } from 'lucide-react';
import { getWeddingAdvice } from '../services/geminiService';

const AIChatBubble: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse(null);
    const advice = await getWeddingAdvice(query);
    setResponse(advice);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end">
      {isOpen ? (
        <div className="bg-white w-80 md:w-96 rounded-2xl shadow-2xl border border-[#F5E1DA] overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="bg-[#D4AF37] p-4 text-white flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sparkles size={18} />
              <span className="font-bold serif">AI Wedding Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
              <X size={20} />
            </button>
          </div>
          <div className="p-6 max-h-[400px] overflow-y-auto bg-[#FFFDF9]">
            {response ? (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-gray-100 text-sm text-gray-700 italic leading-relaxed">
                  {response}
                </div>
                <button 
                  onClick={() => {setResponse(null); setQuery('');}}
                  className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest"
                >
                  Ask another question
                </button>
              </div>
            ) : (
              <form onSubmit={handleAsk} className="space-y-4">
                <p className="text-sm text-gray-600">Ask me anything about wedding planning, trends, or outfits!</p>
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. What are the best colors for a winter wedding in UP?"
                  className="w-full p-3 text-sm border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#D4AF37] outline-none min-h-[80px]"
                />
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="w-full bg-[#2D2D2D] text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center space-x-2 hover:bg-black transition-colors disabled:opacity-50"
                >
                  {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  <span>Get Expert Advice</span>
                </button>
              </form>
            )}
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center"
          aria-label="Ask AI Assistant"
        >
          <span className="absolute right-full mr-4 bg-[#2D2D2D] text-white px-4 py-2 rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Wedding Planning Help?
          </span>
          <div className="bg-white text-[#D4AF37] p-4 rounded-full shadow-2xl border-2 border-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all duration-300">
            <Sparkles size={24} />
          </div>
        </button>
      )}
    </div>
  );
};

export default AIChatBubble;
