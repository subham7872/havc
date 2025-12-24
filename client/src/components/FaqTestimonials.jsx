import React, { useState } from 'react';
import { FAQS, TESTIMONIALS } from '../constants';

const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex justify-between items-center text-left hover:text-orange-500 transition-colors"
      >
        <span className="font-bold text-blue-900 text-base">{question}</span>
        <svg className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180 text-orange-500' : 'text-slate-300'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-slate-500 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
};

export const FaqTestimonials = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          {/* FAQ */}
          <div id="faq">
            <div className="space-y-6 mb-12">
              <div className="inline-block py-1 px-4 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest">
                Common Questions
              </div>
              <h2 className="text-2xl font-black text-blue-900">NYC HVAC FAQ</h2>
              <p className="text-slate-500">Quick answers to what Manhattan residents ask most.</p>
            </div>
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} {...faq} />
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <div className="space-y-6 mb-12">
              <div className="inline-block py-1 px-4 bg-orange-50 text-orange-700 rounded-full text-xs font-bold uppercase tracking-widest">
                Happy Customers
              </div>
              <h2 className="text-2xl font-black text-blue-900">What New Yorkers Say</h2>
              <p className="text-slate-500">Real feedback from satisfied home and business owners.</p>
            </div>
            <div className="space-y-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:shadow-xl transition-shadow relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                    <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14C19.017 11.2386 16.7784 9 14.017 9V7C17.883 7 21.017 10.134 21.017 14V21H14.017ZM3.01701 21V14C3.01701 10.134 6.15101 7 10.017 7V9C7.25562 9 5.01701 11.2386 5.01701 14V16H8.01701C9.12158 16 10.017 16.8954 10.017 18V21H3.01701Z"/></svg>
                  </div>
                  <div className="flex text-orange-400 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-slate-600 mb-6 italic leading-relaxed">"{t.text}"</p>
                  <div>
                    <div className="font-bold text-blue-900">{t.name}</div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{t.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

