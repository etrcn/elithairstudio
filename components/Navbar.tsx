
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100 py-4 px-6 md:px-12 flex justify-between items-center">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-blue-950 rounded-full flex items-center justify-center text-white">
          <i className="fas fa-scissors"></i>
        </div>
        <span className="text-xl font-serif font-bold tracking-tight text-blue-950">ELEGANCE</span>
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden lg:flex space-x-6 text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
        <a href="#" className="hover:text-blue-950 transition-colors">Home</a>
        <a href="#hours" className="hover:text-blue-950 transition-colors text-nowrap">Öffnungszeiten</a>
        <a href="#services" className="hover:text-blue-950 transition-colors">Leistungen</a>
        <a href="#services" className="hover:text-blue-950 transition-colors">Preise</a>
        <a href="#gallery" className="hover:text-blue-950 transition-colors">Galerie</a>
        <a href="#shop" className="hover:text-blue-950 transition-colors">Shop</a>
        <a href="#contact" className="hover:text-blue-950 transition-colors">Kontakt</a>
      </div>

      <a href="#booking" className="bg-blue-950 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-900 transition-all shadow-lg shadow-blue-950/10">
        Termin
      </a>
    </nav>
  );
};

export default Navbar;
