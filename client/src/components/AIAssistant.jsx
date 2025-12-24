import React, { useState, useRef, useEffect } from 'react';
import { getHvacAdvice } from '../services/geminiService';

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    
    setLoading(true);
    const result = await getHvacAdvice(query);
    setResponse(result);
    setLoading(false);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [response, loading]);

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {/* Launcher Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-blue-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform group relative"
      >
        {isOpen ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>
        ) : (
          <>
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 border-2 border-white rounded-full animate-bounce"></div>
          </>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[350px] sm:w-[400px] bg-white rounded-3xl shadow-3xl border border-slate-100 overflow-hidden animate-slide-up">
          <div className="bg-blue-900 p-6 text-white">
            <h4 className="font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Top HVAC Smart Assistant
            </h4>
            <p className="text-xs text-blue-200 mt-1 uppercase tracking-widest font-bold">Powered by Gemini 3</p>
          </div>
          
          <div className="p-6 h-[300px] overflow-y-auto space-y-4 bg-slate-50">
            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-sm border border-slate-100 text-slate-600">
              Hi there! I'm the Top HVAC NYC assistant. Ask me anything about your heating or cooling system!
            </div>

            {response && (
              <div className="bg-blue-900 text-white p-4 rounded-2xl rounded-tr-none shadow-md text-sm ml-auto max-w-[90%]">
                {response.advice}
                {response.suggestBooking && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <a href="#contact" className="text-orange-400 font-bold hover:underline" onClick={() => setIsOpen(false)}>
                      Click here to book a free quote →
                    </a>
                  </div>
                )}
              </div>
            )}

            {loading && (
              <div className="flex gap-2 p-2">
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce delay-150"></div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="E.g. My AC is blowing warm air..."
              className="flex-1 bg-slate-100 px-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-900"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="bg-orange-500 p-2 rounded-xl text-white hover:bg-orange-600 transition-colors disabled:opacity-50"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

