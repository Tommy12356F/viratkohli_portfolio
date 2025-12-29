
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-12 py-12 flex justify-between items-center pointer-events-none">
      <div className="pointer-events-auto">
        <a href="#home" className="text-3xl font-bold font-syncopate text-white hover:text-red-600 transition-colors">
          VK<span className="text-red-600">.</span>
        </a>
      </div>

      <div className={`hidden md:flex gap-12 px-12 py-4 rounded-full border border-white/10 transition-all duration-700 pointer-events-auto ${scrolled ? 'bg-black/80 backdrop-blur-xl translate-y-2' : 'bg-transparent'}`}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40 hover:text-red-600 transition-all"
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="pointer-events-auto">
        <button className="bg-red-600 text-black font-bold px-8 py-3 text-[10px] font-syncopate tracking-[0.2em] hover:bg-white transition-all shadow-2xl">
          ONE8_STORE
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
