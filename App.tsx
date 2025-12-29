
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import StatsSection from './components/StatsSection';
import Gallery from './components/Gallery';
import FanSection from './components/FanSection';
import Footer from './components/Footer';

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-4 h-4 bg-red-600 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePos.x - 8,
          y: mousePos.y - 8,
          scale: isHovering ? 4 : 1,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 250, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 border border-white/20 rounded-full pointer-events-none z-[9998]"
        animate={{
          x: mousePos.x - 24,
          y: mousePos.y - 24,
          scale: isHovering ? 1.5 : 1,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 1 }}
      />
    </>
  );
};

const App: React.FC = () => {
  return (
    <main className="min-h-screen relative selection:bg-red-600 selection:text-white">
      <CustomCursor />
      <Navbar />
      <Hero />
      <div className="bg-red-600 py-4 overflow-hidden whitespace-nowrap border-y border-black relative z-20">
        <div className="animate-marquee">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="font-syncopate font-bold text-4xl mx-8 text-black uppercase">
              CHASE GREATNESS • WORK HARD • STAY HUMBLE •
            </span>
          ))}
        </div>
      </div>
      <Timeline />
      <StatsSection />
      <Gallery />
      <FanSection />
      <Footer />
    </main>
  );
};

export default App;
