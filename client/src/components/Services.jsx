import React from 'react';
import { SERVICES } from '../constants';

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-block py-1 px-4 bg-orange-50 text-orange-700 rounded-full text-xs font-bold uppercase tracking-widest">
            Expert Solutions
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-blue-900">NYC's Most Trusted HVAC Services</h2>
          <p className="text-slate-500 text-base">We handle everything from standard apartment heating to complex commercial rooftop cooling systems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 hover:border-orange-200 transition-all hover:shadow-2xl hover:-translate-y-2 group"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-900 mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold text-blue-900 mb-4">{service.title}</h3>
              <p className="text-slate-500 text-xs leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#contact" className="text-blue-900 font-bold text-sm flex items-center gap-2 hover:text-orange-500 transition-colors uppercase tracking-wider">
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-blue-900 rounded-3xl p-10 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="relative z-10 max-w-xl text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-4">Need an Emergency Repair?</h3>
            <p className="text-blue-100 text-base">Our technicians are on standby across Manhattan. We aim for sub-2-hour arrival times for urgent calls.</p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4">
            <a href="tel:5551234567" className="bg-orange-500 text-white px-10 py-5 rounded-2xl font-bold shadow-xl shadow-orange-500/30 hover:bg-orange-600 transition-colors text-center">
              Call (555) 123-4567
            </a>
            <div className="flex items-center gap-3 px-6 py-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <span className="text-white font-bold uppercase tracking-widest text-sm">24/7 Available</span>
            </div>
          </div>
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        </div>
      </div>
    </section>
  );
};

