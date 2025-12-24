import React, { useState } from 'react';

export const Contact = () => {
  const [formState, setFormState] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => setFormState('success'), 1500);
  };

  return (
    <section id="contact" className="py-24 bg-blue-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          
          <div className="p-10 md:p-16 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-black text-blue-900">Get Your Free Quote</h2>
              <p className="text-slate-500">Same-day response for all Manhattan inquiries. Guaranteed.</p>
            </div>

            {formState === 'success' ? (
              <div className="bg-green-50 border border-green-200 p-8 rounded-3xl text-center space-y-4 animate-fade-in">
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white mx-auto shadow-lg shadow-green-500/20">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                </div>
                <h3 className="text-xl font-bold text-green-900">Message Received!</h3>
                <p className="text-green-800 text-sm">Our Manhattan dispatch team will contact you within 60 minutes.</p>
                <button onClick={() => setFormState('idle')} className="text-green-700 underline font-bold uppercase tracking-widest text-xs">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                    <input type="text" required placeholder="John Doe" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-500 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Phone Number</label>
                    <input type="tel" required placeholder="(555) 123-4567" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-500 outline-none transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Service Type</label>
                  <select className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-500 outline-none transition-all">
                    <option>AC Repair</option>
                    <option>Heating Maintenance</option>
                    <option>New Installation</option>
                    <option>Indoor Air Quality</option>
                    <option>Emergency Service</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Message</label>
                  <textarea rows={4} placeholder="Tell us about your HVAC issue..." className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-orange-500 outline-none transition-all"></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={formState === 'submitting'}
                  className="w-full bg-orange-500 text-white font-black py-5 rounded-2xl shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition-all flex items-center justify-center gap-3 text-base disabled:opacity-70"
                >
                  {formState === 'submitting' ? 'Dispatching Tech...' : 'Send Request Now'}
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>
              </form>
            )}
          </div>

          <div className="bg-slate-900 p-10 md:p-16 text-white space-y-12 relative overflow-hidden">
            <div className="space-y-6 relative z-10">
              <h3 className="text-2xl font-bold">Contact Info</h3>
              <div className="space-y-6">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-orange-500 flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Direct Line</div>
                    <div className="text-lg font-bold">(555) 123-4567</div>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-orange-500 flex-shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Office Location</div>
                    <div className="text-lg font-bold">123 Demo Street,<br/>New York, NY 10001</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-orange-500/10 border border-orange-500/20 p-8 rounded-3xl space-y-4 relative z-10">
              <h4 className="font-bold text-orange-500 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                Hours of Operation
              </h4>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Monday - Friday</span>
                <span className="font-bold">7:00 AM - 7:00 PM</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Sat - Sun</span>
                <span className="font-bold">8:00 AM - 5:00 PM</span>
              </div>
              <div className="pt-2 text-xs font-bold text-orange-500 uppercase tracking-widest">
                * 24/7 Emergency Service for Members
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-500/5 rounded-full -translate-x-1/2 translate-y-1/2" />
          </div>

        </div>
      </div>
    </section>
  );
};

