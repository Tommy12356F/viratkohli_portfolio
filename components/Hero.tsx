
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { STATS } from '../constants';

const Hero: React.FC = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} id="home" className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-black py-20">
      {/* Background Big Text */}
      <motion.div 
        style={{ y: y1, opacity: 0.05 }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0"
      >
        <h1 className="text-[50vw] font-bold font-syncopate leading-none">KING</h1>
      </motion.div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        {/* Left: Aggressive Text Reveal */}
        <div className="lg:col-span-8 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block text-red-600 font-bold tracking-[0.8em] text-[10px] uppercase mb-4 font-syncopate">
              ESTABLISHED 1988
            </span>
          </motion.div>
          
          <h1 className="relative">
            <motion.span 
              initial={{ y: "100%" }} 
              animate={{ y: 0 }} 
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="block text-7xl md:text-[140px] font-bold font-syncopate leading-[0.8] tracking-tighter"
            >
              VIRAT
            </motion.span>
            <motion.span 
              initial={{ y: "100%" }} 
              animate={{ y: 0 }} 
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="block text-7xl md:text-[140px] font-bold font-syncopate leading-[0.8] tracking-tighter text-outline hover:text-red-600 hover:text-outline-none"
            >
              KOHLI
            </motion.span>
          </h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12 flex flex-col md:flex-row gap-12 items-start"
          >
            <p className="max-w-xs text-white/40 text-xs leading-loose uppercase tracking-[0.2em] border-l border-red-600 pl-6">
              The archetype of modern dominance. A synthesis of raw aggression and surgical precision.
            </p>
            <div className="flex flex-wrap gap-8">
               {STATS.slice(0, 2).map((stat, i) => (
                 <div key={stat.label} className="group cursor-default">
                    <span className="text-[8px] uppercase tracking-widest text-white/30 block mb-1">{stat.label}</span>
                    <span className="text-4xl font-bold font-bebas text-white group-hover:text-red-600 transition-colors">
                      {stat.value}{stat.suffix}
                    </span>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Parallax Image Reveal */}
        <div className="lg:col-span-4 relative">
          <motion.div 
            style={{ y: y2, scale }}
            className="relative w-full aspect-[3/4] overflow-hidden grayscale border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1200" 
              alt="The King"
              className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </motion.div>
          <motion.div 
             initial={{ scale: 0 }}
             animate={{ scale: 1 }}
             transition={{ delay: 1, type: "spring" }}
             className="absolute -bottom-10 -right-10 w-40 h-40 bg-red-600 flex items-center justify-center font-syncopate font-bold text-6xl text-black z-20 shadow-2xl"
          >
            18
          </motion.div>
        </div>
      </div>

      {/* Background HUD Layer */}
      <motion.div 
        style={{ opacity }}
        className="absolute inset-0 border-[40px] border-white/5 pointer-events-none z-0" 
      />
    </section>
  );
};

export default Hero;
