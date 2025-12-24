import React from 'react';
import { NEIGHBORHOODS } from '../constants';

export const ServiceAreas = () => {
  return (
    <section id="areas" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block py-1 px-4 bg-orange-50 text-orange-700 rounded-full text-xs font-bold uppercase tracking-widest">
              Coverage Map
            </div>
            <h2 className="text-2xl font-black text-blue-900">NYC Wide Support. <br/><span className="text-slate-400">Centered in Manhattan.</span></h2>
            <p className="text-base text-slate-500 leading-relaxed">
              We specialize in the dense urban environment of Manhattan, serving every street from Battery Park to Inwood. Our fleet is strategically positioned to navigate NYC traffic efficiently.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {NEIGHBORHOODS.map((area) => (
                <div key={area} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl hover:bg-blue-50 transition-colors">
                  <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                  <span className="font-bold text-blue-900 text-sm">{area}</span>
                </div>
              ))}
            </div>
            
            <p className="text-sm text-slate-400 italic font-medium">
              *Also serving select areas in Downtown Brooklyn and Long Island City.
            </p>
          </div>
          
          <div className="relative">
            {/* Visual representation of a Map */}
            <div className="bg-slate-100 aspect-square rounded-[3rem] overflow-hidden relative shadow-inner border border-slate-200">
               <div className="absolute inset-0 opacity-20 grayscale" style={{backgroundImage: 'url("https://www.google.com/maps/vt/pb=!1m4!1m3!1i12!2i1213!3i1546!2m3!1e0!2sm!3i385!3m8!2sen!3sus!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!1e0!23i4111425")'}}></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                 <div className="relative">
                    <div className="absolute -inset-4 bg-orange-500/20 rounded-full animate-ping"></div>
                    <div className="relative bg-orange-500 p-4 rounded-full shadow-2xl shadow-orange-500/50">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                      </svg>
                    </div>
                 </div>
               </div>
               <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-blue-900/30 rounded-full animate-pulse delay-75" />
               <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-blue-900/30 rounded-full animate-pulse delay-150" />
            </div>
            
            {/* Stats Overlay */}
            <div className="absolute bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-2xl max-w-xs border border-slate-100 hidden md:block">
              <div className="flex items-center gap-4 mb-4">
                 <div className="p-3 bg-green-50 rounded-full text-green-600">
                   <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"/></svg>
                 </div>
                 <div className="font-bold text-blue-900">Always On Time</div>
              </div>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-widest leading-loose">
                WE TRACK LOCAL TRAFFIC IN REAL-TIME TO ENSURE OUR TECHS ARE ALWAYS PROMPT TO YOUR MANHATTAN LOCATION.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

