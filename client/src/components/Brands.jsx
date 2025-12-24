import React from 'react';
import { BRANDS } from '../constants';

export const Brands = () => {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-slate-400 mb-10">
          AUTHORIZED DEALERS & CERTIFIED INSTALLERS
        </p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-40 hover:opacity-100 transition-opacity">
          {BRANDS.map((brand) => (
            <span key={brand} className="text-2xl font-black text-slate-900 tracking-tighter hover:text-blue-900 cursor-default transition-colors">
              {brand.toUpperCase()}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

