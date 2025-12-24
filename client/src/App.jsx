import React from 'react';
import { Navbar, Footer } from './components/Layout';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Brands } from './components/Brands';
import { ServiceAreas } from './components/ServiceAreas';
import { FaqTestimonials } from './components/FaqTestimonials';
import { Contact } from './components/Contact';
import { Blog } from './components/Blog';
import { AIAssistant } from './components/AIAssistant';

const App = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <Brands />
        <About />
        <Services />
        <ServiceAreas />
        <FaqTestimonials />
        <Blog />
        <Contact />
      </main>

      <Footer />
      
      {/* Floating Elements */}
      <AIAssistant />
      
      {/* Scroll to top decorative check */}
      <div className="fixed bottom-6 left-6 hidden md:flex items-center gap-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-slate-100 animate-fade-in z-[50]">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-600">Local NYC Dispatcher Active</span>
      </div>
    </div>
  );
};

export default App;
