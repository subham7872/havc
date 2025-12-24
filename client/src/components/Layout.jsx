import React, { useState, useEffect } from 'react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 p-2 rounded-lg text-white font-black text-xl leading-none">TOP</div>
          <div className={`font-black text-xl tracking-tight ${isScrolled ? 'text-blue-900' : 'text-white'}`}>HVAC NYC</div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-semibold text-sm uppercase tracking-wider">
          {['Services', 'About', 'Areas', 'FAQ', 'Blog'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`${isScrolled ? 'text-slate-600 hover:text-orange-500' : 'text-white hover:text-orange-200'} transition-colors`}
            >
              {item}
            </a>
          ))}
          <a 
            href="tel:5551234567" 
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full flex items-center gap-2 transition-transform hover:scale-105"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 005.47 5.47l.772-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            (555) 123-4567
          </a>
        </div>
      </div>
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-slate-900 text-slate-300 py-16">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 p-1 rounded text-white font-bold">TOP</div>
          <span className="font-bold text-white text-lg">HVAC NYC</span>
        </div>
        <p className="text-sm">Manhattan's premier HVAC contractor. Licensed, insured, and family-owned since 2005.</p>
        <div className="flex gap-4">
          <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 cursor-pointer transition-colors text-white">f</span>
          <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 cursor-pointer transition-colors text-white">in</span>
          <span className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 cursor-pointer transition-colors text-white">ig</span>
        </div>
      </div>
      
      <div>
        <h4 className="font-bold text-white mb-6">Our Services</h4>
        <ul className="space-y-3 text-sm">
          <li>Furnace Repair & Install</li>
          <li>Central Air Conditioning</li>
          <li>Heat Pump Systems</li>
          <li>Ductless Mini-Splits</li>
          <li>Air Quality Control</li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-white mb-6">Service Areas</h4>
        <ul className="space-y-3 text-sm">
          <li>Upper East Side</li>
          <li>Tribeca & SoHo</li>
          <li>Financial District</li>
          <li>Chelsea & Village</li>
          <li>Harlem & Heights</li>
        </ul>
      </div>

      <div>
        <h4 className="font-bold text-white mb-6">Contact Us</h4>
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-2">
            <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            123 Demo Street, New York, NY 10001
          </li>
          <li className="flex items-center gap-2">
            <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            (555) 123-4567
          </li>
          <li className="flex items-center gap-2">
            <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            info@demo-hvac.com
          </li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 pt-12 mt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between text-xs text-slate-500 uppercase tracking-widest gap-4">
      <p>© 2024 TOP HVAC NYC. ALL RIGHTS RESERVED.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

