import React from 'react';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 bg-nyc-skyline text-white">
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-3xl space-y-8 animate-fade-in">
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md w-fit px-4 py-2 rounded-full border border-white/20">
            <div className="flex text-orange-400">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              ))}
            </div>
            <span className="text-xs font-bold uppercase tracking-widest">5.0 Rating • 500+ Local Projects</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black leading-tight drop-shadow-xl">
            Reliable HVAC Repair <span className="text-orange-500">&</span> Install in <span className="underline decoration-orange-500 decoration-8 underline-offset-8">NYC</span>
          </h1>
          
          <p className="text-base md:text-lg text-slate-100 font-medium max-w-2xl leading-relaxed">
            Fast quotes, honest service, and certified experts who know Manhattan brownstones and high-rises.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a href="#contact" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-5 rounded-xl shadow-2xl shadow-orange-500/30 text-base transition-all transform hover:-translate-y-1 text-center">
              Schedule Free Estimate
            </a>
            <a href="#services" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border-2 border-white/30 text-white font-bold px-10 py-5 rounded-xl text-base transition-all text-center">
              View Our Services
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-slate-900/40 to-transparent pointer-events-none" />
    </section>
  );
};

