
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MILESTONES } from '../constants';
import { Milestone } from '../types';

// Use React.FC to handle standard React props like 'key' and provide proper typing for 'event'
interface MilestoneItemProps {
  event: Milestone;
  index: number;
}

const MilestoneItem: React.FC<MilestoneItemProps> = ({ event, index }) => {
  return (
    <div className="h-screen flex items-center sticky top-0 bg-black">
      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="order-2 lg:order-1">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-red-600 font-bold font-mono text-sm mb-4 block"
          >
            PHASE_0{index + 1}
          </motion.span>
          <h2 className="text-5xl md:text-8xl font-bold font-syncopate mb-8 uppercase tracking-tighter">
            {event.year}<br />
            <span className="text-outline">{event.title}</span>
          </h2>
          <p className="text-white/40 text-lg max-w-md leading-relaxed font-light italic">
            "{event.description}"
          </p>
        </div>
        <div className="order-1 lg:order-2 overflow-hidden border border-white/5 relative group">
           <motion.img 
             initial={{ scale: 1.2, opacity: 0 }}
             whileInView={{ scale: 1, opacity: 0.6 }}
             transition={{ duration: 1.5 }}
             src={event.image} 
             alt={event.title} 
             className="w-full h-[500px] object-cover group-hover:scale-110 group-hover:opacity-100 transition-all duration-1000 grayscale group-hover:grayscale-0"
           />
           <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="font-syncopate font-bold text-white text-xs tracking-[1em] border-y border-white py-2">EXPANDED_VIEW</span>
           </div>
        </div>
      </div>
    </div>
  );
};

const Timeline: React.FC = () => {
  return (
    <section id="timeline" className="relative bg-black">
      <div className="sticky top-0 h-screen flex items-center justify-center pointer-events-none z-50">
         <div className="w-px h-full bg-white/5 absolute left-1/2 -translate-x-1/2" />
      </div>
      
      {MILESTONES.map((event, idx) => (
        <MilestoneItem key={idx} event={event} index={idx} />
      ))}
      
      <div className="h-[20vh] bg-gradient-to-t from-red-600/10 to-transparent" />
    </section>
  );
};

export default Timeline;
