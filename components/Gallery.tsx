
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MEDIA_GALLERY } from '../constants';

const Gallery: React.FC = () => {
  const [selected, setSelected] = useState<any>(null);

  return (
    <section id="media" className="py-40 bg-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24">
           <h2 className="text-6xl md:text-[120px] font-bold font-syncopate tracking-tighter leading-none">
             VI<br />SUAL<span className="text-red-600">.</span>
           </h2>
           <div className="text-right mt-8 md:mt-0">
              <span className="text-[10px] font-mono text-white/30 block mb-2">_ARCHIVE_STORAGE</span>
              <p className="text-white/40 text-xs uppercase tracking-[0.4em] max-w-xs leading-loose">
                Capturing the intensity in every frame. From the field to the front row.
              </p>
           </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {MEDIA_GALLERY.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelected(item)}
              className="relative group cursor-none overflow-hidden border border-white/5"
            >
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-auto grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 brightness-50 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-red-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black to-transparent">
                 <span className="text-red-600 font-bold text-[10px] uppercase tracking-widest block mb-2">{item.category}</span>
                 <h4 className="text-xl font-bold font-syncopate text-white">{item.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setSelected(null)} />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="relative max-w-6xl w-full bg-black border border-white/10 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-8">
                   <img src={selected.url} className="w-full h-full object-cover" />
                </div>
                <div className="lg:col-span-4 p-12 flex flex-col justify-between">
                   <div>
                      <span className="text-red-600 font-bold font-mono text-xs mb-4 block">IMG_REF_{selected.id}</span>
                      <h3 className="text-4xl font-bold font-syncopate mb-8 leading-none uppercase">{selected.title}</h3>
                      <p className="text-white/40 text-sm leading-relaxed uppercase tracking-wider">
                        High-resolution capture from the {selected.category} archives. 
                        Reflecting a moment of pure focus and professional excellence.
                      </p>
                   </div>
                   <button 
                    onClick={() => setSelected(null)}
                    className="mt-12 w-full py-4 border border-white/10 hover:bg-red-600 hover:text-black hover:border-red-600 font-bold font-syncopate text-[10px] tracking-[0.5em] transition-all"
                   >
                     CLOSE_MODAL
                   </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
